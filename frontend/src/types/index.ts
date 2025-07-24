export interface Signup {
  name: string;
  email: string;
  password: string;
}

export interface Login {
  email: string;
  password: string;
}

export interface User{
 id: string;
  name: string;
  email: string;
  role: 'admin' | 'user'; 
}

export interface LoginResponse  {
 data: User;
};