export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormStatus {
  type: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
}
