// Quick test for DynamoDB connection
const AWS = require('aws-sdk');

AWS.config.update({
  region: 'us-west-2',
  accessKeyId: 'local',
  secretAccessKey: 'local',
  endpoint: 'http://localhost:8000'
});

const dynamoDB = new AWS.DynamoDB();

console.log('Testing DynamoDB connection...');

dynamoDB.listTables({}, (err, data) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Success! Tables:', data.TableNames);
  }
  process.exit(0);
});

setTimeout(() => {
  console.log('Timeout reached');
  process.exit(1);
}, 5000);
