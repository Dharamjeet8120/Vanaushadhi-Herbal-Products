// Backend kabhi [] bhejta hai, kabhi { data: [] } — dono ko list bana deta hai.
export function extractList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}
