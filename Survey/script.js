const uploadForm = document.getElementById('uploadForm');
const fileInput = document.getElementById('document');
const fileNamePreview = document.getElementById('fileNamePreview');
const toast = document.getElementById('toastMessage');

// Show selected file name
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  fileNamePreview.textContent = file ? file.name : "No file selected";
});

// Handle form submission
uploadForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(uploadForm);

  toast.textContent = "Uploading...";
  toast.classList.remove("hidden");
  toast.style.backgroundColor = "#333";

  try {
    const res = await fetch('/api/submit', { // Must match backend file
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    toast.textContent = data.message;
    toast.style.backgroundColor = data.success ? "green" : "red";

    if(data.success) {
      uploadForm.reset();
      fileNamePreview.textContent = "No file selected";
    }

  } catch (err) {
    console.error(err);
    toast.textContent = "Error uploading file";
    toast.style.backgroundColor = "red";
  }

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 4000);
});
