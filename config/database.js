const AWS = require('aws-sdk');
require('dotenv').config();

// Configure AWS SDK for DynamoDB Local
AWS.config.update({
  region: process.env.AWS_REGION || 'us-west-2',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'local',
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'local',
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
});

// Create DynamoDB clients
const dynamoDB = new AWS.DynamoDB();
const docClient = new AWS.DynamoDB.DocumentClient();

// Test connection function
const testConnection = async () => {
  try {
    await dynamoDB.listTables().promise();
    console.log('✅ DynamoDB connection successful');
    return true;
  } catch (error) {
    console.error('❌ DynamoDB connection failed:', error.message);
    return false;
  }
};

module.exports = {
  dynamoDB,
  docClient,
  testConnection,
  TABLE_NAME: process.env.DYNAMODB_TABLE_NAME || 'Products'
};
