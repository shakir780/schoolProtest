// Simple test script to verify Swagger endpoints
const http = require('http');

const testEndpoint = (path, description) => {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:3003${path}`, (res) => {
      console.log(`✅ ${description}: ${res.statusCode}`);
      resolve(res.statusCode);
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${description}: ${err.message}`);
      resolve(null);
    });
  });
};

const runTests = async () => {
  console.log('🧪 Testing Swagger API endpoints...\n');
  
  await testEndpoint('/api/', 'Root endpoint');
  await testEndpoint('/api/health', 'Health check');
  await testEndpoint('/api/docs/openapi.json', 'OpenAPI JSON');
  await testEndpoint('/api/docs/', 'Swagger UI');
  
  console.log('\n✨ Test completed!');
  console.log('\n📚 Access your API documentation at:');
  console.log('   • Swagger UI: http://localhost:3003/api/docs/');
  console.log('   • OpenAPI JSON: http://localhost:3003/api/docs/openapi.json');
};

runTests();
