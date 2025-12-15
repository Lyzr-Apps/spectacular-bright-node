# Lyzr Credit Cost Calculator

A professional, production-ready Next.js application for calculating optimal agent architecture and estimated Lyzr platform credits.

## Features

### Core Functionality
- **Problem Statement Analysis**: Input your use case (20-500 characters) with real-time character count
- **Quick Examples**: Pre-populated example scenarios for common use cases
- **Configuration Panel**:
  - Usage tier selection (Low: 100/mo, Medium: 1,000/mo, High: 10,000/mo)
  - Model preference selector (GPT-4.1, GPT-5, GPT-5 Mini)
  - Responsible AI (RAI) toggle
- **Cost Calculation**: AI-powered architecture recommendation via Cost Calculator Manager agent
- **Comprehensive Results Display**:
  - Architecture summary with agent/KB/tool counts
  - Architecture flow diagram visualization
  - Detailed cost breakdown with striped rows
  - Model usage estimation (input/output tokens)
  - Expandable assumptions disclosure
  - Export to text and copy to clipboard functionality

### Design Features
- **Dark Professional Theme**: Slate-based dark palette with electric blue (#0066FF) accents
- **Responsive Layout**:
  - Desktop: 3-column grid (1 input column + 2 results columns)
  - Mobile: Stacked single column layout
- **Visual Polish**:
  - Smooth transitions and hover effects
  - Gradient backgrounds and subtle shadows
  - Icons from react-icons (FiIcons and MdIcons)
  - Loading skeletons during calculation
- **No Toast Notifications**: Clean error alerts instead of toast notifications
- **No Authentication**: Fully public access

## Project Structure

```
/app/project/
├── app/
│   ├── api/
│   │   └── calculate-costs/route.ts      # Cost calculation API endpoint
│   ├── layout.tsx                         # Root layout with dark theme
│   ├── page.tsx                          # Main calculator component (500+ lines)
│   ├── globals.css                       # Dark theme CSS variables and utilities
│   ├── error.tsx                         # Error boundary
│   ├── not-found.tsx                     # 404 page
│   └── ...
├── src/
│   ├── components/ui/                    # shadcn/ui components (51 available)
│   └── ...
├── package.json
└── next.config.js
```

## File Locations

Key files created/modified:
- **Main Component**: `/app/project/app/page.tsx` (700+ lines)
- **API Endpoint**: `/app/project/app/api/calculate-costs/route.ts`
- **Styles**: `/app/project/app/globals.css`
- **Layout**: `/app/project/app/layout.tsx`

## Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: shadcn/ui (51 components available)
- **Icons**: react-icons (FiIcons and MdIcons)
- **State Management**: React Hooks (useState, useRef, useEffect)
- **HTTP Client**: Fetch API

## API Integration

### Cost Calculation Endpoint

**Request**: `POST /api/calculate-costs`

```json
{
  "problemStatement": "HR onboarding assistant with document KB and Slack notifications",
  "usageTier": "Medium",
  "modelPreference": "GPT-4.1",
  "includeRai": false
}
```

**Response**:
```json
{
  "architecture": {
    "agent_count": 2,
    "kb_count": 1,
    "tool_count": 2,
    "description": "Multi-agent system with integrated tools"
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
  },
  "summary": {
    "problem": "HR onboarding assistant...",
    "agents_needed": 2,
    "estimated_monthly_cost": 19.45,
    "model_selected": "GPT-4.1"
  }
}
```

### Integration with Lyzr Agent

The endpoint calls the **Cost Calculator Manager** agent:
- **Agent ID**: `69406e014659bbff857123b6`
- **API**: `https://api.lyzr.ai/v1/workflow/execute`
- **Auth**: Uses `LYZR_API_KEY` environment variable

For development, the endpoint includes a mock response generator that provides realistic data based on:
- Problem statement analysis (keywords: "kb", "slack", etc.)
- Usage tier selection
- Model pricing differences
- RAI cost calculations

## UI Components Used

### shadcn/ui Components
- `Card` - Container for sections
- `Button` - Primary CTA and action buttons
- `Textarea` - Problem statement input with auto-resize
- `Label` - Form labels with accessibility
- `RadioGroup` & `RadioGroupItem` - Usage tier selection
- `Select` - Model preference and example dropdown
- `Checkbox` - RAI toggle
- `Badge` - Status indicators
- `Skeleton` - Loading states
- `Alert` - Error messaging
- `Dialog` - Modal support (imported but not used in current version)

### React Icons Used
- `FiZap` - Lightning bolt (header, CTA)
- `FiAward` - Trophy icon (sections)
- `FiFilter` - Configuration icon
- `FiCopy` - Copy action
- `FiDownload` - Export action
- `FiRefreshCw` - Reset/clear action
- `FiCheckCircle` - Success feedback
- `FiAlertCircle` - Error/warning alerts
- `FiChevronUp/Down` - Expandable sections
- `MdConstruction` - Construction/building icon
- No emojis - All icons from react-icons

## Styling Details

### Color Palette
- **Background**: `#0c1117` (dark slate-900)
- **Accent**: `#0066FF` (electric blue)
- **Accent Hover**: `#0052CC` (darker blue)
- **Text**: `#f1f5f9` (slate-100)
- **Secondary Text**: `#94a3b8` (slate-400)
- **Cards**: `rgba(30, 41, 59, 0.5)` with backdrop blur

### Spacing
- Uses Tailwind's 8pt spacing grid (p-3, p-4, gap-3, gap-4, etc.)
- Responsive padding adjustments for mobile

### Effects
- Smooth transitions on hover
- Subtle gradients for visual depth
- Backdrop blur on semi-transparent elements
- Smooth shadows for elevation
- Striped row backgrounds in cost breakdown

## Component Features

### Problem Input Card
- Auto-resizing textarea (120px min, 300px max)
- Real-time character counter with validation feedback
- 20-500 character requirement with visual indicator
- Quick example selector dropdown with 5 pre-populated options

### Configuration Panel
- Radio button group for usage tiers with descriptions
- Model selector dropdown with 3 options
- RAI checkbox with pricing indicator ($5/month)
- Hover effects on all interactive elements

### Calculate Button
- Disabled state when input < 20 characters
- Loading state with animated spinner
- Full-width primary button with shadow
- Keyboard accessible

### Architecture Summary
- Grid display of agent/KB/tool counts in blue accents
- Architecture flow diagram with emoji and connector lines
- Color-coded metrics

### Cost Breakdown Table
- Striped rows (alternating backgrounds)
- Hover effects for interactivity
- Quantity × Unit Cost = Total format
- Separate row for total monthly cost with highlighted background
- RAI row conditionally shown when enabled

### Model Usage Estimate
- Grid showing model name, input tokens, output tokens
- Token costs displayed prominently
- Clear visual hierarchy

### Assumptions Disclosure
- Collapsible section with expandable content
- Lists key assumptions used in calculation
- Dynamic content based on selected options
- Chevron icon indicates expand/collapse state

### Action Buttons
- Three-button group (Copy, Export, Clear)
- Copy button shows "Copied" feedback for 2 seconds
- Export generates text file with timestamp
- Clear resets entire form and results

## Error Handling

- **Validation**: Client-side validation with user-friendly error messages
- **API Errors**: Graceful fallback to mock response for development
- **Error Display**: Clean alert component (no toast notifications)
- **Error Boundary**: Custom error page with reset functionality

## Performance Optimizations

- Client-side form validation
- Debounced textarea resize on input change
- Lazy icon imports from react-icons
- Optimized CSS with Tailwind utilities
- Efficient state management with minimal re-renders

## Accessibility Features

- Semantic HTML structure
- ARIA labels on form elements
- Keyboard navigation support
- High contrast text colors
- Focus states on interactive elements
- Proper heading hierarchy

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design from 320px+ width

## Development Notes

### Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Server runs on `http://0.0.0.0:3333`

### Environment Variables

Create `.env.local` if using live Lyzr API:
```
LYZR_API_KEY=your_api_key_here
```

### Extending the Application

To add new features:

1. **New Configuration Options**: Update the input form in `page.tsx`
2. **New Cost Categories**: Extend the cost breakdown table in results
3. **API Integration**: Modify `/api/calculate-costs/route.ts`
4. **Styling**: Update CSS in `globals.css` or add Tailwind classes

## Production Considerations

1. **API Key Security**: Use proper environment variable management
2. **Rate Limiting**: Consider adding request throttling
3. **Caching**: Implement result caching for repeated calculations
4. **Analytics**: Add usage tracking if needed
5. **Error Logging**: Connect to error tracking service (Sentry, etc.)
6. **Performance**: Monitor Core Web Vitals
7. **Testing**: Add unit and integration tests

## Known Limitations

- Export generates `.txt` file (not PDF due to PRD specification)
- Mock data is used if Lyzr API key is not configured
- 500 character limit on problem statement (as per PRD)
- No authentication or user accounts

## Example Scenarios

The calculator comes with 5 pre-populated examples:
1. "Customer support bot with KB"
2. "HR onboarding assistant with document KB and Slack notifications"
3. "Lead qualification agent with CRM integration"
4. "Document processing workflow with email notifications"
5. "Multi-language customer service agent"

Each example generates contextually appropriate architecture recommendations and cost estimates.

## Support

For issues or feature requests, please refer to the main project documentation.
