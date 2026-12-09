const express = require('express');
const cors = require('cors');
require('dotenv').config();
const grievanceRoutes = require('./routes/grievanceRoutes');
const statsRoutes = require('./routes/statsRoutes');
const { check } = require('./controllers/healthController');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', check);
app.use('/api/grievances', grievanceRoutes);
app.use('/api/stats', statsRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log('Server running at http://localhost:'+PORT));
