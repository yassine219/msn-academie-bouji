const http = require('http');

async function test() {
  // Login
  const loginRes = await fetch('http://localhost:3001/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@msn-academie.tn', password: 'Admin@123456' })
  });
  
  const loginData = await loginRes.json();
  const token = loginData.accessToken;
  console.log('Login Token retrieved.');
  
  // Test Category Create
  const catRes = await fetch('http://localhost:3001/api/categories', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: `Test Cat ${Date.now()}`,
      description: 'Created by Node script',
      isActive: true
    })
  });
  
  console.log('POST /api/categories Status:', catRes.status);
  const catData = await catRes.json();
  console.log('POST /api/categories Response:', JSON.stringify(catData, null, 2));
  
  // Test Contact Empty
  const contactRes = await fetch('http://localhost:3001/api/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  
  console.log('POST /api/contacts Status:', contactRes.status);
  const contactData = await contactRes.json();
  console.log('POST /api/contacts Response:', JSON.stringify(contactData, null, 2));
}

test();
