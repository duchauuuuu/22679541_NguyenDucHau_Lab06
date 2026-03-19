const { dynamoDB, docClient, TABLE_NAME } = require('../config/database');

// Simpler initialization without waitFor (which may hang with DynamoDB Local)
const createTable = async () => {
  const params = {
    TableName: TABLE_NAME,
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' }
    ],
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' }
    ],
    BillingMode: 'PAY_PER_REQUEST' // Use on-demand billing for local
  };

  try {
    // Check if table exists
    try {
      await dynamoDB.describeTable({ TableName: TABLE_NAME }).promise();
      console.log(`⚠️  Table "${TABLE_NAME}" already exists`);

      // Delete existing table
      console.log(`🗑️  Deleting existing table...`);
      await dynamoDB.deleteTable({ TableName: TABLE_NAME }).promise();

      // Wait a bit for deletion
      console.log('⏳ Waiting 3 seconds for table deletion...');
      await new Promise(resolve => setTimeout(resolve, 3000));
    } catch (error) {
      // Table doesn't exist, that's fine
      if (error.code !== 'ResourceNotFoundException') {
        throw error;
      }
    }

    // Create new table
    console.log(`🔨 Creating table "${TABLE_NAME}"...`);
    await dynamoDB.createTable(params).promise();

    // Wait for table to be ready
    console.log('⏳ Waiting 2 seconds for table creation...');
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Verify table exists
    const description = await dynamoDB.describeTable({ TableName: TABLE_NAME }).promise();

    console.log(`✅ Table "${TABLE_NAME}" created successfully!`);
    console.log(`📊 Table Status: ${description.Table.TableStatus}`);
    console.log('📋 Table Schema:');
    console.log('   - id (String) - Partition Key');
    console.log('   - name (String)');
    console.log('   - price (Number)');
    console.log('   - unit_in_stock (Number)');
    console.log('   - url_image (String)');
    console.log('   - created_at (String)');
    console.log('   - updated_at (String)');

    return true;
  } catch (error) {
    console.error('❌ Error creating table:', error.message);
    return false;
  }
};

// Main execution
const main = async () => {
  console.log('🚀 DynamoDB Table Initialization Started\n');

  const success = await createTable();

  if (success) {
    console.log('\n🎉 Database initialization completed!');
    console.log('You can now start the application with: npm run dev\n');
  } else {
    console.log('\n❌ Database initialization failed\n');
    process.exit(1);
  }

  process.exit(0);
};

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { createTable };
