const pool = require('../database');
exports.check = async (req, res) => { try { await pool.query('SELECT 1'); res.json({ message: 'API running', database: 'connected' }); } catch (error) { res.status(500).json({ message: 'Database connection failed', error: error.message }); } };
