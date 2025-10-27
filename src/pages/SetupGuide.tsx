import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SetupGuide() {
  const [topicId, setTopicId] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to backend
    localStorage.setItem('HEDERA_TOPIC_ID', topicId);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Hedera Setup Guide</h1>
          <p className="text-muted-foreground">Configure your Hedera topic for the moderation registry</p>
        </div>

        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            The Hedera JavaScript SDK is not compatible with serverless edge functions. 
            You'll need to manually create a topic using the Hedera Portal or HashScan.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Step 1: Create a Hedera Topic</CardTitle>
            <CardDescription>Use one of these methods to create your topic</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                Method A: Hedera Portal <ExternalLink className="h-4 w-4" />
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Visit <a href="https://portal.hedera.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">portal.hedera.com</a></li>
                <li>Log in with your testnet account credentials</li>
                <li>Navigate to "Topics" section</li>
                <li>Click "Create New Topic"</li>
                <li>Set memo to: "Decentralized Content Moderation Registry"</li>
                <li>Submit the transaction</li>
                <li>Copy the Topic ID (format: 0.0.XXXXXX)</li>
              </ol>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                Method B: HashScan Testnet <ExternalLink className="h-4 w-4" />
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground ml-4">
                <li>Visit <a href="https://hashscan.io/testnet" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">hashscan.io/testnet</a></li>
                <li>Connect your Hedera wallet</li>
                <li>Navigate to Topics</li>
                <li>Create a new consensus topic</li>
                <li>Copy the generated Topic ID</li>
              </ol>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Step 2: Save Your Topic ID</CardTitle>
            <CardDescription>Enter the Topic ID you created above</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topicId">Hedera Topic ID</Label>
              <Input
                id="topicId"
                placeholder="0.0.XXXXXX"
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground">
                Format: 0.0.XXXXXX (e.g., 0.0.123456)
              </p>
            </div>

            <Button 
              onClick={handleSave} 
              className="w-full"
              disabled={!topicId.match(/^0\.0\.\d+$/)}
            >
              {saved ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Saved!
                </>
              ) : (
                'Save Topic ID'
              )}
            </Button>

            {saved && (
              <Alert className="bg-success/10 border-success">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <AlertDescription className="text-success">
                  Topic ID saved successfully! You can now submit moderation records.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Step 3: Configure Lovable Cloud</CardTitle>
            <CardDescription>Add the Topic ID as a secret</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              For production deployment, add your Topic ID as a secret in Lovable Cloud:
            </p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground ml-4">
              <li>Open Lovable Cloud settings</li>
              <li>Navigate to Secrets</li>
              <li>Add a new secret: <code className="bg-muted px-1 py-0.5 rounded">HEDERA_TOPIC_ID</code></li>
              <li>Paste your Topic ID as the value</li>
            </ol>
          </CardContent>
        </Card>

        <div className="flex justify-center gap-4">
          <Button variant="outline" asChild>
            <a href="/">Back to Home</a>
          </Button>
          <Button asChild>
            <a href="/submit">Submit a Record</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
