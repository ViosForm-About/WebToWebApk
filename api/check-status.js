const axios = require('axios');
const qs = require('qs');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  const { transactionId } = req.query;
  const apiKey = process.env.ATLANTIC_API_KEY;
  const baseUrl = process.env.ATLANTIC_BASE_URL || 'https://atlantich2h.com';

  if (!apiKey || !transactionId) {
    return res.status(400).json({ status: false, message: 'Missing parameters' });
  }

  try {
    const checkData = qs.stringify({ api_key: apiKey, id: transactionId });
    const response = await axios.post(`${baseUrl}/deposit/status`, checkData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 15000
    });
    return res.status(200).json(response.data);
  } catch (error) {
    console.error('Atlantic Status Error:', error.message);
    return res.status(200).json({ status: false, message: 'Gagal cek status' });
  }
};