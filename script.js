// File Upload Handling
const dropZone = document.getElementById("dropZone");
const audioPlayer = document.getElementById("audioPlayer");
const soundBtn = document.querySelector('.sound-btn');
const fileInfo = document.getElementById("fileInfo");
const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");
const fileType = document.getElementById("fileType");

// Training controls
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const ctx = document.getElementById("voiceGraph").getContext("2d");

// Current file storage
let currentFile = null;

// Format file size
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Drag & Drop functionality
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
});

// Click to upload
dropZone.addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "audio/*";
  input.onchange = (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };
  input.click();
});

// Handle file upload
function handleFile(file) {
  if (file.type.includes("audio")) {
    currentFile = file;
    
    // Create object URL for audio playback
    const url = URL.createObjectURL(file);
    audioPlayer.src = url;
    audioPlayer.style.display = "block";
    
    // Update file information display
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    fileType.textContent = file.type;
    fileInfo.style.display = "block";
    
    // Enable sound button
    soundBtn.disabled = false;
    soundBtn.textContent = "🔊 Preview Audio";
    
    // Show success message
    showMessage("File uploaded successfully!", "success");
    
  } else {
    showMessage("Please upload an audio file (.mp3, .wav, etc.)", "error");
  }
}

// Sound button functionality
soundBtn.addEventListener('click', () => {
  if (currentFile && audioPlayer.src) {
    if (audioPlayer.paused) {
      audioPlayer.play();
      soundBtn.textContent = "⏸️ Pause Audio";
    } else {
      audioPlayer.pause();
      soundBtn.textContent = "🔊 Preview Audio";
    }
  } else {
    showMessage("Please upload an audio file first!", "error");
  }
});

// Audio player event listeners
audioPlayer.addEventListener('ended', () => {
  soundBtn.textContent = "🔊 Preview Audio";
});

audioPlayer.addEventListener('pause', () => {
  soundBtn.textContent = "🔊 Preview Audio";
});

audioPlayer.addEventListener('play', () => {
  soundBtn.textContent = "⏸️ Pause Audio";
});

// Show message function
function showMessage(message, type) {
  // Remove existing message
  const existingMessage = document.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  // Create new message
  const messageDiv = document.createElement('div');
  messageDiv.className = `message message-${type}`;
  messageDiv.textContent = message;
  messageDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 10px;
    color: white;
    font-weight: 500;
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
    ${type === 'success' ? 'background: #0f0; color: black;' : 'background: #ff4444;'}
  `;
  
  document.body.appendChild(messageDiv);
  
  // Remove message after 3 seconds
  setTimeout(() => {
    messageDiv.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.remove();
      }
    }, 300);
  }, 3000);
}

// Training simulation
let training = false;
startBtn.addEventListener("click", () => {
  if (!training) {
    if (!currentFile) {
      showMessage("Please upload an audio file before starting training!", "error");
      return;
    }
    
    training = true;
    startBtn.textContent = "Training...";
    startBtn.style.background = "#00cc00";
    showMessage("Model training started...", "success");
  }
});

stopBtn.addEventListener("click", () => {
  if (training) {
    training = false;
    startBtn.textContent = "Start the Training";
    startBtn.style.background = "#0f0";
    showMessage("Training paused!", "success");
  }
});

// Enhanced Graph with responsive canvas
function resizeCanvas() {
  const canvas = document.getElementById("voiceGraph");
  const container = canvas.parentElement;
  const containerWidth = container.clientWidth;
  
  // Set canvas size based on container
  canvas.width = Math.min(containerWidth * 0.8, 500);
  canvas.height = 300;
  
  // Redraw graph
  drawGraph();
}

function drawGraph() {
  const canvas = document.getElementById("voiceGraph");
  const ctx = canvas.getContext("2d");
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Set styles
  ctx.strokeStyle = "#0f0";
  ctx.lineWidth = 3;
  ctx.fillStyle = "#0f0";
  ctx.font = "14px Poppins";
  
  // Draw graph
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  
  ctx.beginPath();
  ctx.moveTo(centerX - 100, centerY + 50);
  ctx.lineTo(centerX - 50, centerY - 50); // speech
  ctx.moveTo(centerX - 100, centerY + 50);
  ctx.lineTo(centerX + 50, centerY - 20); // non-speech
  ctx.stroke();
  
  // Add labels
  ctx.fillText("Speech Voice", centerX - 40, centerY - 60);
  ctx.fillText("Non-Speech Voice", centerX + 60, centerY - 10);
  
  // Add data points
  ctx.beginPath();
  ctx.arc(centerX - 50, centerY - 50, 5, 0, 2 * Math.PI);
  ctx.fill();
  
  ctx.beginPath();
  ctx.arc(centerX + 50, centerY - 20, 5, 0, 2 * Math.PI);
  ctx.fill();
}

// Initialize canvas on load and resize
window.addEventListener('load', resizeCanvas);
window.addEventListener('resize', resizeCanvas);

// Smooth scroll for explore button
document.querySelector('.explore-btn').addEventListener('click', () => {
  document.querySelector('.import-section').scrollIntoView({
    behavior: 'smooth'
  });
});

// Add loading states to buttons
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function() {
    if (!this.classList.contains('loading')) {
      this.classList.add('loading');
      setTimeout(() => {
        this.classList.remove('loading');
      }, 1000);
    }
  });
});

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);