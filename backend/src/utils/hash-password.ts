import bcrypt from 'bcryptjs';

/**
 * Script to hash passwords for database seeding
 * Run: ts-node src/utils/hash-password.ts
 */

const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  return hashed;
};

const main = async () => {
  const password = 'password123'; // The password used in mock data
  const hashed = await hashPassword(password);
  
  console.log('\n=== Password Hashing for Database ===');
  console.log('Plain text password:', password);
  console.log('Hashed password:', hashed);
  console.log('\nUpdate your database INSERT statements to use the hashed password above');
  console.log('Example:');
  console.log(`INSERT INTO users (email, password, role, isVerified) VALUES`);
  console.log(`('admin@ahhchip.com', '${hashed}', 'admin', TRUE);`);
  console.log('\n=====================================\n');
};

main();
