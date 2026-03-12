export interface User {
  name: string;
  role_id: string;
  email: string;
  password: string;
  is_block: boolean;
}

export interface Login {
  email: string;
  password: string;
}
