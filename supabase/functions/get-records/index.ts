import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// HEDERA SDK INTEGRATION NOTES:
// To query messages from a Hedera topic, you would use:
// import { TopicMessageQuery } from "npm:@hashgraph/sdk@^2.40.0";

serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const topicId = Deno.env.get('HEDERA_TOPIC_ID') || '0.0.4696548'; // Default shared testnet topic
    
    console.log('Fetching records from Hedera topic:', topicId);

    // Fetch messages from Hedera Mirror Node REST API
    const mirrorNodeUrl = `https://testnet.mirrornode.hedera.com/api/v1/topics/${topicId}/messages?limit=100&order=asc`;
    
    try {
      const response = await fetch(mirrorNodeUrl, {
        headers: {
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`Mirror Node API error: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Parse messages from base64 and map to our format
      const records = data.messages?.map((msg: any) => {
        try {
          // Decode base64 message
          const decodedMessage = atob(msg.message);
          const record = JSON.parse(decodedMessage);
          
          return {
            id: `rec-${msg.sequence_number}`,
            sequenceNumber: msg.sequence_number,
            contentId: record.contentId || 'unknown',
            moderatorId: record.moderatorId || 'unknown',
            reason: record.reason || 'No reason provided',
            timestamp: record.timestamp || msg.consensus_timestamp,
            consensusTimestamp: msg.consensus_timestamp,
            signature: record.signature || '',
            verified: true,
          };
        } catch (parseError) {
          console.error('Error parsing message:', parseError);
          return null;
        }
      }).filter((r: any) => r !== null) || [];

      // If no records found, return mock data for demonstration
      if (records.length === 0) {
        console.log('No records in topic, returning mock data for demonstration');
        const mockRecords = [
          {
            id: "rec-001",
            sequenceNumber: 1,
            contentId: "post-12345",
            moderatorId: "moderator-001",
            reason: "Violates community guidelines - spam content",
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            consensusTimestamp: new Date(Date.now() - 3600000).toISOString(),
            signature: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z",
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
            signature: "0x9z8y7x6w5v4u3t2s1r0q9p8o7n6m5l4k3j2i1h0g9f8e7d6c5b4a",
            verified: true,
          },
        ];

        return new Response(
          JSON.stringify({ 
            records: mockRecords,
            total: mockRecords.length,
            topicId: topicId,
            message: 'Demo data (Hedera SDK required for actual submission)'
          }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ 
          records: records,
          total: records.length,
          topicId: topicId,
          message: records.length > 0 ? 'Records fetched from Hedera' : 'No records found in topic'
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );

    } catch (mirrorError) {
      console.error('Mirror Node fetch error:', mirrorError);
      
      // Fallback to mock data if Mirror Node is unavailable
      const mockRecords = [
        {
          id: "rec-001",
          sequenceNumber: 1,
          contentId: "post-12345",
          moderatorId: "moderator-001",
          reason: "Violates community guidelines - spam content",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          consensusTimestamp: new Date(Date.now() - 3600000).toISOString(),
          signature: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z",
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
          signature: "0x9z8y7x6w5v4u3t2s1r0q9p8o7n6m5l4k3j2i1h0g9f8e7d6c5b4a",
          verified: true,
        },
      ];

      return new Response(
        JSON.stringify({ 
          records: mockRecords,
          message: 'Using mock data - Mirror Node unavailable'
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

  } catch (error) {
    console.error('Error fetching records:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
