import dynamic from 'next/dynamic'

const OrganViewer = dynamic(() => import('./organ-viewer'), {
  ssr: false,
  loading: () => (
    <div className="rounded-xl overflow-hidden border border-border bg-card animate-pulse">
      <div className="h-8 bg-secondary/60" />
      <div className="h-14 bg-secondary/40 border-b border-border" />
      <div className="h-72 sm:h-80 bg-secondary/30 flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Loading 3D viewer…</p>
      </div>
    </div>
  ),
})

export default OrganViewer
