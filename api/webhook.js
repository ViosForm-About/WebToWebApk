const axios = require('axios');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { username, product, amount, code, notes, date } = req.body;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res.status(500).json({ status: false, message: 'Telegram config missing' });
  }

  const message = `
✅ *PEMBELIAN BERHASIL!*

👤 Username: @${username}
📦 Product: ${product}
💰 Pembayaran: Rp ${parseInt(amount).toLocaleString('id-ID')}
🔑 Code: \`${code}\`
📝 Catatan: ${notes || '-'}
📅 Tanggal: ${date}

#PremiumStore #AtlanticH2H
  `.trim();

  try {
    await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      chat_id: chatId,
      text: message,
      parse_mode: 'Markdown',
      disable_web_page_preview: true
    });
    
    return res.status(200).json({ status: true, message: 'Notifikasi terkirim' });
  } catch (error) {
    console.error('Telegram Webhook Error:', error.message);
    return res.status(500).json({ status: false, message: 'Gagal kirim notifikasi' });
  }
};