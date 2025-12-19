import { Header } from '@/components/Header'
import { StatsCard } from '@/components/StatsCard'
import { TipForm } from '@/components/TipForm'
import { OwnerPanel } from '@/components/OwnerPanel'

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative">
        <div className="max-w-4xl mx-auto">
          {/* Hero section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Support Creators</span>
              <br />
              <span className="text-foreground">with cUSD Tips</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Send tips directly using cUSD stablecoin on the Celo network. 
              Fast, secure, and transparent.
            </p>
          </div>

          {/* Main grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left column - Stats */}
            <div className="space-y-6">
              <StatsCard />
            </div>

            {/* Right column - Actions */}
            <div className="space-y-6">
              <TipForm />
              <OwnerPanel />
            </div>
          </div>

          {/* Footer info */}
          <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>Built on Celo • Powered by cUSD stablecoin</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Index
