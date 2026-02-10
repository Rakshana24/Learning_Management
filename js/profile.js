document.addEventListener('DOMContentLoaded', () => {
    
    const editBtn = document.getElementById('edit-btn');
    const saveBtn = document.getElementById('save-btn');
    const profileForm = document.getElementById('profile-form');
    
    const inputs = profileForm.querySelectorAll('input');
    const alertBox = document.getElementById('profile-alert');

    if (editBtn && saveBtn) {
        editBtn.addEventListener('click', () => {
           
            inputs.forEach(input => input.disabled = false);
            
            
            editBtn.classList.add('hidden');
            saveBtn.classList.remove('hidden');
            
            
            inputs[0].focus();
        });

        saveBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            
            inputs.forEach(input => input.disabled = true);
            
            
            saveBtn.classList.add('hidden');
            editBtn.classList.remove('hidden');
            
            
            if (window.showNotification) {
                window.showNotification('Profile updated successfully!', 'success');
            }
        });
    }
});
