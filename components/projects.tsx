'use client'

import { useState } from 'react'
import { ExternalLink, FileText } from 'lucide-react'
import Image from 'next/image'
import { projects, type ProjectCategory } from '@/lib/data'
import OrganViewerLazy from '@/components/organ-viewer-lazy'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

type CategoryFilter = 'All' | ProjectCategory

export default function Projects() {
  const [filter, setFilter] = useState<CategoryFilter>('All')
  const [selected, setSelected] = useState<number | null>(null)

  const categories: CategoryFilter[] = [
    'All',
    'Computer Vision',
    'Machine Learning',
    'IoT',
  ]

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  const selectedProject = selected !== null ? projects[selected] : null

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Featured Projects</h2>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>

        {/* Category filters */}
        <div className="flex gap-2 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                filter === cat
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((project) => {
            const globalIdx = projects.indexOf(project)
            return (
              <div
                key={globalIdx}
                className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-primary/10">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition flex-1 leading-snug">
                      {project.title}
                    </h3>
                    {project.isPublished && (
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-accent/20 text-accent border border-accent/40 whitespace-nowrap">
                        Published
                      </span>
                    )}
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.highlights.map((h, i) => (
                      <span key={i} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 mb-5 pt-3 border-t border-border/50">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs text-muted-foreground">
                        {tag}{i < project.tags.length - 1 && ' •'}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    <button
                      onClick={() => setSelected(globalIdx)}
                      className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      View Details <ExternalLink size={15} />
                    </button>
                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition"
                      >
                        Paper <FileText size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl leading-snug">{selectedProject.title}</DialogTitle>
                <DialogDescription asChild>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="relative h-48 rounded-lg overflow-hidden bg-primary/10 my-4">
                <Image src={selectedProject.image || '/placeholder.svg'} alt={selectedProject.title} fill className="object-cover" />
              </div>

              <p className="text-sm text-foreground leading-relaxed mb-4">{selectedProject.details}</p>

              {/* 3D Viewer for VR/Medical project */}
              {selectedProject.category === 'Computer Vision' && selectedProject.paperUrl?.includes('springer') && (
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Interactive 3D Organ Demo</h4>
                  <OrganViewerLazy />
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.highlights.map((h, i) => (
                  <span key={i} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                {selectedProject.paperUrl && (
                  <a
                    href={selectedProject.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition"
                  >
                    View Publication <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
