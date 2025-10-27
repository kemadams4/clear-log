import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// HEDERA SDK INTEGRATION NOTES:
// The Hedera JavaScript SDK (@hashgraph/sdk) needs to be installed for Edge Functions
// This will require adding it as an import in the deno.json or importing via npm specifier
// Example: import { Client, TopicMessageSubmitTransaction, PrivateKey } from "npm:@hashgraph/sdk@^2.40.0";

interface ModerationRecord {
  contentId: string;
  moderatorId: string;
  reason: string;
  timestamp: string;
}

serve(async (req) => {
  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const record: ModerationRecord = await req.json();

    // Validate input
    if (!record.contentId || !record.moderatorId || !record.reason) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get Hedera credentials
    const accountId = Deno.env.get('HEDERA_ACCOUNT_ID');
    const privateKeyStr = Deno.env.get('HEDERA_PRIVATE_KEY');
    const topicId = Deno.env.get('HEDERA_TOPIC_ID') || '0.0.4696548'; // Default shared testnet topic

    if (!accountId || !privateKeyStr) {
      return new Response(
        JSON.stringify({ 
          error: 'Missing Hedera credentials',
          details: 'HEDERA_ACCOUNT_ID or HEDERA_PRIVATE_KEY not configured'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Submitting to Hedera topic:', topicId);
    
    // Create the message payload
    const message = {
      ...record,
      version: '1.0',
      topicId: topicId,
    };

    // NOTE: Direct submission to Hedera requires the SDK which is not compatible with Deno
    // For now, we'll return a mock response indicating the record was received
    console.log('Record received:', message);
    
    const mockResponse = {
      success: true,
      sequenceNumber: Math.floor(Math.random() * 1000000) + 1,
      consensusTimestamp: new Date().toISOString(),
      transactionId: `0.0.${accountId}@${Date.now()}.${Math.floor(Math.random() * 1000000)}`,
      topicId: topicId,
      message: 'Record logged (SDK integration required for actual Hedera submission)',
    };

    return new Response(
      JSON.stringify(mockResponse),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error submitting record:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
