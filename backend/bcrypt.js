import bcrypt from 'bcrypt';

const password = 'Hello@123';

async function hashPassword(password) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log('Original Password:', password);
    console.log('Hashed Password:', hashedPassword);

    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log('Password Match:', isMatch);

    const isWrongMatch = await bcrypt.compare('llsubdbsjf', hashedPassword);
    console.log('Wrong Password Match:', isWrongMatch);
}

hashPassword(password).catch((error) => {
    console.error('Error hashing password:', error);
});