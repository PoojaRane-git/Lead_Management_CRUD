const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');       

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'lead_management',
  password: '2005',
  port: 5432,
});

app.get('/', (req, res) => {
  res.send('Server working');
});

app.get('/api/message', (req, res) => {
  res.json({ message: 'Backend connected successfully' });
});

// Create Lead
app.post('/Userdata', async (req, res) => {   
  try {
    const { name, phone, source, status } = req.body;
    await pool.query(
      'INSERT INTO leads(name, phone, source, status) VALUES($1, $2, $3, $4)',
      [name, phone, source, status]
    );
    res.status(201).send('Inserted');
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database insertion failed' });
  }
});

// Get all leads 
app.get('/Userdata', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM leads');
        res.json(result.rows);
    } catch(error) {
        console.log(error);
        res.status(500).send('Error fetching leads');
    }
});

// 1. Get Total Leads Count
app.get('/totalLeads', async (req, res) => {
    try {
        const result = await pool.query('SELECT count(*) FROM leads');
        // Extracts the raw number string out of [{"count": "X"}]
        res.send(result.rows[0].count); 
    } catch(error) {
        console.log(error);
        res.status(500).send('Error fetching total leads count');
    }
});

// 2. Get Interested / Qualified Deals Count
// NOTE: Cleaned up route name to match your React call exactly
app.get('/QaulifiedDeals', async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT count(*) FROM leads WHERE status = 'Interested'"
        );
        res.send(result.rows[0].count);
    } catch(error) {
        console.log(error);
        res.status(500).send('Error fetching qualified deals count');
    }
});

// 3. Get Not Interested / Lost Deals Count
app.get('/lostdeals', async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT count(*) FROM leads WHERE status = 'Not Interested'"
        );
        res.send(result.rows[0].count);
    } catch(error) {
        console.log(error);
        res.status(500).send('Error fetching lost deals count');
    }
});

// 4. Get Converted / Won Leads Count
app.get('/wonleads', async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT count(*) FROM leads WHERE status = 'Converted'"
        );
        res.send(result.rows[0].count);
    } catch(error) {
        console.log(error);
        res.status(500).send('Error fetching won leads count');
    }
});

// Delete User 
app.delete('/deleteUser/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM leads WHERE id = $1', [id]);
        res.send('User Deleted');
    } catch(error) {
        console.log(error);
        res.status(500).send('Error deleting user');
    }
});

// Update Status
app.put('/updateStatus/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await pool.query(
            'UPDATE leads SET status = $1 WHERE id = $2',
            [status, id]
        );
        res.send('Status Updated');
    } catch(error) {
        console.log(error);
        res.status(500).send('Update Error');
    }
});

//serach user
app.get("/searchUser", async (req, res) => {
  const search = req.query.search;

  try {
    const result = await pool.query(
      "SELECT * FROM leads WHERE name ILIKE $1",
      [`%${search}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});

app.listen(3004, () => {
  console.log('Listening on port 3003');
});

module.exports = pool;