export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface accessTokenPayload {
  sid: number;
  username: string;
  email: string;
  role: UserRole;
}