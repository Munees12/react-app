// Small API helper that fetches the static companies.json
export async function fetchCompanies() {
  const res = await fetch('/companies.json')
  if (!res.ok) throw new Error('Failed to fetch companies')
  return res.json()
}
