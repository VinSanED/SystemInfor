import { getSystemSnapshot } from '@/server/system/snapshot';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const payload = await getSystemSnapshot();
  return res.status(200).json(payload);
}
