import { Metadata } from 'next';

declare global {
  namespace Next {
    interface PageProps {
      params: Promise<{ [key: string]: string }>;
      searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    }
  }
}

export {};
