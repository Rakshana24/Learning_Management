document.addEventListener('DOMContentLoaded', () => {
    
    const stats = {
        courses: 5,
        assignmentsDue: 2, 
        attendance: 88,
        gpa: 3.7
    };

    const courseStat = document.getElementById('stat-courses');
    const assignmentStat = document.getElementById('stat-assignments');
    const attendanceStat = document.getElementById('stat-attendance');
    const gpaStat = document.getElementById('stat-gpa');

    if (courseStat) courseStat.textContent = stats.courses;
    if (assignmentStat) assignmentStat.textContent = stats.assignmentsDue;
    if (attendanceStat) attendanceStat.textContent = stats.attendance + '%';
    if (gpaStat) gpaStat.textContent = stats.gpa;

    
    const activities = [
        "Submitted 'History of Computing Essay'",
        "Joined 'Web Development Fundamentals'",
        "Updated Profile Information"
    ];

    const activityList = document.getElementById('activity-list');
    if (activityList) {
        activityList.innerHTML = '';
        activities.forEach(activity => {
            const li = document.createElement('li');
            li.style.padding = '10px 0';
            li.style.borderBottom = '1px solid #eee';
            li.textContent = activity;
            activityList.appendChild(li);
        });
    }
});
