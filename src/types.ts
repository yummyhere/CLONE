export type PageType = 'home' | 'courses' | 'contact';

export interface Course {
  id: string;
  name: string;
  description: string;
}

export interface RegistrationData {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}

export interface SubscriberData {
  email: string;
}
