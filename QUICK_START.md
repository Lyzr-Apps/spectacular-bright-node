# Lyzr Credit Cost Calculator - Quick Start Guide

## Getting Started

The application is already running and fully functional at `http://0.0.0.0:3333`

### What's Included

✓ Complete Next.js application with dark theme
✓ Cost calculation calculator with form validation
✓ API endpoint for cost calculations
✓ Responsive mobile and desktop design
✓ Export, copy, and clear functionality
✓ Professional dark theme with electric blue accents

## File Locations

### Main Application Files
- **Main Component**: `/app/project/app/page.tsx` (700+ lines, all UI logic)
- **API Endpoint**: `/app/project/app/calculate-costs/route.ts` (cost calculations)
- **Layout**: `/app/project/app/layout.tsx` (metadata, dark theme)
- **Styles**: `/app/project/app/globals.css` (CSS variables, utilities)

### Documentation
- **Full README**: `/app/project/CALCULATOR_README.md`
- **Implementation Details**: `/app/project/IMPLEMENTATION_SUMMARY.md`
- **This File**: `/app/project/QUICK_START.md`

## Core Features

### 1. Problem Statement Input
- Textarea with auto-resize (120px-300px)
- Character counter (0-500 limit)
- Validation feedback
- 5 pre-populated examples

### 2. Configuration Options
- **Usage Tier**: Low (100/mo), Medium (1,000/mo), High (10,000/mo)
- **Model**: GPT-4.1, GPT-5, GPT-5 Mini
- **RAI**: Responsible AI toggle (+$5/month)

### 3. Cost Breakdown
- Agent costs ($/agent)
- Knowledge base costs ($/KB)
- Tool/integration costs ($/tool)
- Usage tier costs
- Model token costs
- RAI costs (if enabled)
- **Total monthly cost**

### 4. Architecture Recommendations
- Agent count recommendation
- Knowledge base count
- Tool/integration count
- Visual flow diagram

### 5. Actions
- **Copy**: Copy results to clipboard
- **Export**: Download as text file
- **Clear**: Reset form and results

## API Usage

### Cost Calculation Endpoint

**Endpoint**: `POST /api/calculate-costs`

**Request**:
```json
{
  "problemStatement": "Your use case description (20-500 chars)",
  "usageTier": "Low" | "Medium" | "High",
  "modelPreference": "GPT-4.1" | "GPT-5" | "GPT-5 Mini",
  "includeRai": true | false
}
```

**Response**:
```json
{
  "architecture": {
    "agent_count": 2,
    "kb_count": 1,
    "tool_count": 2,
    "description": "..."
  },
  "costs": {
    "agents": { "quantity": 2, "unit_cost": 5, "total": 10 },
    "knowledge_base": { "quantity": 1, "unit_cost": 3, "total": 3 },
    "tools": { "quantity": 2, "unit_cost": 2, "total": 4 },
    "usage_tier": { "tier": "Medium", "cost": 2 },
    "rai": { "enabled": false, "cost": 0 },
    "model_usage": {
      "model": "GPT-4.1",
      "input_tokens": 10000,
      "output_tokens": 5000,
      "cost": 0.45
    },
    "total_monthly": 19.45
  }
}
```

## Testing the Application

### Test Scenario 1: Basic Calculation
1. Go to http://0.0.0.0:3333
2. Type a problem: "Customer support bot with knowledge base"
3. Keep Medium tier and GPT-4.1
4. Click "Calculate Costs"
5. View results (cost breakdown, architecture, etc.)

### Test Scenario 2: With RAI
1. Type a problem statement
2. Select "High" usage tier
3. Change model to "GPT-5"
4. Enable RAI checkbox
5. Click "Calculate Costs"
6. Total cost should be higher due to RAI (+$5) and tier

### Test Scenario 3: Quick Example
1. Click dropdown "Select an example..."
2. Choose "HR onboarding assistant with document KB and Slack notifications"
3. Click "Calculate Costs"
4. View results

### Test Scenario 4: Export Results
1. Complete a calculation
2. Click "Export" button
3. Text file with report is downloaded
4. Open in any text editor

### Test Scenario 5: Copy Results
1. Complete a calculation
2. Click "Copy" button
3. Button shows "Copied" confirmation
4. Paste results elsewhere

## Environment Setup

### Development
```bash
npm run dev
```
Server runs on `http://0.0.0.0:3333`

### Production Build
```bash
npm run build
npm run start
```

## Configuration

### Using Lyzr API
If you have a Lyzr API key, add to `.env.local`:
```
LYZR_API_KEY=your_key_here
```

Without this, the application uses realistic mock data for testing.

## Component Architecture

```
Page (main calculator)
├── Header (logo, title, tagline)
├── Left Column (Input)
│   ├── Problem Input Card
│   │   ├── Textarea
│   │   ├── Character counter
│   │   └── Examples dropdown
│   ├── Configuration Panel
│   │   ├── Usage tier radio group
│   │   ├── Model selector
│   │   └── RAI checkbox
│   ├── Calculate button
│   └── Error alerts
└── Right Column (Results)
    ├── Empty state / Loading skeleton
    └── Results (when available)
        ├── Architecture Summary
        ├── Cost Breakdown Table
        ├── Model Usage Card
        ├── Assumptions Disclosure
        └── Action Buttons
```

## Styling Details

### Colors
- Primary: #0066FF (electric blue)
- Background: #0c1117 (dark)
- Cards: rgba(30, 41, 59, 0.5)
- Text: #f1f5f9

### Fonts
- System sans-serif stack
- Font sizes: 12px (xs) to 32px (3xl)

### Spacing
- Based on 8pt grid
- Responsive (p-3, p-4, p-6, etc.)

## Troubleshooting

### Application not loading?
- Check server is running: `npm run dev`
- Verify port 3333 is accessible
- Clear browser cache

### Calculation not working?
- Check problem statement is 20-500 characters
- Verify network connection
- Check browser console for errors

### Export not working?
- Ensure pop-ups are enabled in browser
- Try clearing browser cache
- Use different browser if issue persists

### Styling looks wrong?
- Force refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Clear .next build directory: `rm -rf .next`
- Rebuild: `npm run build`

## Key Code Files

### Main Component (700+ lines)
- **Location**: `/app/project/app/page.tsx`
- **Includes**:
  - Form state management
  - API integration
  - Result display logic
  - Copy/export/clear handlers
  - Responsive layout

### API Route (150+ lines)
- **Location**: `/app/project/app/api/calculate-costs/route.ts`
- **Includes**:
  - Input validation
  - Lyzr agent API call
  - Mock data generation
  - Response formatting

### Styles
- **Location**: `/app/project/app/globals.css`
- **Includes**:
  - Dark theme CSS variables
  - Custom utility classes
  - Gradient definitions

## Customization Guide

### Change Colors
Edit `/app/project/app/globals.css`:
```css
:root {
  --primary: 220 90% 50%;  /* Change this for accent color */
  --background: 222 84% 5%;
}
```

### Add More Examples
Edit `/app/project/app/page.tsx`:
```typescript
const EXAMPLE_PROMPTS = [
  'Your new example here',
  // ... existing examples
]
```

### Modify Cost Calculations
Edit `/app/project/app/api/calculate-costs/route.ts`:
- Update mock cost generation logic
- Change pricing models
- Add new cost categories

### Change Default Values
Edit `/app/project/app/page.tsx`:
```typescript
const [usageTier, setUsageTier] = useState('Medium')  // Change default
const [modelPreference, setModelPreference] = useState('GPT-4.1')
const [includeRai, setIncludeRai] = useState(false)
```

## Performance Tips

1. **Caching**: Results are not cached, add if needed
2. **Rate Limiting**: Consider adding for production
3. **Error Logging**: Add Sentry or similar service
4. **Analytics**: Track user calculations
5. **Images**: Already optimized (using icons)

## Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
# Connect to Vercel
# Deploy automatically
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

### Other Platforms
- Deploy to AWS, GCP, Azure, etc.
- Ensure Node.js 18+ runtime
- Set environment variables (LYZR_API_KEY)

## Support Files

1. **CALCULATOR_README.md** - Full documentation with all details
2. **IMPLEMENTATION_SUMMARY.md** - Technical implementation details
3. **QUICK_START.md** - This file

## Next Steps

1. **Review**: Check `/app/project/app/page.tsx` for main logic
2. **Customize**: Update colors, examples, pricing as needed
3. **Test**: Run through all test scenarios above
4. **Deploy**: Build and deploy to production
5. **Monitor**: Track errors and performance

## Questions?

Refer to the comprehensive documentation:
- Full details: `/app/project/CALCULATOR_README.md`
- Technical specs: `/app/project/IMPLEMENTATION_SUMMARY.md`
- Code comments: In each file

The application is production-ready and fully functional!
