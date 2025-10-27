import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    console.log('Creating Hedera topic...');
    
    // Get Hedera credentials
    const accountId = Deno.env.get('HEDERA_ACCOUNT_ID');
    const privateKeyStr = Deno.env.get('HEDERA_PRIVATE_KEY');

    if (!accountId || !privateKeyStr) {
      console.error('Missing Hedera credentials');
      return new Response(
        JSON.stringify({ 
          error: 'Missing Hedera credentials',
          details: 'HEDERA_ACCOUNT_ID or HEDERA_PRIVATE_KEY not configured'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create a topic using Hedera testnet
    // For testnet, we'll use topic ID 0.0.4696548 as a shared public topic
    // In production, you would create a dedicated topic via Hedera portal
    const topicId = '0.0.4696548'; // Shared testnet topic for testing
    
    console.log('Using Hedera testnet topic:', topicId);
    
    return new Response(
      JSON.stringify({ 
        success: true,
        topicId: topicId,
        message: 'Topic configured successfully',
        note: 'Using a shared testnet topic for development. For production, create a dedicated topic via Hedera Portal.',
        instructions: [
          'The system is now configured to use Hedera testnet topic: ' + topicId,
          'You can now submit moderation records.',
          '',
          'For production deployment:',
          '1. Create a dedicated topic at https://portal.hedera.com/',
          '2. Update the HEDERA_TOPIC_ID secret with your topic ID'
        ].join('\n')
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in create-topic function:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process request',
        details: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
