async function testAPI() {
    console.log('--- POS API Integration Test ---');
    const baseUrl = 'http://localhost:5000/api/products';

    try {
        // 1. Get initial products
        const res1 = await fetch(baseUrl);
        const data1 = await res1.json();
        console.log('Initial GET:', data1.dbStatus, 'Count:', data1.products.length);

        // 2. Add a new product
        console.log('Adding new product...');
        const res2 = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Fetch Test Item',
                barcode: 'FETCH-' + Date.now(),
                sellingPrice: 15.5,
                costPrice: 8.0,
                category: 'General',
                stockQuantity: 50
            })
        });
        const data2 = await res2.json();
        console.log('POST Response:', data2.dbStatus, 'New ID:', data2._id);

        // 3. Get products again to verify persistence in memory
        const res3 = await fetch(baseUrl);
        const data3 = await res3.json();
        console.log('Final GET:', data3.dbStatus, 'New Count:', data3.products.length);

        if (data3.products.length > data1.products.length) {
            console.log('SUCCESS: Product was added and retrieved from memory.');
        } else {
            console.error('FAILURE: Product count did not increase.');
        }

    } catch (err) {
        console.error('TEST ERROR:', err.message);
    }
}

testAPI();
