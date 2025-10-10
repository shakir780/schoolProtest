#!/usr/bin/env tsx

import { config } from 'dotenv';
import { seedNigeriaData } from './src/db/seed';

// Load environment variables
config({ path: '.env' });

async function setupDatabase() {
  try {
    console.log('🚀 Setting up Nigeria states and LGAs database...');
    
    // Check if DATABASE_URL is set
    if (!process.env.DATABASE_URL) {
      console.error('❌ DATABASE_URL is not set in your .env file');
      console.log('Please create a .env file with your database connection string');
      console.log('Example: DATABASE_URL=postgresql://username:password@hostname:port/database');
      process.exit(1);
    }

    console.log('📊 Seeding Nigeria states and LGAs...');
    await seedNigeriaData();
    
    console.log('✅ Database setup completed successfully!');
    console.log('📈 You can now run your application with: npm run dev');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

// Run the setup
setupDatabase();






