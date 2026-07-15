import { state } from './state.js';
import { notifySuccess, notifyInfo, notifyWarning } from './notifications.js';

export function initAssignments() {
    if (!state.assignments) {
        state.assignments = [];
    }
}

export function createAssignment(title, description, dueDate, subject, studentIds = []) {
    initAssignments();

    const assignment = {
        id: Date.now(),
        title,
        description,
        dueDate,
        subject,
        createdAt: new Date(),
        studentIds: studentIds.length > 0 ? studentIds : state.students.map((_, i) => i),
        submissions: {}
    };

    state.assignments.push(assignment);
    saveAssignments();
    notifySuccess(`Assignment "${title}" created successfully`);
    return assignment;
}

export function deleteAssignment(assignmentId) {
    initAssignments();
    state.assignments = state.assignments.filter(a => a.id !== assignmentId);
    saveAssignments();
    notifySuccess('Assignment deleted');
}

export function submitAssignment(assignmentId, studentId) {
    initAssignments();
    const assignment = state.assignments.find(a => a.id === assignmentId);
    if (!assignment) return false;

    const student = state.students[studentId];
    if (!assignment.submissions) assignment.submissions = {};

    assignment.submissions[studentId] = {
        submittedAt: new Date(),
        status: 'submitted'
    };

    saveAssignments();
    notifySuccess(`${student.name} submitted the assignment`);
    return true;
}

export function markAssignmentComplete(assignmentId, studentId) {
    initAssignments();
    const assignment = state.assignments.find(a => a.id === assignmentId);
    if (!assignment) return false;

    if (!assignment.submissions) assignment.submissions = {};
    assignment.submissions[studentId] = {
        submittedAt: new Date(),
        status: 'completed'
    };

    saveAssignments();
    notifySuccess('Assignment marked as complete');
    return true;
}

export function getStudentAssignments(studentId) {
    initAssignments();
    return state.assignments.filter(a => a.studentIds.includes(studentId));
}

export function getAssignmentStats(assignmentId) {
    initAssignments();
    const assignment = state.assignments.find(a => a.id === assignmentId);
    if (!assignment) return null;

    const total = assignment.studentIds.length;
    const submitted = Object.keys(assignment.submissions).length;
    const pending = total - submitted;
    const completionRate = total > 0 ? (submitted / total * 100).toFixed(1) : 0;

    return {
        total,
        submitted,
        pending,
        completionRate,
        daysUntilDue: Math.ceil((new Date(assignment.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
    };
}

export function saveAssignments() {
    localStorage.setItem('edu_assignments', JSON.stringify(state.assignments));
}

export function loadAssignments() {
    const saved = localStorage.getItem('edu_assignments');
    if (saved) {
        state.assignments = JSON.parse(saved);
    } else {
        initAssignments();
    }
}

export function renderAssignmentPanel(isTeacher = false) {
    const panel = document.createElement('div');
    panel.id = 'assignment-panel';
    panel.className = 'panel assignment-panel';

    initAssignments();

    if (isTeacher) {
        panel.innerHTML = `
            <div class="panel-header">
                <span class="panel-icon">📝</span>
                <h3 class="panel-title">Assignment Manager</h3>
            </div>
            <div class="assignment-form-container">
                <h4>Create New Assignment</h4>
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" id="assignment-title" placeholder="e.g. Math Chapter 5 Problems">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="assignment-desc" placeholder="Assignment details..." style="min-height: 80px;"></textarea>
                </div>
                <div class="form-group">
                    <label>Subject</label>
                    <select id="assignment-subject">
                        <option value="math">Mathematics</option>
                        <option value="science">Science</option>
                        <option value="english">English</option>
                        <option value="history">History</option>
                        <option value="cs">Computer Science</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Due Date</label>
                    <input type="date" id="assignment-due-date">
                </div>
                <button id="create-assignment-btn" class="add-btn">Create Assignment</button>
            </div>
            <div class="assignments-list">
                <h4 style="margin-top: 30px;">Active Assignments</h4>
                <div id="teacher-assignments-list" style="margin-top: 15px;"></div>
            </div>
        `;

        // Create assignment handler
        document.getElementById('create-assignment-btn', panel)?.addEventListener('click', () => {
            const title = document.getElementById('assignment-title')?.value;
            const desc = document.getElementById('assignment-desc')?.value;
            const dueDate = document.getElementById('assignment-due-date')?.value;
            const subject = document.getElementById('assignment-subject')?.value;

            if (!title || !dueDate) {
                notifyWarning('Please fill in title and due date');
                return;
            }

            createAssignment(title, desc, dueDate, subject);
            document.getElementById('assignment-title').value = '';
            document.getElementById('assignment-desc').value = '';
            document.getElementById('assignment-due-date').value = '';
            renderAssignmentsList();
        });

    } else {
        // Student view
        panel.innerHTML = `
            <div class="panel-header">
                <span class="panel-icon">📚</span>
                <h3 class="panel-title">My Assignments</h3>
            </div>
            <div id="student-assignments-list" style="padding: 15px;"></div>
        `;
    }

    renderAssignmentsList();
    return panel;
}

export function renderAssignmentsList() {
    const container = document.getElementById('teacher-assignments-list') || 
                     document.getElementById('student-assignments-list');
    if (!container) return;

    container.innerHTML = '';
    initAssignments();

    if (state.assignments.length === 0) {
        container.innerHTML = '<p style="color: #999;">No assignments yet</p>';
        return;
    }

    state.assignments.forEach(assignment => {
        const stats = getAssignmentStats(assignment.id);
        const card = document.createElement('div');
        card.className = 'assignment-card';
        card.innerHTML = `
            <div class="assignment-card-header">
                <h4>${assignment.title}</h4>
                <span class="assignment-subject-tag">${assignment.subject.toUpperCase()}</span>
            </div>
            <p class="assignment-desc">${assignment.description}</p>
            <div class="assignment-meta">
                <span>Due: ${new Date(assignment.dueDate).toLocaleDateString()}</span>
                <span>${stats.daysUntilDue > 0 ? stats.daysUntilDue + ' days left' : 'OVERDUE'}</span>
            </div>
            <div class="assignment-stats">
                <span>Submitted: ${stats.submitted}/${stats.total}</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.completionRate}%"></div>
                </div>
            </div>
            <button class="assignment-delete-btn" data-id="${assignment.id}" style="margin-top: 10px; background: #ef4444; padding: 5px 10px;">Delete</button>
        `;

        container.appendChild(card);
    });

    // Attach delete handlers
    container.querySelectorAll('.assignment-delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            deleteAssignment(parseInt(id));
            renderAssignmentsList();
        });
    });
}
