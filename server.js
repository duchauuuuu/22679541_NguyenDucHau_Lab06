const app = require('./app');
const { testConnection } = require('./config/database');

const PORT = process.env.PORT || 3000;

// Test database connection before starting server
const startServer = async () => {
  console.log('🚀 Starting Product Management Application...\n');

  // Test DynamoDB connection
  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.error('❌ Cannot start server: Database connection failed');
    console.log('💡 Make sure DynamoDB Local is running: docker compose up -d');
    process.exit(1);
  }

  // Start server
  const server = app.listen(PORT, () => {
    console.log('\n✅ Server started successfully!');
    console.log(`📡 Server running at: http://localhost:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`\n📋 Available routes:`);
    console.log(`   - GET  /                     -> Homepage (product list)`);
    console.log(`   - GET  /products             -> Product list`);
    console.log(`   - GET  /products/create      -> Create product form`);
    console.log(`   - POST /products             -> Store new product`);
    console.log(`   - GET  /products/:id         -> Product detail`);
    console.log(`   - GET  /products/:id/edit    -> Edit product form`);
    console.log(`   - POST /products/:id/update  -> Update product`);
    console.log(`   - POST /products/:id/delete  -> Delete product`);
    console.log(`   - GET  /products/search      -> Search products`);
    console.log(`\n💡 Press Ctrl+C to stop the server\n`);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('\n🔄 SIGTERM signal received: Closing server gracefully');
    server.close(() => {
      console.log('✅ Server closed');
      process.exit(0);
    });
  });

  process.on('SIGINT', () => {
    console.log('\n\n🔄 SIGINT signal received: Closing server gracefully');
    server.close(() => {
      console.log('✅ Server closed');
      process.exit(0);
    });
  });
};

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled Rejection:', error);
  process.exit(1);
});

// Start the server
startServer();
