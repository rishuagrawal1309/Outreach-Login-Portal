const BASE_URL = "http://localhost:8080";

async function jsonOrThrow(res, what) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${what} failed: ${res.status} ${res.statusText} – ${text}`);
  }
  return res.json();
}

export async function getMetaData() {
  const orgsRes = await fetch(`${BASE_URL}/api/meta/organisations`, {
    credentials: "include",          // 👈 send JSESSIONID cookie
  });
  const domainsRes = await fetch(`${BASE_URL}/api/meta/domains`, {
    credentials: "include",
  });
  const specsRes = await fetch(`${BASE_URL}/api/meta/specialisations`, {
    credentials: "include",
  });

  const orgs = await jsonOrThrow(orgsRes, "Get organisations");
  const domains = await jsonOrThrow(domainsRes, "Get domains");
  const specs = await jsonOrThrow(specsRes, "Get specialisations");

  return { orgs, domains, specs };
}

export async function logout() {
  const res = await fetch(`${BASE_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include"
  });

  if (!res.ok) {
    throw new Error("Logout failed");
  }

  return res.text();
}

export async function createPlacement(data) {
  const res = await fetch(`${BASE_URL}/api/placements`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",          // 👈 important
    body: JSON.stringify(data),
  });
  return jsonOrThrow(res, "Create placement");
}

export async function getPlacements() {
  const res = await fetch(`${BASE_URL}/api/placements`, {
    credentials: "include",
  });
  return jsonOrThrow(res, "Get placements");
}
