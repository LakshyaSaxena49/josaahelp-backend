import * as bcrypt from 'bcrypt';

export async function compare(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
export async function hash(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}