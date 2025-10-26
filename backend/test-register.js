const axios = require('axios');

async function testRegister() {
  try {
    console.log('Testing registration API...');
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Test User',
      email: 'testuser' + Date.now() + '@example.com',
      password: 'test123',
      userType: 'user'
    });
    
    console.log('✅ Registration successful!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('❌ Registration failed:');
    console.error('Error:', error.response?.data || error.message);
  }
}

testRegister();
