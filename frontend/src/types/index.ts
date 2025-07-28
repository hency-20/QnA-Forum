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

export interface AskQuestionFormValues  {
  title: string;
  description: string;
  tags: string[];
};


export interface Tag {
  id: string;
  name: string;
}

export interface QuestionWithTags {
  id: string;
  user_id: string;
  title: string;
  description: string;
  is_closed: boolean;
  createdAt: string;
  updatedAt: string;
  tags: Tag[];
}
