import * as bcrypt from 'bcrypt';

const saltOrRounds = 10;

export async function hashPasword(pass: string) {
  return await bcrypt.hash(pass, saltOrRounds);
}

export async function comparePassword(pass: string, hashPass: string) {
  return await bcrypt.compare(pass, hashPass);
}