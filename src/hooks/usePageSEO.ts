import { useEffect } from 'react';

export function usePageSEO(title: string, description: string) {
  useEffect(() => {
    document.title = title;

    let metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.append(metaDescription);
    }

    metaDescription.content = description;
  }, [title, description]);
}
