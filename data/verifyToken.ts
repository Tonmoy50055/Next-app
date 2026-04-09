import { TUser } from '@/zustand/useAuthStore';
import { jwtDecode } from 'jwt-decode';

// export type TDecodedUser = {
//   id: string;
//   username: string;
//   email: string;
//   iat: number;
//   exp: number;
// };

export const verifyToken = (token: string) => {
  return jwtDecode<TUser>(token)
};
