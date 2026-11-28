import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from 'next-sanity'
import { ArchitectureDiagram } from './ArchitectureDiagram'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-12 mb-4 text-3xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="my-6 border-l-2 border-[var(--line)] pl-4 italic text-[var(--mute)]">{children}</blockquote>,
    normal: ({ children }) => <p className="my-4 leading-relaxed">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="my-4 list-disc space-y-1 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="my-4 list-decimal space-y-1 pl-6">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} className="underline underline-offset-4">
        {children}
      </a>
    ),
  },
  types: {
    architectureDiagram: ({ value }) => <ArchitectureDiagram caption={value?.caption} />,
  },
}

export function RichText({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null
  return <PortableText value={value} components={components} />
}
