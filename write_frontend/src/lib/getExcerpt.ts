export const getExcerpt = (markdown: string) => {
  return (
    markdown
      .replace(/[#>*_`~-]/g, "") // remove markdown symbols
      .replace(/\n+/g, " ")

      .trim() + "..."
  );
};
