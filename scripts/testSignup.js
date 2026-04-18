const fetch = require('node-fetch');

const testSignup = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User',
                email: `test_${Date.now()}@example.com`,
                password: 'password123'
            })
        });
        const data = await response.json();
        console.log('Signup Response:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
};

testSignup();
