document.addEventListener('DOMContentLoaded', () => {
    
    const courses = [
        {
            id: 1,
            title: "Introduction to Computer Science",
            code: "CS101",
            instructor: "Dr. Smith",
            progress: 100,
            status: "Completed",
            image: "image/image1.png"
        },
        {
            id: 2,
            title: "Web Development Fundamentals",
            code: "CS202",
            instructor: "Prof. Johnson",
            progress: 60,
            status: "Active",
            image: "image/image2.png"
        },
        {
            id: 3,
            title: "Data Structures & Algorithms",
            code: "CS301",
            instructor: "Dr. Brown",
            progress: 30,
            status: "Active",
            image:"image/image3.png"
        },
        {
            id: 4,
            title: "Database Management Systems",
            code: "CS305",
            instructor: "Prof. White",
            progress: 45,
            status: "Active",
            image:"image/image4.png"
        },
        {
            id: 5,
            title: "Software Engineering",
            code: "CS401",
            instructor: "Dr. Green",
            progress: 0,
            status: "Active",
            image:"image/image5.png"
        }
    ];

    const courseList = document.getElementById('course-list');

    if (courseList) {
        renderCourses(courses);
    }

    function renderCourses(courseData) {
        courseList.innerHTML = ''; 
        
        courseData.forEach(course => {
            const card = document.createElement('div');
            card.className = 'card';
            
            card.style.padding = '0';
            card.style.overflow = 'hidden';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';

            const statusClass = course.status === 'Completed' ? 'background-color: #d4edda; color: #155724;' : 'background-color: #cce5ff; color: #004085;';

            card.innerHTML = `
                <img src="${course.image}" alt="${course.title}" style="width: 100%; height: 150px; object-fit: cover;">
                <div style="padding: 20px; flex: 1; display: flex; flex-direction: column;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                        <span style="font-size: 0.8rem; font-weight: bold; background-color: #eee; padding: 2px 8px; border-radius: 4px;">${course.code}</span>
                        <span style="font-size: 0.8rem; font-weight: bold; padding: 2px 8px; border-radius: 4px; ${statusClass}">${course.status}</span>
                    </div>
                    <h3 style="margin: 0 0 10px 0; font-size: 1.1rem; color: var(--text-color);">${course.title}</h3>
                    <p style="color: #666; font-size: 0.9rem; margin-bottom: 15px;">Instructor: ${course.instructor}</p>
                    
                    <div style="margin-top: auto;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px;">
                            <span>Progress</span>
                            <span>${course.progress}%</span>
                        </div>
                        <div style="width: 100%; height: 6px; background-color: #eee; border-radius: 3px;">
                            <div style="width: ${course.progress}%; height: 100%; background-color: var(--primary-color); border-radius: 3px;"></div>
                        </div>
                    </div>
                </div>
            `;
            
            courseList.appendChild(card);
        });
    }
});
