let key = 0;

function nextKey(prefix: string) {
  key += 1;
  return `${prefix}-${key}`;
}

/** Builds minimal Portable Text blocks from plain paragraphs, for demo/fallback content. */
export function paragraphsToBlocks(paragraphs: string[]) {
  return paragraphs.map((text) => ({
    _type: "block",
    _key: nextKey("block"),
    style: "normal",
    children: [{ _type: "span", _key: nextKey("span"), text }],
  }));
}

/** Builds a Portable Text heading + paragraphs block list for legal pages. */
export function headingWithParagraphs(heading: string, paragraphs: string[]) {
  return [
    {
      _type: "block",
      _key: nextKey("block"),
      style: "h3",
      children: [{ _type: "span", _key: nextKey("span"), text: heading }],
    },
    ...paragraphsToBlocks(paragraphs),
  ];
}
