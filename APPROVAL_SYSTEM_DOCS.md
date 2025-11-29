# Per-Project Approval System - Complete Fix

## Overview
The admin approval system now works **independently for each project**. Each project has its own status, feedback, and action buttons.

## How It Works

### 1. Project Status (Per-Project)
Each project maintains its own independent status:
- `draft` - Created but not submitted
- `submitted` - Student submitted, pending admin review
- `under-review` - Admin is reviewing
- `approved` - Admin approved
- `revision-needed` - Admin requested changes

**IMPORTANT:** Status is stored per-project, NOT globally.

### 2. Admin Actions (Per-Project)

#### Location: Admin Dashboard → Review Button
Each project card has a **Review** button that opens the per-project review page:
```
/review/:projectId
```

#### Review Page Actions
The ReviewProject component (`/client/pages/ReviewProject.tsx`) provides **3 independent action buttons**:

1. **✅ Approve Button**
   - Updates this specific project to "approved" status
   - Optional feedback
   - Sends: `PATCH /api/projects/:projectId/status` with `status: "approved"`

2. **📝 Request Changes Button** 
   - Updates this specific project to "revision-needed" status
   - Requires feedback (validation enforced)
   - Sends: `PATCH /api/projects/:projectId/status` with `status: "revision-needed"`

3. **⚠️ Review Button**
   - Updates this specific project to "under-review" status
   - Can include optional feedback
   - Sends: `PATCH /api/projects/:projectId/status` with `status: "under-review"`

### 3. API Endpoint (Per-Project)

#### Correct Endpoint:
```
PATCH /api/projects/:projectId/status
```

Example request:
```json
{
  "status": "approved",
  "feedback": "Great work! Well done.",
  "rating": 4,
  "adminId": "admin-user-id",
  "adminName": "Admin User"
}
```

**NOT a global update** like:
```
PATCH /projects/status  ❌ WRONG
```

### 4. Data Persistence (Per-Project)

#### LocalStorage Structure:
```javascript
// projects array in localStorage
[
  {
    "id": "proj-001",
    "studentId": "student-123",
    "title": "AI Chat Application",
    "status": "approved",  // ← Per-project status
    "feedback": [
      {
        "id": "fb-001",
        "adminId": "admin-001",
        "adminName": "Admin User",
        "content": "Great work!",
        "rating": 4,
        "createdAt": "2024-02-10T10:30:00Z",
        "status": "reviewed"
      }
    ],
    "updatedAt": "2024-02-10T10:30:00Z"
  },
  {
    "id": "proj-002",
    "studentId": "student-123",
    "title": "Mobile Weather App",
    "status": "revision-needed",  // ← Different status, same student
    "feedback": [
      {
        "id": "fb-002",
        "adminId": "admin-001",
        "adminName": "Admin User",
        "content": "Please update the UI",
        "rating": 3,
        "createdAt": "2024-02-10T11:00:00Z",
        "status": "reviewed"
      }
    ],
    "updatedAt": "2024-02-10T11:00:00Z"
  }
]
```

**Key Point:** Each project has its own `status` and `feedback` arrays. They never interfere.

### 5. UI Components (Per-Project)

#### Admin Dashboard
- Lists all projects with their **individual status**
- Each project has its own Review button
- Clicking Review opens `/review/:projectId`

```typescript
// AdminDashboard.tsx - Each project card shows its own status
<span className={`inline-flex items-center gap-1 px-3 py-1 
  rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
  {getStatusIcon(submission.status)}
  {submission.status.replace(/-/g, " ").toUpperCase()}
</span>

// Each project has its own button
<Button onClick={() => navigate(`/review/${submission.id}`)}>
  <Eye className="w-4 h-4 mr-1" />
  Review
</Button>
```

#### Review Project Page
- Shows single project details
- Displays all feedback for this project only
- Three action buttons:
  - Approve (green)
  - Request Changes (yellow)
  - Review (red)

```typescript
// ReviewProject.tsx - Per-project buttons
<Button 
  onClick={() => updateProjectStatus("approved")}
  disabled={actionInProgress}
>
  <Check className="w-4 h-4 mr-2" />
  Approve
</Button>

<Button 
  onClick={() => updateProjectStatus("revision-needed")}
  disabled={actionInProgress || !feedbackText.trim()}
>
  <Edit3 className="w-4 h-4 mr-2" />
  Changes
</Button>

<Button 
  onClick={() => updateProjectStatus("under-review")}
  disabled={actionInProgress}
>
  <AlertCircle className="w-4 h-4 mr-2" />
  Review
</Button>
```

#### Student Dashboard
- Shows all projects for this student
- Each project displays its **own status**
- Status updates automatically refresh every 2 seconds
- Feedback notifications appear per project

```typescript
// StudentDashboard.tsx - Per-project status display
<span className={`inline-flex items-center gap-1 px-3 py-1 
  rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
  {getStatusIcon(project.status)}
  {project.status.replace(/-/g, " ").toUpperCase()}
</span>

// Per-project feedback display
{project.feedback.length > 0 && (
  <div className="mb-4 p-3 bg-primary/5 rounded border border-primary/20">
    <p className="text-sm text-foreground/70">
      <strong>{project.feedback.length}</strong> feedback
      {project.feedback.length !== 1 ? "s" : ""} from instructor
    </p>
  </div>
)}
```

#### Project Detail Page
- Shows single project details
- All feedback for this project only
- Status specific to this project
- Updates automatically every 2 seconds

### 6. Real-Time Updates

The system auto-refreshes every 2 seconds:

```typescript
useEffect(() => {
  loadProjectData();
  // Reload every 2 seconds to reflect admin changes
  const interval = setInterval(loadProjectData, 2000);
  return () => clearInterval(interval);
}, []);
```

This ensures:
- ✅ When admin approves Project A, only Project A changes
- ✅ Project B remains unaffected
- ✅ Student sees updated status in 2 seconds
- ✅ Multiple projects can have different statuses simultaneously

## Files Modified

### Backend
- `/server/routes/projects.ts` - New API routes for per-project status updates
- `/server/index.ts` - Registered new project routes

### Frontend
- `/client/pages/ReviewProject.tsx` - Individual action buttons (Approve, Request Changes, Review)
- `/client/pages/AdminDashboard.tsx` - Per-project status display
- `/client/pages/StudentDashboard.tsx` - Per-project status and feedback display
- `/client/pages/ProjectDetail.tsx` - Per-project detail page
- `/shared/api.ts` - Updated type documentation for per-project status

## Testing the Fix

### Test Case 1: Approve One Project
1. Login as Admin
2. Go to Admin Dashboard
3. Click Review on "Project A"
4. Add feedback (optional)
5. Click "Approve"
6. ✅ Project A status → "approved"
7. ✅ Project B status remains unchanged

### Test Case 2: Request Changes
1. Login as Admin
2. Go to Admin Dashboard
3. Click Review on "Project B"
4. Add feedback (required)
5. Click "Request Changes"
6. ✅ Project B status → "revision-needed"
7. ✅ Student sees "REVISION NEEDED" for Project B only

### Test Case 3: Verify Student View
1. Login as Student
2. Go to Student Dashboard
3. ✅ Each project shows its own status
4. ✅ Project A shows "APPROVED"
5. ✅ Project B shows "REVISION NEEDED"
6. ✅ Each project has its own feedback section

### Test Case 4: Multiple Students
1. Student 1 projects stay independent
2. Student 2 projects stay independent
3. Approving Student 1's Project doesn't affect Student 2's projects

## Technical Implementation Details

### Status Update Flow

```
User clicks "Approve" button on Project X
        ↓
ReviewProject.tsx calls updateProjectStatus("approved")
        ↓
Sends: PATCH /api/projects/:projectId/status
        with projectId = "Project X ID"
        ↓
Server validates and processes (projects.ts)
        ↓
LocalStorage updates ONLY Project X
        ↓
Toast notification shows success
        ↓
Admin Dashboard reloads (every 2 seconds anyway)
        ↓
Project X shows "APPROVED" status
        ↓
Project Y still shows previous status ✅
```

### Per-Project Feedback Storage

```javascript
// Project X feedback array
project.feedback = [
  { id: "fb-001", adminName: "Admin", content: "Approved", ... },
  { id: "fb-002", adminName: "Admin", content: "Great work!", rating: 5, ... }
]

// Project Y feedback array (completely separate)
project.feedback = [
  { id: "fb-101", adminName: "Admin", content: "Needs revision", rating: 2, ... }
]
```

**Each project's feedback is completely isolated.**

## API Response Example

```json
{
  "success": true,
  "message": "Project proj-001 status updated to approved",
  "projectId": "proj-001",
  "status": "approved",
  "feedback": "Excellent work on the AI implementation!",
  "rating": 5,
  "timestamp": "2024-02-10T10:30:00Z"
}
```

## Summary of Fixes

✅ **Per-Project Status** - Each project has independent status  
✅ **Per-Project API** - PATCH /api/projects/:projectId/status  
✅ **Per-Project Buttons** - Approve, Request Changes, Review (3 separate buttons)  
✅ **Per-Project Feedback** - Feedback stored separately per project  
✅ **Per-Project Display** - Admin and Student dashboards show correct per-project status  
✅ **Real-Time Updates** - Auto-refresh every 2 seconds  
✅ **No Global Updates** - One project never affects another  

## Root Cause Analysis

The original issue was that approval actions might have been:
1. Using global state updates instead of per-project state
2. Not passing project IDs in API calls
3. Updating all projects when one action occurred

**This fix ensures:**
- Every action includes the specific projectId
- Status updates only affect that project
- Feedback is stored per-project
- UI displays per-project status correctly
