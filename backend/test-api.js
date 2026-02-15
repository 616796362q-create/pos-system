const axios = require('axios');

async function testAPI() {
    console.log('Testing GET /api/products...');
    try {
        const getRes = await axios.get('http://localhost:5000/api/products');
        console.log('GET Success:', getRes.data.dbStatus, 'Count:', getRes.data.products.length);

        console.log('Testing POST /api/products...');
        const postRes = await axios.post('http://localhost:5000/api/products', {
            name: 'Test Item',
            barcode: 'TEST-' + Date.now(),
            sellingPrice: 10,
            costPrice: 5,
            category: 'General',
            stockQuantity: 100
        });
        console.log('POST Success:', postRes.data.dbStatus, 'ID:', postRes.data._id);

        console.log('Testing GET /api/products again...');
        const getRes2 = await axios.get('http://localhost:5000/api/products');
        console.log('GET Success:', getRes2.data.dbStatus, 'New Count:', getRes2.data.products.length);

        process.exit(0);
    } catch (err) {
        console.error('API Test Failed');
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', JSON.stringify(err.response.data));
        } else {
            console.error('Error:', err.message);
        }
        process.exit(1);
    }
}

testAPI();
