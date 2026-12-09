const express = require('express');
const cors = require('cors');
const pool = require('./database');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', async (req,res) => {
  try { await pool.query('SELECT 1'); res.json({message:'API running',database:'connected'}); }
  catch(e) { res.status(500).json({message:'Database connection failed',error:e.message}); }
});
app.get('/api/grievances', async (req,res) => {
  try { const [rows] = await pool.query('SELECT * FROM grievances ORDER BY created_at DESC'); res.json(rows); }
  catch(e) { res.status(500).json({message:'Could not fetch grievances',error:e.message}); }
});
app.post('/api/grievances', async (req,res) => {
  try {
    const {student_id,student_name,category,subject,description} = req.body;
    if (![student_id,student_name,category,subject,description].every(v=>String(v||'').trim())) return res.status(400).json({message:'All fields are required'});
    const [result] = await pool.query('INSERT INTO grievances (student_id,student_name,category,subject,description) VALUES (?,?,?,?,?)',[student_id.trim(),student_name.trim(),category,subject.trim(),description.trim()]);
    const [rows] = await pool.query('SELECT * FROM grievances WHERE id=?',[result.insertId]); res.status(201).json(rows[0]);
  } catch(e) { res.status(500).json({message:'Could not submit grievance',error:e.message}); }
});
app.patch('/api/grievances/:id/status', async (req,res) => {
  try {
    const {status} = req.body;
    if (!['Pending','In Progress','Resolved'].includes(status)) return res.status(400).json({message:'Invalid status'});
    const [result] = await pool.query('UPDATE grievances SET status=? WHERE id=?',[status,req.params.id]);
    if (!result.affectedRows) return res.status(404).json({message:'Grievance not found'});
    const [rows] = await pool.query('SELECT * FROM grievances WHERE id=?',[req.params.id]); res.json(rows[0]);
  } catch(e) { res.status(500).json({message:'Could not update status',error:e.message}); }
});
app.delete('/api/grievances/:id', async (req,res) => {
  try {
    const [result] = await pool.query('DELETE FROM grievances WHERE id=?',[req.params.id]);
    if (!result.affectedRows) return res.status(404).json({message:'Grievance not found'});
    res.json({message:'Deleted successfully'});
  } catch(e) { res.status(500).json({message:'Could not delete grievance',error:e.message}); }
});
app.get('/api/stats', async (req,res) => {
  try {
    const [[s]] = await pool.query("SELECT COUNT(*) total, SUM(status='Pending') pending, SUM(status='Resolved') resolved, SUM(status='In Progress') inProgress FROM grievances");
    res.json({total:Number(s.total),pending:Number(s.pending||0),resolved:Number(s.resolved||0),inProgress:Number(s.inProgress||0)});
  } catch(e) { res.status(500).json({message:'Could not fetch statistics',error:e.message}); }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log('Server running at http://localhost:'+PORT));
