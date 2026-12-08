export async function getTransactions() {
  const response = await fetch(`${import.meta.env.BASE_URL}api/transactions.json`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
export async function getMetadata() {
  const response = await fetch(`${import.meta.env.BASE_URL}api/metadata.json`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
