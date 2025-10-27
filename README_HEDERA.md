# Decentralized Content Moderation Registry

A transparent, tamper-proof log of content moderation actions built on Hedera Hashgraph. This MVP provides an append-only registry where platform moderators can submit records of content takedowns, and independent auditors can verify the integrity of the moderation chain.

## 🎯 Project Overview

**Purpose**: Create accountability in content moderation by maintaining a public, verifiable log of all moderation actions on the Hedera Hashgraph network.

**Key Features**:
- ✅ Submit moderation records (content ID, reason, moderator ID, timestamp)
- ✅ View complete moderation log with timeline interface
- ✅ Cryptographic signature verification for tamper-proof integrity
- ✅ Powered by Hedera consensus topics for ordering and timestamping

## 🏗️ Architecture

### Frontend
- **Framework**: React with TypeScript
- **UI Components**: shadcn/ui with custom blockchain theme
- **Styling**: Tailwind CSS with purple/blue gradient design system
- **Routing**: React Router for navigation

### Backend
- **Platform**: Lovable Cloud (Supabase-powered)
- **Functions**: Edge Functions (Deno runtime) for Hedera integration
- **Database**: PostgreSQL for caching log entries (with Hedera as source of truth)
- **Blockchain**: Hedera Hashgraph via consensus topics

### Blockchain Integration
- **Network**: Hedera Hashgraph (Testnet for MVP)
- **Mechanism**: Consensus Submit Message to ordered topic
- **SDK**: Hedera JavaScript SDK
- **Signatures**: ED25519 cryptographic signing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Hedera testnet account (create at [portal.hedera.com](https://portal.hedera.com))
- Git

### Installation

1. **Clone the repository**
```bash
git clone <YOUR_GIT_URL>
cd <PROJECT_NAME>
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Hedera credentials**

You'll need to add your Hedera testnet credentials as secrets:
- `HEDERA_ACCOUNT_ID` - Your testnet account ID (e.g., 0.0.12345)
- `HEDERA_PRIVATE_KEY` - Your account's private key
- `HEDERA_TOPIC_ID` - Consensus topic ID (will be created on first run if not provided)

These will be securely stored in Lovable Cloud and accessible to Edge Functions.

4. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## 📋 Implementation Roadmap

### ✅ Phase 1: Frontend (Complete)
- [x] Landing page with project overview
- [x] Submit record form with validation
- [x] Moderation log viewer with timeline UI
- [x] Blockchain-themed design system
- [x] Responsive layouts

### 🔄 Phase 2: Backend Integration (Next Steps)
- [ ] Edge Function: `create-topic` - Initialize Hedera consensus topic
- [ ] Edge Function: `submit-record` - Sign and submit records to Hedera
- [ ] Edge Function: `get-records` - Fetch messages from Hedera topic
- [ ] Edge Function: `verify-signatures` - Validate signature chain
- [ ] Database table: `moderation_records` for caching with RLS policies

### 🔮 Phase 3: Advanced Features
- [ ] Batch record submission
- [ ] Advanced filtering and search
- [ ] Export log as JSON/CSV
- [ ] Webhook notifications for new records
- [ ] Analytics dashboard

## 🔐 Security Considerations

### Current Security Model
- **No Authentication**: MVP focuses on core functionality
- **Public Read**: All log entries are publicly viewable
- **Write Control**: Submit endpoint should be secured in production

### Production Recommendations
1. Implement authentication for submit endpoint
2. Add rate limiting to prevent spam
3. Use RLS policies in database for access control
4. Implement moderator authorization system
5. Add API key authentication for external integrations

## 🧪 Testing

### Manual Testing Flow
1. Navigate to `/submit`
2. Fill in moderation record details
3. Submit to registry
4. View entry in `/log`
5. Verify signature and consensus timestamp

### Edge Function Testing
```bash
# Test topic creation
curl -X POST https://[project-id].supabase.co/functions/v1/create-topic \
  -H "Authorization: Bearer [anon-key]"

# Test record submission
curl -X POST https://[project-id].supabase.co/functions/v1/submit-record \
  -H "Authorization: Bearer [anon-key]" \
  -H "Content-Type: application/json" \
  -d '{
    "contentId": "test-001",
    "moderatorId": "mod-test",
    "reason": "Test submission"
  }'
```

## 📚 Technology Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18 + TypeScript |
| UI Framework | shadcn/ui + Tailwind CSS |
| Backend | Lovable Cloud (Supabase) |
| Serverless | Deno Edge Functions |
| Database | PostgreSQL |
| Blockchain | Hedera Hashgraph |
| SDK | @hashgraph/sdk |
| Crypto | ED25519 signatures |
| Hosting | Lovable Platform |

## 🔗 Key Endpoints

### Frontend Routes
- `/` - Landing page and project overview
- `/submit` - Submit new moderation record
- `/log` - View complete moderation log

### API Endpoints (To be implemented)
- `POST /api/submit-record` - Submit moderation action
- `GET /api/get-records` - Fetch all records
- `POST /api/verify-chain` - Verify signature integrity
- `POST /api/create-topic` - Initialize Hedera topic

## 📖 Hedera Integration Details

### Consensus Topic Structure
Each moderation record is submitted as a message to a Hedera consensus topic with the following structure:

```json
{
  "contentId": "post-12345",
  "moderatorId": "moderator-001",
  "reason": "Violates community guidelines",
  "timestamp": "2025-10-23T14:30:00.000Z",
  "signature": "0x...",
  "previousHash": "0x..."
}
```

### Signature Chain
- Each record is signed with ED25519 private key
- Includes hash of previous record for chain integrity
- Consensus timestamp provided by Hedera network
- Sequence numbers ensure ordering

## 🤝 Contributing

This is an MVP focused on core functionality. Future enhancements welcome:
- Additional verification tools
- Integration with existing moderation platforms
- Advanced analytics and reporting
- Multi-topic support for different platforms

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Support

For issues or questions:
1. Check existing issues on GitHub
2. Review Hedera documentation: [docs.hedera.com](https://docs.hedera.com)
3. Lovable Cloud docs: [docs.lovable.dev](https://docs.lovable.dev)

## 🎯 Next Steps

1. **Add Hedera credentials** via Lovable Cloud secrets
2. **Create Edge Functions** for Hedera SDK integration
3. **Test topic creation** and message submission
4. **Implement signature verification** logic
5. **Deploy** to production when ready

---

Built with ❤️ using Hedera Hashgraph and Lovable Cloud
