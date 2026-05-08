# Marker Web - AI Document Intelligence

This project provides a modern, responsive, and visually stunning web interface for the [Marker](https://github.com/datalab-to/marker) document conversion AI. It allows users to upload PDF, Word, PPTX, HTML, and EPUB files to be converted into highly accurate Markdown using state-of-the-art AI models.

## Architecture
The application is split into two parts:
1. **Frontend**: A Next.js application with Tailwind CSS, Framer Motion animations, and a responsive design. It can be hosted on static/serverless platforms.
2. **Backend**: The original Python-based Marker server (`marker_server.py`), which exposes an API for the frontend to upload files to. This must be hosted on a dedicated server (preferably with GPU or at least 8GB+ RAM).

## 🚀 Frontend Deployment (Vercel / Netlify)

The frontend is a standard Next.js application that can be easily deployed to Vercel or Netlify for free.

### Local Development

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import the repository.
4. Set the **Framework Preset** to `Next.js`.
5. Set the **Root Directory** to `frontend`.
6. Click **Deploy**. Vercel will automatically build and host the application.

## 🛠️ Backend Deployment (Your Own Server)

Because `marker` relies on heavy deep learning models, it cannot be hosted on Vercel or standard serverless platforms. You will need a server (e.g., AWS EC2, DigitalOcean Droplet, Aliyun) with **at least 8GB RAM** (4GB will likely cause Out of Memory errors during model loading).

### Setting up the Server API

1. Connect to your server via SSH.
2. Clone this repository.
3. Install Python 3.10+ and Poetry.
4. Install backend dependencies (from the root of this repo):
   ```bash
   poetry install
   ```
5. Install PyTorch according to your system's hardware (CPU, CUDA, MPS) from the [PyTorch website](https://pytorch.org/).
6. Run the server:
   ```bash
   poetry run python marker_server.py
   ```
   *Note: This will start a FastAPI server (default is usually port 8000). Ensure your server's firewall allows incoming traffic on this port, or configure a reverse proxy like Nginx.*

### Connecting Frontend to Backend

In `frontend/src/components/FileUpload.tsx`, you will find the `handleUpload` function. Update the mock Axios POST request to point to your live Python backend server URL:

```javascript
// Replace the mock with this:
const response = await axios.post("http://YOUR_SERVER_IP:8000/api/convert", formData);
setResult(response.data.markdown);
```

## Features
- **PWA Ready**: Can be installed to a user's mobile or desktop home screen.
- **Mobile Responsive**: Fully optimized for 9:16 mobile screens and desktop.
- **Visuals**: Dynamic particle background with custom purple/orange gradient tech theme.
- **Social Sharing**: Native Web Share API integration (TikTok/Instagram style share prompts).
