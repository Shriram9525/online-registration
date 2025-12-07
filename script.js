$(document).ready(function() {
    // Clear error messages when user starts typing
    $('input, select, textarea').on('input change', function() {
        const fieldId = $(this).attr('id');
        if (fieldId) {
            $(`#${fieldId}Error`).text('');
        }
    });

    // Form submission handler
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        // Clear all previous error messages
        $('.error').text('');
        
        // Get form data
        const formData = {
            firstName: $('#firstName').val().trim(),
            lastName: $('#lastName').val().trim(),
            email: $('#email').val().trim(),
            phone: $('#phone').val().trim(),
            dob: $('#dob').val(),
            gender: $('input[name="gender"]:checked').val(),
            address: $('#address').val().trim(),
            city: $('#city').val().trim(),
            zipCode: $('#zipCode').val().trim(),
            terms: $('#terms').is(':checked')
        };
        
        // Validation flags
        let isValid = true;
        
        // Validate First Name
        if (!formData.firstName) {
            $('#firstNameError').text('First name is required');
            isValid = false;
        } else if (formData.firstName.length < 2) {
            $('#firstNameError').text('First name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate Last Name
        if (!formData.lastName) {
            $('#lastNameError').text('Last name is required');
            isValid = false;
        } else if (formData.lastName.length < 2) {
            $('#lastNameError').text('Last name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            $('#emailError').text('Email is required');
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            $('#emailError').text('Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Phone
        const phoneRegex = /^\d{10,15}$/;
        if (!formData.phone) {
            $('#phoneError').text('Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(formData.phone.replace(/[\s()-]/g, ''))) {
            $('#phoneError').text('Please enter a valid phone number (10-15 digits)');
            isValid = false;
        }
        
        // Validate Date of Birth
        if (!formData.dob) {
            $('#dobError').text('Date of birth is required');
            isValid = false;
        } else {
            const dob = new Date(formData.dob);
            const today = new Date();
            const age = Math.floor((today - dob) / (365.25 * 24 * 60 * 60 * 1000));
            
            if (age < 13) {
                $('#dobError').text('You must be at least 13 years old');
                isValid = false;
            } else if (age > 120) {
                $('#dobError').text('Please enter a valid date of birth');
                isValid = false;
            }
        }
        
        // Validate Gender
        if (!formData.gender) {
            $('#genderError').text('Please select your gender');
            isValid = false;
        }
        
        // Validate Address
        if (!formData.address) {
            $('#addressError').text('Address is required');
            isValid = false;
        } else if (formData.address.length < 10) {
            $('#addressError').text('Please enter a valid address');
            isValid = false;
        }
        
        // Validate City
        if (!formData.city) {
            $('#cityError').text('City is required');
            isValid = false;
        }
        
        // Validate ZIP Code
        const zipRegex = /^\d{5}(-\d{4})?$/;
        if (!formData.zipCode) {
            $('#zipCodeError').text('ZIP code is required');
            isValid = false;
        } else if (!zipRegex.test(formData.zipCode)) {
            $('#zipCodeError').text('Please enter a valid ZIP code (e.g., 12345 or 12345-6789)');
            isValid = false;
        }
        
        // Validate Terms
        if (!formData.terms) {
            $('#termsError').text('You must agree to the terms and conditions');
            isValid = false;
        }
        
        // If form is valid, show success page
        if (isValid) {
            // Format the date of birth for display
            const formattedDob = new Date(formData.dob).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Determine gender display text
            let genderText = '';
            switch(formData.gender) {
                case 'male':
                    genderText = 'Male';
                    break;
                case 'female':
                    genderText = 'Female';
                    break;
                case 'other':
                    genderText = 'Other';
                    break;
                default:
                    genderText = 'Not specified';
            }
            
            // Populate user details
            const userDetailsHtml = `
                <div class="detail-row">
                    <div class="detail-label">Full Name:</div>
                    <div class="detail-value">${formData.firstName} ${formData.lastName}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Email:</div>
                    <div class="detail-value">${formData.email}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Phone:</div>
                    <div class="detail-value">${formData.phone}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Date of Birth:</div>
                    <div class="detail-value">${formattedDob}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Gender:</div>
                    <div class="detail-value">${genderText}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Address:</div>
                    <div class="detail-value">${formData.address}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">City:</div>
                    <div class="detail-value">${formData.city}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">ZIP Code:</div>
                    <div class="detail-value">${formData.zipCode}</div>
                </div>
            `;
            
            $('#userDetails').html(userDetailsHtml);
            
            // Show success container and hide form
            $('#formContainer').fadeOut(300, function() {
                $('#successContainer').fadeIn(300);
            });
        }
    });
    
    // Back button handler
    $('#backBtn').on('click', function() {
        // Hide success container and show form
        $('#successContainer').fadeOut(300, function() {
            // Reset form
            $('#registrationForm')[0].reset();
            $('.error').text('');
            $('#formContainer').fadeIn(300);
        });
    });
});