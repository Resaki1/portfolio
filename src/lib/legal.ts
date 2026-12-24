// The address is not in this public repository. It comes from .env.local or,
// for deploys, from the build variables in Cloudflare.
function required(name: "LEGAL_STREET" | "LEGAL_CITY") {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export function getLegalAddress() {
  return {
    name: "Christian Reski",
    street: required("LEGAL_STREET"),
    city: required("LEGAL_CITY"),
  };
}
