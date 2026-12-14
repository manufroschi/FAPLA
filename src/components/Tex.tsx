import { useMemo } from 'react';
import katex from 'katex';

export default function Tex({ tex, block }: { tex: string; block?: boolean }) {
  const html = useMemo(() => katex.renderToString(tex, { displayMode: !!block, throwOnError: false }), [tex, block]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
