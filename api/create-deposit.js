const axios = require('axios');
const qs = require('qs');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { reffId, nominal } = req.body;
  const apiKey = process.env.ATLANTIC_API_KEY;
  const baseUrl = process.env.ATLANTIC_BASE_URL || 'https://atlantich2h.com';

  if (!apiKey || !reffId || !nominal) {
    return res.status(400).json({ status: false, message: 'Missing required fields' });
  }

  const paymentData = {
    api_key: apiKey,
    reff_id: reffId,
    nominal: parseInt(nominal),
    type: 'ewallet',
    metode: 'qris'
  };

  try {
    const response = await axios.post(`${baseUrl}/deposit/create`, qs.stringify(paymentData), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 30000
    });
    return res.status(200).json(response.data);
  } catch (error) {
    console.error('Atlantic Create Error:', error.message);
    return res.status(500).json({ 
      status: false, 
      message: 'Gagal membuat invoice QRIS. Coba lagi nanti.' 
    });
  }
};