const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

document.addEventListener('DOMContentLoaded', function() {
    const uploadButton = document.getElementById('uploadButton');
    const fileInput = document.getElementById('fileInput');
    const errorMessage = document.getElementById('errorMessage');
    const imageDisplay = document.getElementById('imageDisplay');
    const uploadedImage = document.getElementById('uploadedImage');

    uploadButton.addEventListener('click', function() {
        fileInput.click();
    });

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (!file) {
            return;
        }

        // Hide previous errors and images
        hideError();
        hideImage();

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            showError('Please upload a valid image file (JPG, PNG, GIF)');
            return;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            showError('File size exceeds 10MB limit');
            return;
        }

        // Display the image
        const reader = new FileReader();
        reader.onload = function(event) {
            uploadedImage.src = event.target.result;
            imageDisplay.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }

    function hideError() {
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';
    }

    function hideImage() {
        imageDisplay.style.display = 'none';
        uploadedImage.src = '';
    }
});
