document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const adminToast = document.getElementById('adminToast');

    if (contactForm && adminToast) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('fullName')?.value || '',
                email: document.getElementById('email')?.value || '',
                phone: document.getElementById('phone')?.value || '',
                subject: document.getElementById('subject')?.value || 'General Inquiry',
                message: document.getElementById('message')?.value || ''
            };

            // Validate required fields
            if (!formData.name || !formData.email || !formData.message) {
                alert('Please fill in all required fields (Name, Email, and Message)');
                return;
            }

            // Save to localStorage (admin will see this)
            const messages = SCITData.getMessages();
            const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
            
            const newMessage = {
                id: newId,
                ...formData,
                timestamp: new Date().toLocaleString(),
                read: false
            };
            
            messages.unshift(newMessage);
            SCITData.setMessages(messages);
            SCITData.addActivity(`New message from ${formData.name}`);

            // Show success notification
            showAdminToast();
            
            // Reset form
            contactForm.reset();
            
            // Show success message
            alert('Your message has been sent! The SCIT admin will respond to you shortly.');
        });
    }

    function showAdminToast() {
        if (adminToast) {
            adminToast.classList.add('show');
            setTimeout(function() {
                adminToast.classList.remove('show');
            }, 4000);
        }
    }
});