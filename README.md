# MLOps Architecture: Fraud Detection on GCP

An interactive, 3D web-based presentation detailing a robust MLOps pipeline for fraud detection batch prediction on Google Cloud Platform. 

This project serves as a technical showcase and case study presentation, replacing traditional slide decks with an immersive, web-native experience.

## ✨ Features

- **Immersive 3D Background**: Built with React Three Fiber to visually represent neural networks and data points.
- **Sophisticated Dark Theme**: A polished, custom design system utilizing Tailwind CSS to highlight critical architectural components.
- **Responsive Architecture Diagram**: A custom-built, CSS-grid-based GCP architecture diagram that adapts to different screen sizes.
- **Scroll-Triggered Animations**: Smooth transitions and entry animations using Framer Motion.

## 🏗️ Technical Architecture Details

The presentation outlines a serverless, highly-scalable batch inference pipeline:
- **Orchestration**: Cloud Scheduler + Vertex AI Pipelines.
- **Feature Engineering**: BigQuery SQL & BigLake (Zero Python memory bottlenecks, no train-serve skew).
- **Inference**: Vertex AI Batch Prediction (Auto-scaling, idempotent runs).
- **Post-Processing**: Cloud Run (Score calibration, risk banding, output formatting).
- **Delivery**: Secure GCS bucket delivery via signed URLs.
- **Observability**: Vertex AI Model Monitoring + Cloud Monitoring.

## 🛠️ Built With

- [React 19](https://react.dev/)
- [Vite 6](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Three.js](https://threejs.org/) + [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) + [Drei](https://github.com/pmndrs/drei)
- [Framer Motion](https://motion.dev/)
- [Lucide Icons](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/mlops-fraud-presentation.git
   ```
2. Navigate into the directory:
   ```bash
   cd mlops-fraud-presentation
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🌐 Deployment (Vercel)

This project is optimized for deployment on Vercel. 

1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com/) and click **Add New** > **Project**.
3. Import your GitHub repository.
4. Leave the default build settings (`npm run build` and `dist` directory) and click **Deploy**.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
