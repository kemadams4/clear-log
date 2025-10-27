import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowLeft, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const SubmitRecord = () => {
  const [contentId, setContentId] = useState("");
  const [reason, setReason] = useState("");
  const [moderatorId, setModeratorId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contentId || !reason || !moderatorId) {
      toast.error("All fields are required");
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('submit-record', {
        body: {
          contentId,
          reason,
          moderatorId,
          timestamp: new Date().toISOString(),
        },
      });

      if (error) throw error;
      
      toast.success("Record submitted successfully!", {
        description: `Sequence: ${data.sequenceNumber || 'Pending'}`,
      });

      // Reset form
      setContentId("");
      setReason("");
      setModeratorId("");
    } catch (error) {
      toast.error("Failed to submit record", {
        description: error instanceof Error ? error.message : "Please try again later",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-3xl bg-gradient-primary bg-clip-text text-transparent">
                Submit Moderation Record
              </CardTitle>
              <CardDescription>
                Record a content moderation action to the decentralized registry. All submissions are cryptographically signed and timestamped.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="contentId">Content ID</Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setContentId(`content-${Date.now()}`)}
                      className="text-xs h-6"
                    >
                      Generate Example
                    </Button>
                  </div>
                  <Input
                    id="contentId"
                    placeholder="e.g., post-12345 or video-abc-xyz"
                    value={contentId}
                    onChange={(e) => setContentId(e.target.value)}
                    className="font-mono"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Any unique identifier for the content being moderated
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="moderatorId">Moderator ID</Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setModeratorId(`moderator-${Math.floor(Math.random() * 1000)}`)}
                      className="text-xs h-6"
                    >
                      Generate Example
                    </Button>
                  </div>
                  <Input
                    id="moderatorId"
                    placeholder="e.g., moderator-001 or mod@example.com"
                    value={moderatorId}
                    onChange={(e) => setModeratorId(e.target.value)}
                    className="font-mono"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Any identifier for the moderator taking action
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Moderation</Label>
                  <Textarea
                    id="reason"
                    placeholder="Describe the reason for flagging or takedown (e.g., violates community guidelines, spam, copyright infringement)"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="min-h-[120px]"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Clear explanation of why this action was taken
                  </p>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <h4 className="text-sm font-medium mb-2">What happens next?</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Record will be cryptographically signed</li>
                    <li>• Submitted to Hedera consensus topic for ordering</li>
                    <li>• Permanently recorded with timestamp and sequence number</li>
                    <li>• Publicly viewable and verifiable by anyone</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit to Registry
                      <Send className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubmitRecord;
