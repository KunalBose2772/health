const axios = require('axios');

async function testLogin() {
    try {
        const response = await axios.post('http://localhost:3001/api/v1/auth/login', {
            email: 'admin@demohospital.com',
            password: 'password123'
        }, {
            headers: {
                'Content-Type': 'application/json',
                'X-Tenant-Slug': 'demo-hospital'
            }
        });
        console.log('Success:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
    }
}

async function testSuperLogin() {
    try {
        const response = await axios.post('http://localhost:3001/api/v1/auth/super/login', {
            email: 'superadmin@globalwebify.com',
            password: 'password123'
        });
        console.log('Super Success:', response.data);
    } catch (error) {
        console.error('Super Error:', error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
    }
}

testLogin().then(testSuperLogin);
