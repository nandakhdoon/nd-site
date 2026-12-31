export function updatePageMeta(title: string, description: string) {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const tag = document.querySelector(selector);
    if (tag) {
      tag.setAttribute("content", content);
    }
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);
}
