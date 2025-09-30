
        function handleFormSubmit(event) {
            event.preventDefault(); 

            const form = document.getElementById('registrationForm');
            const formData = new FormData(form);
            const data = {};

           
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

           
            const photoInput = document.getElementById('userPhoto');
            if (photoInput.files.length > 0) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    data.userPhoto = e.target.result; 
                    confirmAndProceed(data);
                };
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                confirmAndProceed(data);
            }
            return false; 
        }

        function confirmAndProceed(data) {
            
            if (data.password !== data.confirmPassword) {
                alert("Passwords do not match. Please re-enter.");
                document.getElementById('password').value = '';
                document.getElementById('confirmPassword').value = '';
                return;
            }

            const confirmationMessage = `Please review your details:\n\n` +
                                        `Full Name: ${data.firstName} ${data.middleName || ''} ${data.lastName}\n` +
                                        `Date of Birth: ${data.dob}\n` +
                                        `Email: ${data.emailAddress}\n` +
                                        `Contact Number: ${data.contactNumber}\n` +
                                        `Home Address: ${data.homeAddress}\n\n` +
                                        `Are these details correct?`;

            if (confirm(confirmationMessage)) {
                const dataToStore = { ...data };
                delete dataToStore.password;
                delete dataToStore.confirmPassword;

                localStorage.setItem('submittedData', JSON.stringify(data));
                window.location.href = 'output.html'; 
            } else {
                alert("Please correct the details in the form.");
            }
        }
