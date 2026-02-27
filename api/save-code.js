const fs = require('fs').promises;
const path = require('path');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { username, product, code, timestamp } = req.body;
  
  if (!username || !product || !code) {
    return res.status(400).json({ status: false, message: 'Missing required fields' });
  }

  const dbPath = path.join(process.cwd(), 'codes_db.json');
  
  try {
    let db = [];
    try {
      const data = await fs.readFile(dbPath, 'utf8');
      db = JSON.parse(data);
    } catch (e) {
      // File belum ada, buat baru
    }

    db.push({ username, product, code, timestamp, status: 'active' });
    
    await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
    
    return res.status(200).json({ 
      status: true, 
      message: 'Code saved successfully',
      code 
    });
  } catch (error) {
    console.error('Save Code Error:', error.message);
    return res.status(500).json({ status: false, message: 'Gagal menyimpan code' });
  }
};