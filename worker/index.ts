// Handles the contact form. Every other request is answered with the static
// files in out/ (see wrangler.jsonc).

type Env = {
  EMAIL: {
    send(message: {
      to: string;
      from: { email: string; name: string };
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
  RATE_LIMITER: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
  // A secret, so the mailbox address stays out of this public repository.
  CONTACT_RECIPIENT: string;
};

const SENDER = { email: "kontakt@resaki.de", name: "resaki.de" };

function field(data: FormData, name: string, maxLength: number) {
  const value = data.get(name);
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : null;
}

async function handleContact(request: Request, env: Env) {
  const url = new URL(request.url);
  const redirect = (path: string) =>
    Response.redirect(new URL(path, url).href, 303);

  if (request.method !== "POST") return redirect("/contact");
  if (request.headers.get("Origin") !== url.origin) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const { success } = await env.RATE_LIMITER.limit({ key });
    if (!success) return redirect("/contact/error");

    const data = await request.formData();
    // Only bots see the "website" field. Don't tell them they were caught.
    if (data.get("website")) return redirect("/contact/sent");

    const name = field(data, "name", 100)?.replace(/\s+/g, " ");
    const email = field(data, "email", 200);
    const message = field(data, "message", 5000);
    if (
      !name ||
      !email ||
      !message ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+$/.test(email)
    ) {
      return redirect("/contact/error");
    }

    await env.EMAIL.send({
      to: env.CONTACT_RECIPIENT,
      from: SENDER,
      replyTo: email,
      subject: `Contact form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return redirect("/contact/sent");
  } catch (error) {
    // Log the reason only, never what the visitor wrote.
    console.error(
      "Contact form failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return redirect("/contact/error");
  }
}

const worker = {
  fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname === "/api/contact") {
      return handleContact(request, env);
    }
    return new Response("Not found", { status: 404 });
  },
};

export default worker;
