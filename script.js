   const registerBtn = document.getElementById('registerBtn');
        const registerModal = document.getElementById('registerModal');
        const closeBtn = document.querySelector('.close');
        const registerForm = document.getElementById('registerForm');

        
        registerBtn.addEventListener('click', function() {
            registerModal.style.display = 'block';
        });

       
        closeBtn.addEventListener('click', function() {
            registerModal.style.display = 'none';
        });

      
        window.addEventListener('click', function(event) {
            if (event.target === registerModal) {
                registerModal.style.display = 'none';
            }
        });

        
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Ro\'yxatdan o\'tish muvaffaqiyatli amalga oshirildi!');
            registerModal.style.display = 'none';
            registerForm.reset();
        });