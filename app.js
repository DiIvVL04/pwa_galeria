const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const gallery = document.getElementById('gallery');

const openCameraBtn = document.getElementById('openCamera');
const takePhotoBtn = document.getElementById('takePhoto');
const clearGalleryBtn = document.getElementById('clearGallery');
const toggleCameraBtn = document.getElementById('toggleCamera');

let stream = null;
let useFrontCamera = false; // false = trasera, true = frontal

// --- Abrir cámara ---
async function openCamera() {
  try {
    const constraints = {
      video: {
        facingMode: useFrontCamera ? 'user' : 'environment'
      },
      audio: false
    };

    stream = await navigator.mediaDevices.getUserMedia(constraints);
    video.srcObject = stream;
    document.getElementById('cameraContainer').style.display = 'block';

    await new Promise(res => {
      if (video.readyState >= 1) return res();
      video.onloadedmetadata = () => res();
    });

    await video.play();

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
  } catch (err) {
    alert('Error al acceder a la cámara. Verifica permisos o conexión HTTPS.');
    console.error(err);
  }
}

// --- Tomar foto y agregar a galería ---
function takePhoto() {
  if (!stream) {
    alert('Primero abre la cámara');
    return;
  }

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const imageDataURL = canvas.toDataURL('image/png');

  const img = document.createElement('img');
  img.src = imageDataURL;
  gallery.appendChild(img);
  gallery.scrollLeft = gallery.scrollWidth; // Mueve scroll al final
}

// --- Limpiar galería ---
function clearGallery() {
  gallery.innerHTML = '';
}

// --- Alternar cámara ---
function toggleCamera() {
  useFrontCamera = !useFrontCamera;
  toggleCameraBtn.textContent = useFrontCamera
    ? 'Usar Cámara Trasera'
    : 'Usar Cámara Frontal';

  if (stream) {
    stream.getTracks().forEach(t => t.stop());
  }
  openCamera();
}

// --- Eventos ---
openCameraBtn.addEventListener('click', openCamera);
takePhotoBtn.addEventListener('click', takePhoto);
clearGalleryBtn.addEventListener('click', clearGallery);
toggleCameraBtn.addEventListener('click', toggleCamera);

window.addEventListener('beforeunload', () => {
  if (stream) stream.getTracks().forEach(t => t.stop());
});
