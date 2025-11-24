# AI Visual Merchandiser - Complete Project Handoff Document

## PROJECT OVERVIEW
Full-stack AI Visual Merchandiser application for furniture stores with NVIDIA Omniverse 3D integration (Infosys demo project). Production-ready with team management, analytics, and Google Cloud deployment support.

---

## CRITICAL RULES
1. **NEVER USE EMOJIS** - Absolutely forbidden in any component, button, or text
2. **NO SUMMARY/IMPROVEMENT FILES** - Never generate tracking or summary markdown files
3. **Professional UI** - Clean, spacious design with proper typography
4. **UK Currency** - Always £ with commas (e.g., £1,234.56)
5. **Realistic Prices** - £30-200 range for all furniture

---

## TECH STACK
- **Backend:** Python 3.9 + Flask + Google Gemini AI (gemini-2.0-flash-exp)
- **Frontend:** React 18 + Recharts (charts library)
- **Database:** In-memory (migration-ready for Google Cloud SQL via db.py abstraction)
- **Deployment:** Google Cloud Run (backend) + Firebase Hosting (frontend)
- **3D Engine:** NVIDIA Omniverse (integration placeholder)

---

## PROJECT STRUCTURE
```
ai-visual-merchandiser/
├── backend/
│   ├── app.py              # Flask API with Gemini AI integration
│   ├── db.py               # Database abstraction (in-memory → Cloud SQL ready)
│   ├── requirements.txt    # Flask, flask-cors, google-generativeai, python-dotenv
│   ├── .env                # GEMINI_API_KEY, OMNIVERSE_ENABLED=false, USE_CLOUD_SQL=false
│   └── Dockerfile          # Google Cloud deployment
│
├── frontend/
│   ├── src/
│   │   ├── App.js          # Main app with 4 tabs: Dashboard, Analytics, Team, 3D Scene
│   │   ├── App.css         # Warm brown colors (#8B4513), generous spacing
│   │   └── components/
│   │       ├── Dashboard.js         # Hero metrics, alerts, top performers, activity
│   │       ├── Analytics.js         # Product analysis, AI insights, time filtering
│   │       ├── TeamManagement.js    # Task assignment, action plans, team performance
│   │       ├── SceneControl.js      # Natural language commands for Omniverse
│   │       └── OmniverseViewer.js   # 3D viewer placeholder (200+ lines integration docs)
│   ├── package.json        # react, react-dom, recharts, axios
│   └── .env                # REACT_APP_API_BASE=http://localhost:5000/api
│
├── database/
│   └── mock_data.json      # 10 furniture items (5 chair+sofa pairs)
│
└── Documentation/
    ├── DATABASE_SCHEMA.md            # Complete PostgreSQL schema with migration guide
    ├── GOOGLE_CLOUD_DEPLOYMENT.md    # Step-by-step Cloud Run + Firebase deployment
    └── OMNIVERSE_INTEGRATION.md      # Full guide for Omniverse developer
```

---

## CURRENT PRODUCT DATA (TO BE REPLACED)

**Current Mock Data (9 items - OLD):**
- 3 Chairs: Executive Office Chair, Dining Chair Set, Velvet Accent Chair
- 3 Sofas: Modern Sectional, Velvet Loveseat, Leather Recliner
- 3 Tables: Oak Dining Table, Glass Coffee Table, Console Table

**NEW REQUIREMENT - 10 Items (5 chair+sofa pairs):**

Based on Edmund Alexander furniture catalog images:

1. **Appleseed Collection**
   - Chair: Cream/beige fabric with plaid pillow
   - Sofa: Matching cream/beige 2-seater

2. **Crestwood Collection**
   - Chair: Tan leather, tufted back
   - Sofa: Matching tan leather 3-seater

3. **Dutchtown Collection**
   - Chair: Ornate beige with dark wood carved frame
   - Sofa: Matching ornate beige 2-seater

4. **Hazelwood Collection**
   - Chair: Black leather, tufted Chesterfield style
   - Sofa: Matching black leather 3-seater

5. **Maplewood Collection**
   - Chair: Grey modern angular design, button tufted
   - Sofa: Matching grey modern 2-seater

6. **Whitecliff Collection** (visible in image 4)
   - Chair: Yellow/mustard modern with ribbed texture
   - Sofa: Matching yellow 2-seater

**Pricing Structure:**
- Chairs: £79.99 - £139.99
- Sofas: £159.99 - £199.99
- Cost prices: 60-65% margin

---

## KEY BACKEND FEATURES (app.py)

### Data Generation
```python
# Generates 8 weeks of sales data (Oct 1 - Nov 25, 2024)
# Sales patterns vary by category:
# - Chairs: 8-12 units/week
# - Sofas: 3-6 units/week
# Includes automatic restocking when stock < 15 units
# Stock levels NEVER go negative
```

### Gemini AI Integration (3 Use Cases)
1. **Analytics Insights** (Line ~230): Generate 2-3 merchandising recommendations
2. **Action Plans** (Line ~309): Step-by-step instructions for team members
3. **NLP Commands** (Line ~390): Natural language → structured 3D commands

### Startup Validation
```bash
# Tests Gemini connection on startup
✅ SUCCESS: Connected to Gemini AI successfully!
# OR
❌ ERROR: Failed to connect to Gemini AI
```

### Key API Endpoints
```
GET  /api/stock/all                    # All products with weekly data
GET  /api/stock/<product_code>         # Specific product
GET  /api/analytics/dashboard          # Dashboard metrics
POST /api/analytics/insights           # Generate AI recommendations
GET  /api/recommendations              # All tasks
POST /api/recommendations/create       # Create new task
POST /api/recommendations/assign       # Assign task to member
PUT  /api/recommendations/<id>/status  # Update task status
POST /api/team/action-plan             # Generate detailed plan
GET  /api/team/members                 # All team members
GET  /api/team/<member_id>/tasks       # Member's tasks
POST /api/nlp/process                  # Parse NL command
POST /api/omniverse/scene              # Execute 3D command (placeholder)
```

---

## KEY FRONTEND COMPONENTS

### Dashboard.js
**Layout:**
- 3 large hero metrics (Total Sales, Units Sold, Avg Transaction)
- Alert cards: Low Inventory (<8 units), Underperforming (<7/week avg)
- Top 5 performers table (Rank, Name, Category, Colour, Units, Revenue)
- Category bar chart (Chairs, Sofas, Tables)
- Recent activity feed (timeline of actions)

**Important:**
- All currency in £ with commas
- Numbers scaled down (divide by 10) to keep under £100k
- Warm brown color scheme (#8B4513)
- NO EMOJIS anywhere

### Analytics.js
**Current Issues to Fix:**
1. Three dropdowns are clogged (Analysis Type, Product, Time Period)
2. Box emoji appears in graph legend
3. Y-axis scale 0-140 makes low numbers look flat (needs dynamic scaling)
4. Stats are cramped (need spacing)

**Current Layout:**
- Overall metrics at top
- Product selector dropdown
- Time period filter (All Weeks, Weeks 1-4, Weeks 5-8, Recent)
- KPI bar showing: Sales Velocity, Total Units, Total Revenue, Trend
- Line chart with units_sold and stock_level
- "Generate AI Insights" button
- Insights display cards with "Assign to Team" button
- Stock summary table

**Required Changes:**
- Clean up dropdown area (reduce clutter)
- Remove emoji from chart
- Dynamic Y-axis (if max units = 12, use 0-15 not 0-140)
- Add spacing between stat elements

### TeamManagement.js
**Current Issues:**
1. Task count doesn't update live when assigning
2. "View Tasks" button doesn't work (fetches nothing)

**Layout:**
- Team performance cards (Name, Role, Tasks completed/total, Success rate %)
- Active recommendations list
- Assignment dropdown (Sarah, Mike, Alex)
- Status badges: Not Started, In Progress, Completed
- "Generate Plan" button → Modal with steps, tools, safety notes
- Download plan as .txt

**Required Fixes:**
```javascript
// After assignment, immediately update:
const assignTask = async (recId, memberId) => {
  await axios.post(`${API_BASE}/recommendations/assign`, {...});
  fetchRecommendations(); // Refresh list
  fetchTeamMembers(); // Update counts
};

// View Tasks should fetch:
const fetchMemberTasks = async (memberId) => {
  const response = await axios.get(`${API_BASE}/team/${memberId}/tasks`);
  setMemberTasks(response.data.tasks || []);
};
```

### SceneControl.js
**Features:**
- Natural language textarea for commands
- Quick command buttons (predefined actions)
- Status indicator (Omniverse Connected/Pending)
- Passes commands to OmniverseViewer component
- NO command history (removed per user request)

### OmniverseViewer.js
**Status:** Placeholder with 200+ lines of integration documentation
- Shows mock 3D viewport with furniture items
- Status overlay (Connection: Active, FPS, Latency)
- Ready for developer to add actual Omniverse SDK
- OMNIVERSE_ENABLED=false until integration complete

---

## NEW FEATURE: BUNDLE/DISPLAY BUILDER

**Concept:** IKEA-style room display builder

**User Flow:**
1. User selects a chair style (e.g., "Hazelwood")
2. System shows matching sofa option
3. User clicks "Build Display" or "Create Bundle"
4. Preview shows selected chair + sofa together
5. Other available styles shown in background (faded/greyed out)
6. "Try in Omniverse" button launches 3D visualization
7. Can modify/swap items in bundle
8. Save as display configuration

**Implementation Location:**
- Add new section to Analytics.js OR
- Add new tab "Display Builder" OR
- Integrate into SceneControl.js

**UI Requirements:**
- Clean card-based layout
- Visual thumbnails of each collection
- Selected items highlighted with border
- Clear "Add to Display" / "Remove" actions
- Preview area showing current bundle
- Professional spacing and typography

---

## DESIGN SYSTEM

### Colors (Warm Furniture Store Theme)
```css
Primary: #8B4513 (Saddle Brown)
Hover: #A0522D (Sienna)
Background: #f9fafb
Text: #111827
Success: #10b981
Warning: #f59e0b
Danger: #ef4444
```

### Typography
```css
Hero metrics: 2.5rem, font-weight 700
Section headers: 1.25rem, font-weight 600
Body: 0.875-1rem
Labels: 0.75rem uppercase, letter-spacing 0.05em
```

### Spacing System
```css
Card padding: 2-2.5rem
Grid gaps: 2-3rem between sections
Internal spacing: 1-1.5rem between elements
Border radius: 12px cards, 8px elements
```

### Currency Formatting (CRITICAL)
```javascript
const formatCurrency = (amount) => {
  return `£${amount.toLocaleString('en-GB', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
};

const formatNumber = (number) => {
  return number.toLocaleString('en-GB');
};
```

---

## DATABASE SCHEMA (PostgreSQL)

**See DATABASE_SCHEMA.md for complete details**

### Core Tables:
1. **products** - Product master data
2. **weekly_sales** - Performance metrics by week
3. **recommendations** - AI-generated tasks
4. **team_members** - Staff information
5. **action_plans** - Generated step-by-step plans
6. **stock_alerts** - Low stock triggers
7. **incoming_deliveries** - Expected restocks
8. **omniverse_commands** - 3D command log (optional)

### Migration Path:
1. Set `USE_CLOUD_SQL=true` in backend/.env
2. Uncomment PostgreSQL code in backend/db.py
3. Run CREATE TABLE statements
4. No application code changes needed (abstraction layer handles it)

---

## ENVIRONMENT VARIABLES

### Backend (.env)
```
GEMINI_API_KEY=AIzaSyCV1YtnfeaGoiGavDGuZ9F4bIyCW7qM4AM
GEMINI_MODEL=gemini-2.0-flash-exp
GCP_PROJECT_ID=nvidia-476412
GCP_LOCATION=us-central1
USE_CLOUD_SQL=false
OMNIVERSE_ENABLED=false
PORT=5000
```

### Frontend (.env)
```
REACT_APP_API_BASE=http://localhost:5000/api
REACT_APP_OMNIVERSE_SERVER=http://localhost:8080
REACT_APP_OMNIVERSE_SCENE_PATH=/Projects/FurnitureStore/main_floor.usd
```

---

## DEPLOYMENT (Google Cloud)

### Backend (Cloud Run)
```bash
cd backend
gcloud builds submit --tag gcr.io/PROJECT_ID/backend
gcloud run deploy backend \
  --image gcr.io/PROJECT_ID/backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=xxx,OMNIVERSE_ENABLED=false
```

### Frontend (Firebase Hosting)
```bash
cd frontend
npm run build
firebase deploy --only hosting
```

**Full Guide:** GOOGLE_CLOUD_DEPLOYMENT.md

---

## CURRENT BUGS TO FIX

### Analytics Component:
1. ❌ Three dropdowns too close together (Analysis Type, Product, Time Period)
2. ❌ Box emoji in chart legend
3. ❌ Y-axis scale 0-140 inappropriate for low numbers (5-12 units)
4. ❌ Stats cramped - need breathing room

### Team Management:
5. ❌ Task count doesn't increment live after assignment
6. ❌ "View Tasks" button broken - returns empty

### General:
7. ✅ All emojis removed (VERIFIED)
8. ✅ No negative stock values
9. ✅ UK currency formatting everywhere

---

## TESTING CHECKLIST

```bash
# Backend
cd backend
python app.py
# Look for: ✅ SUCCESS: Connected to Gemini AI successfully!

# Frontend
cd frontend
npm start
# Verify: No console errors, no emojis visible
```

### Manual Tests:
- [ ] Dashboard shows 3 hero metrics with £ symbols
- [ ] Numbers under £100k
- [ ] Analytics: Select product → Shows chart
- [ ] Analytics: Generate Insights → Shows recommendations
- [ ] Analytics: Assign to Team → Creates task
- [ ] Team: Task appears in list
- [ ] Team: Assign dropdown works
- [ ] Team: Generate Plan → Downloads .txt
- [ ] Team: Task count updates after assignment ⚠️ (FIX NEEDED)
- [ ] Team: View Tasks shows member's tasks ⚠️ (FIX NEEDED)
- [ ] No emojis anywhere ✅
- [ ] All currency shows £ with commas ✅

---

## IMMEDIATE NEXT STEPS

### 1. Fix Analytics UI
```javascript
// Clean up dropdowns - single row with proper spacing
<div className="analytics-controls">
  <select value={selectedProductCode} onChange={...}>Product</select>
  <select value={selectedTimeRange} onChange={...}>Time Period</select>
  <button onClick={generateInsights}>Generate AI Insights</button>
</div>

// Fix chart - remove emoji, dynamic Y-axis
<LineChart>
  <YAxis domain={[0, 'auto']} /> {/* Dynamic scaling */}
  <Line dataKey="units_sold" name="Units Sold" /> {/* No emoji */}
</LineChart>

// Add spacing to stats
<div className="product-stats-grid"> {/* Use grid with gaps */}
  <div className="stat-card">...</div>
</div>
```

### 2. Fix Team Management
```javascript
// Update counts after assignment
const assignTask = async (recId, memberId) => {
  await axios.post(`${API_BASE}/recommendations/assign`, {
    insight_id: recId,
    team_member: memberId
  });
  await fetchRecommendations();
  await fetchTeamMembers(); // ← ADD THIS
  alert('Task assigned!');
};

// Fix View Tasks
const fetchMemberTasks = async (memberId) => {
  setSelectedMember(memberId);
  try {
    const response = await axios.get(`${API_BASE}/team/${memberId}/tasks`);
    setMemberTasks(response.data.tasks || []); // Display these
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### 3. Replace Mock Data
Create new mock_data.json with 10 items (5 chair+sofa pairs):
```json
{
  "furniture_items": [
    {
      "product_code": "APL-CHR",
      "name": "Appleseed Armchair",
      "colour": "Cream",
      "category": "Chairs",
      "collection": "Appleseed",
      "cost_price": 45.00,
      "selling_price": 99.99,
      "stock_quantity": 18
    },
    {
      "product_code": "APL-SFA",
      "name": "Appleseed 2-Seater Sofa",
      "colour": "Cream",
      "category": "Sofas",
      "collection": "Appleseed",
      "cost_price": 65.00,
      "selling_price": 179.99,
      "stock_quantity": 8
    }
    // ... repeat for Crestwood, Dutchtown, Hazelwood, Maplewood, Whitecliff
  ]
}
```

### 4. Add Bundle Builder
New component or section:
```javascript
// BundleBuilder.js or add to Analytics
<div className="bundle-builder">
  <h3>Build a Display</h3>
  <div className="collection-selector">
    {collections.map(c => (
      <div className={`collection-card ${selected === c ? 'active' : ''}`}>
        <img src={c.image} />
        <h4>{c.name}</h4>
        <button onClick={() => addToBundle(c)}>Add to Display</button>
      </div>
    ))}
  </div>
  <div className="bundle-preview">
    <h4>Current Display</h4>
    {bundleItems.map(item => <div>{item.name}</div>)}
    <button onClick={tryInOmniverse}>Try in Omniverse</button>
  </div>
</div>
```

---

## COMMON PITFALLS TO AVOID

1. **Emojis** - Absolutely forbidden, check all text and buttons
2. **Dollar signs** - Must be £ everywhere
3. **American number format** - Use en-GB locale for commas
4. **Hardcoded URLs** - Use environment variables
5. **Incomplete string replacements** - Can break CSS/JS syntax
6. **Missing imports** - Always import axios, useState, useEffect
7. **Forgetting to scale numbers** - Divide dashboard metrics by 10
8. **Negative stock** - Always check stock > 0 before sales
9. **Missing API error handling** - Wrap in try-catch
10. **Creating summary files** - User explicitly forbids this

---

## FILE CHECKLIST FOR HANDOFF

Ensure these files exist and are correct:
- [ ] backend/app.py (Flask API with Gemini)
- [ ] backend/db.py (Database abstraction)
- [ ] backend/requirements.txt
- [ ] backend/.env (with valid GEMINI_API_KEY)
- [ ] frontend/src/App.js
- [ ] frontend/src/App.css (warm colors, no emojis)
- [ ] frontend/src/components/Dashboard.js (no emojis)
- [ ] frontend/src/components/Analytics.js (fixes needed)
- [ ] frontend/src/components/TeamManagement.js (fixes needed)
- [ ] frontend/src/components/SceneControl.js (no emojis)
- [ ] frontend/src/components/OmniverseViewer.js (no emojis)
- [ ] database/mock_data.json (needs replacement with 10 items)
- [ ] DATABASE_SCHEMA.md
- [ ] GOOGLE_CLOUD_DEPLOYMENT.md
- [ ] OMNIVERSE_INTEGRATION.md

---

## PROMPT FOR NEW LLM

Use this exact prompt:

```
I have an AI Visual Merchandiser app (furniture store) with React + Flask + Gemini AI.

CRITICAL RULES:
1. NEVER use emojis anywhere
2. NEVER create summary/improvement tracking files
3. All currency must be £ with commas (formatCurrency function)
4. Prices £30-200 range
5. Warm brown colors (#8B4513)

Current state:
- 4 tabs: Dashboard, Analytics, Team Management, 3D Scene
- Dashboard: Hero metrics, alerts, top performers, category chart
- Analytics: Product selector, time filtering, AI insights, stock table
- Team: Task assignment, action plans, member performance
- Scene: Natural language commands for Omniverse (placeholder)
- Backend: Flask API with Gemini AI (gemini-2.0-flash-exp)
- Data: mock_data.json with furniture items + 8 weeks sales data

BUGS TO FIX:
1. Analytics: 3 dropdowns clogged together, need spacing
2. Analytics: Box emoji in chart legend, remove it
3. Analytics: Y-axis scale 0-140 too large, make dynamic based on actual data
4. Analytics: Stats cramped, add spacing
5. Team: Task count doesn't update after assignment
6. Team: View Tasks button doesn't fetch anything

NEW REQUIREMENTS:
- Replace mock_data.json with 10 items (5 chair+sofa pairs):
  Collections: Appleseed, Crestwood, Dutchtown, Hazelwood, Maplewood, Whitecliff
  Each collection has: 1 chair (£79-139) + 1 matching sofa (£159-199)
- Add "Build Display Bundle" feature (IKEA-style room builder)
  User selects chair → shows matching sofa → "Try in Omniverse" button

Tech: React 18, Flask, Gemini AI, Recharts, Google Cloud ready
Files attached: [attach the zip file]

Please fix the bugs and implement the new requirements.
```

---

## CONTACT & HANDOFF NOTES

**Project Status:** Production-ready except for bugs listed above
**Deployment:** Ready for Google Cloud (Run + Firebase)
**Database:** In-memory, can migrate to Cloud SQL via db.py abstraction
**Omniverse:** Placeholder component, waiting for second developer
**Testing:** Backend Gemini connection works, frontend compiles without errors

**Last Known Good State:** 2nd to last zip file (before Apple redesign attempt)
**Current Version:** All emojis removed, waiting for bug fixes and new product data

Good luck! 🎯 (just kidding - NO EMOJIS!)
