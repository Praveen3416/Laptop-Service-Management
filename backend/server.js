const express = require('express');
const cors = require('cors');
const app = express();
const serviceRoutes = require('./routes/serviceRoutes');

app.use(cors());
app.use(express.json());
app.use('/api/services', serviceRoutes); // ⬅️ Very important

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
