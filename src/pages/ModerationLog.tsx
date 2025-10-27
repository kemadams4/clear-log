import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Clock, Shield, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface ModerationRecord {
  id: string;
  sequenceNumber: number;
  contentId: string;
  moderatorId: string;
  reason: string;
  timestamp: string;
  consensusTimestamp: string;
  signature: string;
  verified: boolean;
}

const ModerationLog = () => {
  const [records, setRecords] = useState<ModerationRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchRecords = async (refresh = false) => {
    if (refresh) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('get-records');
      
      if (error) throw error;

      setRecords(data.records || []);
    } catch (error) {
      toast.error("Failed to load records", {
        description: error instanceof Error ? error.message : "Please try again later",
      });
      
      // Mock data for demo
      setRecords([
        {
          id: "rec-001",
          sequenceNumber: 1,
          contentId: "post-12345",
          moderatorId: "moderator-001",
          reason: "Violates community guidelines - spam content",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          consensusTimestamp: new Date(Date.now() - 3600000).toISOString(),
          signature: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t",
          verified: true,
        },
        {
          id: "rec-002",
          sequenceNumber: 2,
          contentId: "video-abc-xyz",
          moderatorId: "moderator-002",
          reason: "Copyright infringement - unauthorized use of licensed material",
          timestamp: new Date(Date.now() - 1800000).toISOString(),
          consensusTimestamp: new Date(Date.now() - 1800000).toISOString(),
          signature: "0x9z8y7x6w5v4u3t2s1r0q9p8o7n6m5l4k3j2i1h",
          verified: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleRefresh = () => {
    fetchRecords(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border mb-8">
            <CardHeader>
              <CardTitle className="text-3xl bg-gradient-primary bg-clip-text text-transparent">
                Moderation Log
              </CardTitle>
              <CardDescription>
                Transparent, immutable record of all content moderation actions. Each entry is cryptographically verified.
              </CardDescription>
            </CardHeader>
          </Card>

          {isLoading ? (
            <div className="text-center py-12">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Loading records from Hedera...</p>
            </div>
          ) : records.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="py-12 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">No moderation records found</p>
                <Link to="/submit">
                  <Button className="bg-gradient-primary hover:opacity-90">
                    Submit First Record
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {records.map((record) => (
                <RecordCard key={record.id} record={record} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const RecordCard = ({ record }: { record: ModerationRecord }) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-colors">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-sm font-bold">
              #{record.sequenceNumber}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-sm font-medium">{record.contentId}</span>
                {record.verified && (
                  <CheckCircle2 className="w-4 h-4 text-success" />
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {formatDate(record.timestamp)}
              </div>
            </div>
          </div>
          
          <Badge variant={record.verified ? "default" : "secondary"} className="bg-success/20 text-success border-success/30">
            Verified
          </Badge>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Reason</p>
            <p className="text-sm">{record.reason}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Moderator</p>
              <p className="text-xs font-mono">{record.moderatorId}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Consensus Time</p>
              <p className="text-xs font-mono">{formatDate(record.consensusTimestamp)}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground mb-1">Signature</p>
            <p className="text-xs font-mono truncate text-primary">{record.signature}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModerationLog;
