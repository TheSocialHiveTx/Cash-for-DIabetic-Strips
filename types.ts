
export interface Brand {
  name: string;
  image: string;
  category: 'test-strip' | 'sensor';
}

export interface City {
  name: string;
}

export interface InquiryForm {
  name: string;
  phone: string;
  supplies: string;
  quantity: string;
  expiration: string;
}

export interface AIResponse {
  accepted: boolean;
  message: string;
  estimatedRange?: string;
}
