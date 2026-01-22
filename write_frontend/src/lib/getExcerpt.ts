export const getExcerpt = (markdown: string, limit = 160) => {
  return (
    markdown
      .replace(/[#>*_`~-]/g, "") // remove markdown symbols
      .replace(/\n+/g, " ")
      .slice(0, limit)
      .trim() + "..."
  );
};
