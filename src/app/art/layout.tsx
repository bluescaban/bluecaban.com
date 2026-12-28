export default function ArtLayout({ children }: { children: React.ReactNode }) {
  // tokens.css keys the art palette off this attribute, so it is right before JS loads.
  return <div data-page-world="art">{children}</div>;
}
