## EDUADVISOR AI - Quick Start Guide

### Where Everything Is Located

**Project Directory:** `/vercel/share/v0-project/`

**Running Application:** `http://localhost:8000/index.html`

---

## How to View the Code

### Method 1: View in v0 (Recommended)
1. In this v0 chat, look for the **Files** panel on the left sidebar
2. Click on any file to view its code
3. Start with these files to understand the features:
   - `notifications.js` - See how toast alerts work
   - `weightage.js` - See how subject weights are managed
   - `marksPredictor.js` - See the mark calculation logic
   - `assignments.js` - See homework tracking
   - `timeline.js` - See progress tracking
   - `attendance.js` - See attendance management

### Method 2: View in Terminal
```bash
# Navigate to project
cd /vercel/share/v0-project

# List all files
ls -la

# View a specific file
cat notifications.js
cat weightage.js
cat main.js

# View file structure
tree -I 'node_modules'

# Check git history
git log --oneline
git show HEAD

# View what changed
git diff HEAD~1
```

### Method 3: View on GitHub
- Repository: `mohitverma176/-EduAdvisor-AI`
- Branch: `site-feature-update`
- All code is committed and pushed there

### Method 4: View in Browser DevTools
1. Open `http://localhost:8000/index.html`
2. Press `F12` or `Ctrl+Shift+I` to open DevTools
3. Go to **Sources** tab to see and debug code
4. Go to **Console** tab and type:
   ```javascript
   state                           // See all data
   state.assignments              // View assignments
   state.subjectWeights           // View weightage
   localStorage                   // View all saved data
   ```

---

## Understanding Each Feature File

### notifications.js (152 lines)
**What it does:** Shows toast popup alerts to users

**Key code:**
```javascript
notifySuccess("Student created!")
notifyWarning("Attendance below 75%")
notifyError("Error saving data")
```

**Where to find key parts:**
- Lines 1-20: NotificationManager class
- Lines 25-30: notify() function
- Lines 115-130: Convenience functions (notifySuccess, etc.)

### weightage.js (141 lines)
**What it does:** Manages subject importance weights (20% each)

**Key code:**
```javascript
calculateWeightedAverage(student.marks)  // Calculate average using weights
setWeightage({math: 25, science: 25, ...})  // Change weights
getWeightage()  // Get current weights
```

**Where to find key parts:**
- Lines 4-11: Default weightage (20% each)
- Lines 39-55: Weighted average calculation
- Lines 57+: UI panel rendering

### assignments.js (235 lines)
**What it does:** Create and track homework assignments

**Key code:**
```javascript
createAssignment({title, description, subject, dueDate})
updateAssignmentStatus(assignmentId, "completed")
renderAssignmentPanel(isTeacher)
```

**Where to find key parts:**
- Lines 1-40: Data structure setup
- Lines 50-100: Create assignment function
- Lines 150+: UI rendering

### marksPredictor.js (199 lines)
**What it does:** Shows what marks student needs to pass/top

**Key code:**
```javascript
calculateMarksNeeded(student, 40)  // What to pass
calculateMarksNeeded(student, 80)  // What to top
calculateWhatIfScenario(student, {math: 85})  // Test scenario
```

**Where to find key parts:**
- Lines 1-47: Mark calculation logic
- Lines 49-63: What-if scenario calculator
- Lines 65+: UI panel rendering

### timeline.js (196 lines)
**What it does:** Track student progress over time with snapshots

**Key code:**
```javascript
recordMarksSnapshot(student)  // Save current state
renderTimelinePanel(student)  // Show timeline view
renderTimelineChart(student)  // Create chart
```

**Where to find key parts:**
- Lines 1-30: Snapshot data structure
- Lines 35-60: Record snapshot function
- Lines 70+: UI and chart rendering

### attendance.js (147 lines)
**What it does:** Record and track attendance

**Key code:**
```javascript
recordAttendance(student, date, "present")
getAttendanceStats(student)
renderAttendancePanel(student)
```

**Where to find key parts:**
- Lines 1-30: Attendance data structure
- Lines 40-70: Record attendance function
- Lines 80+: UI panel rendering

---

## Key Files to Understand the Integration

### main.js (Modified - see lines 6-11 and 132-136)
Shows how all features are imported and initialized

### state.js (Modified - see lines 10-25)
Shows the new data structures added

### index.html (Modified - see around line 119)
Shows the 5 new tabs and view containers

### style.css (Modified - see bottom, 497 new lines)
Shows all the styling for the new features

---

## How to Run the App

The app is already running! 

```bash
# Server is active at:
http://localhost:8000/index.html

# The Python HTTP server is running:
python3 -m http.server 8000

# To start it yourself (if needed):
cd /vercel/share/v0-project
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser.

---

## How the Features Work Together

### Complete User Flow:

**1. Teacher Starts:**
- Logs in or signs up
- Sets class and school info
- Goes to **Weightage** tab
- Customizes subject importance (e.g., Math 30%, Science 25%, etc.)

**2. Teacher Creates Assignment:**
- Goes to **Assignments** tab
- Clicks "Create Assignment"
- Fills form: title, description, subject, due date
- Saves (notification shows success)
- Assignment saved to localStorage

**3. Teacher Tracks Attendance:**
- Goes to **Attendance** tab
- Records student attendance for today
- System calculates percentage automatically

**4. Student Logs In:**
- Views their profile
- Goes to **Predictor** tab
- Sees marks needed to pass (40%) and top (80%)
- Sees what marks they need in each subject

**5. Student Checks Timeline:**
- Goes to **Timeline** tab
- Sees historical progress
- Views trend chart
- Can see improvement over time

**6. System Notifications:**
- When marks are low: "⚠️ Marks below 40% - Intervention needed"
- When marks are high: "✨ Excellent performance! Keep it up!"
- When assignment created: "✅ Assignment created"

---

## Data Storage (localStorage)

All data automatically saves to browser's localStorage:

```javascript
// View any of these in browser console:
localStorage.getItem('edu_subject_weights')
localStorage.getItem('edu_assignments')
localStorage.getItem('edu_marks_history')
localStorage.getItem('edu_attendance_history')
localStorage.getItem('edu_students')
```

---

## Quick Code Examples

### Example 1: Add a Notification
```javascript
import { notifySuccess } from './notifications.js';
notifySuccess("Your message here");
```

### Example 2: Get Subject Weights
```javascript
import { getWeightage } from './weightage.js';
const weights = getWeightage();
console.log(weights);  // {math: 20, science: 20, ...}
```

### Example 3: Calculate What Marks Needed
```javascript
import { calculateMarksNeeded } from './marksPredictor.js';
const result = calculateMarksNeeded(student, 40);
console.log(result.marksNeeded);  // Subject-wise marks needed
```

### Example 4: Create Assignment
```javascript
import { state } from './state.js';
import { initAssignments } from './assignments.js';

const newAssignment = {
    title: "Chapter 5 Review",
    description: "Read and summarize",
    subject: "Science",
    dueDate: "2025-07-20"
};

state.assignments.push(newAssignment);
localStorage.setItem('edu_assignments', JSON.stringify(state.assignments));
notifySuccess("Assignment created!");
```

---

## Debugging Tips

### In Browser Console (F12):
```javascript
// Check current state
console.log(state)

// Check if feature initialized
console.log(state.subjectWeights)
console.log(state.assignments)

// View all notifications
console.log(notificationManager.getAll())

// Check localStorage
console.log(JSON.parse(localStorage.getItem('edu_assignments')))

// Calculate average for student
import { calculateWeightedAverage } from './weightage.js';
console.log(calculateWeightedAverage(student.marks))
```

### Check if Server is Running:
```bash
# In terminal:
curl -s http://localhost:8000/index.html | head -10

# Or check process:
ps aux | grep "http.server"
```

### View All Changes:
```bash
cd /vercel/share/v0-project
git diff              # See all code changes
git status            # See file status
git log --oneline     # See commit history
```

---

## File Sizes Reference

| File | Lines | Size | Purpose |
|------|-------|------|---------|
| notifications.js | 152 | 4.3K | Toast alerts |
| weightage.js | 141 | 5.5K | Subject weights |
| assignments.js | 235 | 8.2K | Homework tracker |
| marksPredictor.js | 199 | 8.2K | Mark calculator |
| timeline.js | 196 | 6.7K | Progress tracker |
| attendance.js | 147 | 6.2K | Attendance |
| **Total New Code** | **1,070** | **39.1K** | **6 features** |

---

## Next Steps

1. **Explore the Code:** Start reading the files listed above
2. **Test the Features:** Go to http://localhost:8000 and try each tab
3. **Modify/Extend:** Use the code as a base to add more features
4. **Deploy:** Commit changes to GitHub and deploy to Vercel

---

## Still Have Questions?

- Check `FEATURES.md` for detailed feature documentation
- Check `CODE_STRUCTURE.md` for architecture overview
- Check `IMPLEMENTATION_SUMMARY.md` for technical details
- Read the code comments in each .js file

All code is well-commented and production-ready!
