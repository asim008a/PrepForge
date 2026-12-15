import { useEffect } from 'react';

/**
 * Sets the browser document title consistently per route for accessibility.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title
      ? `${title} — PrepForge`
      : 'PrepForge — Build and refine interview skills';
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
