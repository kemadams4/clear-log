import { Button } from "@/components/ui/button";
import { Shield, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Powered by Hedera Hashgraph</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Decentralized Content Moderation Registry
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              A transparent, tamper-proof log of content moderation actions. Built on blockchain for accountability and trust.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/submit">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity">
                  Submit Record
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/log">
                <Button size="lg" variant="secondary">
                  View Moderation Log
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <FeatureCard
            icon={<FileText className="w-8 h-8 text-primary" />}
            title="Append-Only Log"
            description="Every moderation action is permanently recorded with timestamp and sequence number. No modifications possible."
          />
          <FeatureCard
            icon={<CheckCircle2 className="w-8 h-8 text-accent" />}
            title="Cryptographic Verification"
            description="Verify the integrity of the entire log chain using cryptographic signatures and Hedera consensus."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-success" />}
            title="Transparent & Auditable"
            description="Public access to all moderation records. Independent auditors can verify actions at any time."
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="space-y-8">
            <Step
              number="1"
              title="Submit Moderation Action"
              description="Platform moderators submit records including content ID, reason, and timestamp. Each record is cryptographically signed."
            />
            <Step
              number="2"
              title="Consensus Recording"
              description="Records are submitted to a Hedera consensus topic, ensuring ordering, timestamping, and immutability through distributed consensus."
            />
            <Step
              number="3"
              title="Public Verification"
              description="Anyone can view the log, verify signatures, and audit the complete chain of moderation actions for transparency."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center bg-gradient-card p-12 rounded-2xl border border-border">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8">
            Explore the moderation log or submit your first record to the registry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/log">
              <Button size="lg" variant="secondary">
                Browse Log
              </Button>
            </Link>
            <Link to="/submit">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90">
                Submit Record
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const Step = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="flex gap-6 items-start">
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-lg font-bold">
      {number}
    </div>
    <div className="flex-1">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default Index;
