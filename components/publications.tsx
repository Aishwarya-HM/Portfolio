'use client'

import { useState } from 'react'
import { ExternalLink, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { publications, type PublicationType } from '@/lib/data'

type FilterTab = 'all' | PublicationType

function apa(p: (typeof publications)[number]): string {
  const authorsStr = p.authors ?? 'Aishwarya, H. M.'
  const year = p.date.match(/\d{4}/)?.[0] ?? p.date
  if (p.type === 'blog') {
    return `${authorsStr} (${year}). ${p.title}. ${p.publisher}. ${p.url ?? ''}`
  }
  const pages = p.pages ? `, pp. ${p.pages}` : ''
  const vol = p.volume ? `, ${p.volume}` : ''
  return `${authorsStr} (${year}). ${p.title}. ${p.publisher}${vol}${pages}. ${p.doi ?? p.paperUrl ?? ''}`
}

function bibtex(p: (typeof publications)[number]): string {
  const year = p.date.match(/\d{4}/)?.[0] ?? p.date
  const key = `aishwarya${year}${p.title.split(' ')[0].toLowerCase()}`
  const type = p.type === 'journal' ? '@article' : p.type === 'blog' ? '@misc' : '@inproceedings'
  const url = p.doi ?? p.paperUrl ?? p.url ?? ''
  return `${type}{${key},\n  author    = {${p.authors ?? 'Aishwarya, H. M.'}},\n  title     = {${p.title}},\n  year      = {${year}},\n  publisher = {${p.publisher}},${p.pages ? `\n  pages     = {${p.pages}},` : ''}${p.volume ? `\n  series    = {${p.volume}},` : ''}\n  url       = {${url}}\n}`
}

export default function Publications() {
  const [filter, setFilter] = useState<FilterTab>('all')
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const tabs: { value: FilterTab; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'journal', label: 'Journal' },
    { value: 'conference', label: 'Conference' },
    { value: 'blog', label: 'Blog' },
  ]

  const filtered = filter === 'all' ? publications : publications.filter((p) => p.type === filter)

  const handleCite = (p: (typeof publications)[number], idx: number) => {
    const text = `APA:\n${apa(p)}\n\nBibTeX:\n${bibtex(p)}`
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx)
      toast.success('Citation copied to clipboard', {
        description: 'APA and BibTeX formats included.',
        duration: 3000,
      })
      setTimeout(() => setCopiedIdx(null), 2000)
    })
  }

  return (
    <section id="publications" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/30 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-3">Publications & Articles</h2>
          <p className="text-lg text-muted-foreground">Research papers and technical articles</p>
          <div className="w-12 h-1 bg-primary rounded-full mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                filter === tab.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {tab.label}
              <span className="ml-2 text-xs opacity-70">
                ({tab.value === 'all' ? publications.length : publications.filter((p) => p.type === tab.value).length})
              </span>
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((pub) => {
            const globalIdx = publications.indexOf(pub)
            return (
              <div
                key={globalIdx}
                className="group relative bg-card border-2 border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 flex flex-col"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-xl" />

                {/* Publisher + type badge row */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary border border-primary/30">
                    {pub.publisher}
                  </span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-secondary text-muted-foreground border border-border capitalize">
                    {pub.type}
                  </span>
                  {pub.orcid && (
                    <a
                      href={pub.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full bg-[#A6CE39]/15 text-[#538200] border border-[#A6CE39]/40 hover:bg-[#A6CE39]/25 transition font-medium dark:text-[#A6CE39]"
                    >
                      ORCID
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>

                <h3 className="text-base font-bold mb-1 text-foreground leading-snug group-hover:text-primary transition">
                  {pub.title}
                </h3>

                {pub.authors && (
                  <p className="text-xs text-muted-foreground mb-1 italic">{pub.authors}</p>
                )}
                {pub.volume && (
                  <p className="text-xs text-muted-foreground mb-1">{pub.volume}{pub.pages ? `, pp. ${pub.pages}` : ''}</p>
                )}

                <p className="text-xs text-muted-foreground mb-4">{pub.date}</p>

                <ul className="space-y-2 mb-4 flex-1">
                  {pub.highlights.map((point, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-primary flex-shrink-0 mt-0.5">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-4">
                  {pub.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/50">
                  {pub.doi && (
                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition"
                    >
                      DOI <ExternalLink size={13} />
                    </a>
                  )}
                  {(pub.paperUrl || pub.url) && (
                    <a
                      href={pub.paperUrl ?? pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition"
                    >
                      {pub.type === 'blog' ? 'Read Article' : 'View Paper'}
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    onClick={() => handleCite(pub, globalIdx)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    title="Copy APA + BibTeX citation"
                  >
                    {copiedIdx === globalIdx ? (
                      <><Check size={13} className="text-green-500" /> Copied</>
                    ) : (
                      <><Copy size={13} /> Cite</>
                    )}
                  </button>
                </div>

                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
