export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface accessTokenPayload {
  sid: string;
  username: string;
  email: string;
  role: UserRole;
}