
        function showPage(pageId) {
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => link.classList.remove('active'));
            
            window.scrollTo(0, 0);
        }

        function searchServices() {
            const service = document.getElementById('serviceSelect').value;
            const area = document.getElementById('areaSelect').value;
            
            if (service !== 'Select a service') {
                showServiceProviders(service);
            } else {
                alert('Please select a service to search');
            }
        }

        function showServiceProviders(serviceName) {
            showPage('providers');
            document.querySelector('#providers h2').textContent = getServiceIcon(serviceName) + ' ' + serviceName;
        }

        function getServiceIcon(service) {
            const icons = {
                'Plumbers': '🔧',
                'Electricians': '⚡',
                'Tutors': '📚',
                'Phone Repair': '📱',
                'Car Wash': '🚗',
                'Cleaning Services': '🧹'
            };
            return icons[service] || '🔧';
        }
    