const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Mengaktifkan CORS untuk frontend
app.use(cors());
app.use(express.json());

// Menyediakan file statis (termasuk gambar) dari folder public
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Endpoint untuk mengambil produk
app.get('/api/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: "ENHYPEN Official Lightstick",
      description: "Official lightstick for ENHYPEN fans.",
      price: 45.99,
      image: "/images/lightstick.jpg"
    },
    {
      id: 2,
      name: "ENHYPEN Hoodie",
      description: "Comfortable hoodie with ENHYPEN logo.",
      price: 39.99,
      image: "/images/hoodie.jpg"
    }
  ];
  res.json({ success: true, payload: products });
});

// Menjalankan server pada port yang sesuai
app.listen(5000, () => {
  console.log('Backend API running on port 5000');
});