// Usage: npm run hash   (the password is typed hidden and is not saved in shell history)
const readline = require('readline');
const { Writable } = require('stream');
const { hashPassword } = require('../src/password');

let hidden = false;
const output = new Writable({ write(chunk, enc, done) { if (!hidden) process.stdout.write(chunk, enc); done(); } });
const rl = readline.createInterface({ input: process.stdin, output, terminal: Boolean(process.stdin.isTTY) });

rl.question('New admin password (min 12 characters): ', async password => {
  rl.close();
  process.stdout.write('\n');
  if (password.length < 12 || password.length > 200) {
    console.error('Password must be 12 to 200 characters.');
    process.exit(1);
  }
  console.log(`\nAdd this line to .env:\nADMIN_PASSWORD_HASH=${await hashPassword(password)}`);
});
hidden = true;
