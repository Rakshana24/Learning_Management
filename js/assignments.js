document.addEventListener('DOMContentLoaded', () => {
    
    const assignments = [
        {
            id: 1,
            course: "Web Development",
            title: "Build a Portfolio API",
            dueDate: "2026-02-15", 
            status: "Pending" 
        },
        {
            id: 2,
            course: "Data Structures",
            title: "Binary Tree Implementation",
            dueDate: "2026-02-05", 
            status: "Pending" 
        },
        {
            id: 3,
            course: "Introduction to CS",
            title: "History of Computing Essay",
            dueDate: "2026-01-20", 
            status: "Submitted"
        },
        {
            id: 4,
            course: "Database Systems",
            title: "SQL Queries Practice",
            dueDate: "2026-02-28",
            status: "Pending"
        }
    ];

    const assignmentList = document.getElementById('assignment-list');

    if (assignmentList) {
        renderAssignments(assignments);
    }

    function renderAssignments(data) {
        assignmentList.innerHTML = '';
        const today = new Date().toISOString().split('T')[0];

        data.forEach(item => {
            
            let displayStatus = item.status;
            let statusClass = '';

            if (item.status === 'Pending' && item.dueDate < today) {
                displayStatus = 'Late';
            }

            if (displayStatus === 'Pending') statusClass = 'status-pending';
            else if (displayStatus === 'Submitted') statusClass = 'status-submitted';
            else if (displayStatus === 'Late') statusClass = 'status-late';

            const row = document.createElement('tr');
            row.style.borderBottom = '1px solid #eee';
            
            row.innerHTML = `
                <td style="padding: 15px 10px; font-weight: 500;">${item.course}</td>
                <td style="padding: 15px 10px;">${item.title}</td>
                <td style="padding: 15px 10px;">${item.dueDate}</td>
                <td style="padding: 15px 10px;">
                    <span class="assignment-status ${statusClass}" id="status-${item.id}">
                        ${displayStatus}
                    </span>
                </td>
                <td style="padding: 15px 10px;">
                    <button class="btn btn-primary btn-sm" 
                        onclick="submitAssignment(${item.id})"
                        ${displayStatus === 'Submitted' ? 'disabled style="opacity: 0.6; cursor: not-allowed;"' : ''}>
                        ${displayStatus === 'Submitted' ? 'Submitted' : 'Submit'}
                    </button>
                </td>
            `;
            assignmentList.appendChild(row);
        });
    }

    
    window.submitAssignment = function(id) {
        const assignment = assignments.find(a => a.id === id);
        if (assignment) {
           
            if(confirm(`Submit assignment: "${assignment.title}"?`)) {
               
                assignment.status = 'Submitted';
                
                
                const statusSpan = document.getElementById(`status-${id}`);
                if(statusSpan) {
                    statusSpan.textContent = 'Submitted';
                    statusSpan.className = 'assignment-status status-submitted';
                }

                
                renderAssignments(assignments);
                
                
                if (window.showNotification) {
                    window.showNotification(`Successfully submitted: ${assignment.title}`, 'success');
                } else {
                    alert(`Successfully submitted: ${assignment.title}`);
                }
            }
        }
    };
});
