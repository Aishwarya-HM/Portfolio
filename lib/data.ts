// lib/data.ts
// Central data store for the portfolio. Edit values here; components read from here.

// ─── Types ───────────────────────────────────────────────────────────────────

export type PublicationType = 'journal' | 'conference' | 'blog'

export interface Publication {
  title: string
  authors?: string
  publisher: string
  type: PublicationType
  highlights: string[]
  tags: string[]
  doi?: string
  paperUrl?: string
  url?: string        // for blog posts
  date: string
  pages?: string
  volume?: string
  orcid?: string
}

export type ProjectCategory = 'Computer Vision' | 'Machine Learning' | 'IoT' | 'NLP' | 'GenAI'

export interface Project {
  title: string
  description: string
  image: string
  tags: string[]
  highlights: string[]
  details: string
  isPublished: boolean
  githubUrl: string
  category: ProjectCategory
  paperUrl?: string   // linked publication URL
}

export interface Stat {
  value: string
  label: string
}

// ─── Publications ────────────────────────────────────────────────────────────

export const publications: Publication[] = [
  {
    title:
      'Interactive VR and CV Based 3D Organ Visualization from CT Scans for Medical Training',
    authors: 'H. M. Aishwarya, T. Bindhiya, S. Tanisha, Vijaya Dalawai',
    publisher: 'Springer – MAiTRI 2025',
    type: 'conference',
    highlights: [
      'Reconstructs 3D heart, lung and liver models from 2D CT scans using U-Net segmentation and Marching Cubes algorithm',
      'Enables VR interaction — zoom, rotate, and slice — for surgical planning and medical training',
      'Optimised for Unity/Unreal Engine; future work covers more organs, improved segmentation, and AR integration',
    ],
    tags: [
      '3D Reconstruction',
      'Virtual Reality',
      'Computer Vision',
      'CT Scans',
      'Medical Imaging',
      'Organ Modelling',
      'Convolutional Networks',
      'Springer LNNS',
    ],
    doi: 'https://doi.org/10.1007/978-3-032-22827-7_40',
    paperUrl: 'https://link.springer.com/chapter/10.1007/978-3-032-22827-7_40',
    orcid: 'https://orcid.org/0009-0001-0645-4420',
    date: '2 June 2026',
    pages: '421–436',
    volume: 'Lecture Notes in Networks and Systems vol. 1911',
  },
  {
    title: 'Integration of Drone-based Air Quality Monitoring and Deep Learning for Predicting Respiratory Health Impacts',
    authors: 'H. M. Aishwarya et al.',
    publisher: 'AIP Publishing',
    type: 'journal',
    highlights: [
      'Deep learning pipeline (CNN + LSTM + RNN) analyses UAV-captured air quality data',
      'Forecasts respiratory disease risk with 73% prediction accuracy (MSE: 161.55)',
      'Enables early public health assessments and environmental risk monitoring',
    ],
    tags: ['Deep Learning', 'AIP Journal', 'Drone', 'IoT', 'Neural Networks', 'Public Health'],
    doi: 'https://doi.org/10.1063/5.0264272',
    paperUrl:
      'https://pubs.aip.org/aip/acp/article-abstract/3259/1/040003/3345082/Integration-of-drone-based-air-quality-monitoring?redirectedFrom=fulltext',
    date: '2025',
  },
  {
    title: 'Customer Churn Prediction Using SMOTE',
    authors: 'H. M. Aishwarya et al.',
    publisher: 'IEEE',
    type: 'conference',
    highlights: [
      'Applies SMOTE to balance severely imbalanced customer churn datasets',
      'Compares Random Forest, XGBoost and SVM classifiers on the resampled data',
      'Achieves up to 95.13% accuracy; demonstrates Intel oneAPI acceleration benefits',
    ],
    tags: ['Machine Learning', 'SMOTE', 'Class Imbalance', 'IEEE', 'Customer Analytics'],
    doi: 'https://doi.org/10.1109/C2I659362.2023.10430989',
    paperUrl: 'https://ieeexplore.ieee.org/document/10430989/metrics',
    date: '2024',
  },
  {
    title: 'Color Conversion using CLAHE and Histogram Equalization',
    publisher: 'Medium',
    type: 'blog',
    highlights: [
      'Implements Contrast Limited Adaptive Histogram Equalization (CLAHE) for image enhancement',
      'Practical comparison of colour-space conversions and histogram equalisation methods',
      'Includes Python code examples and visual output comparisons',
    ],
    tags: ['Image Processing', 'Computer Vision', 'CLAHE', 'Python'],
    url: 'https://medium.com/@aishugowda3007/color-conversion-using-clahe-and-histogram-equalization-4ddad236e227',
    date: 'Jul 30, 2024',
  },
  {
    title: 'Customer Churn Prediction: SMOTE with oneAPI and Intel AI Toolkits',
    publisher: 'Medium',
    type: 'blog',
    highlights: [
      'Step-by-step implementation of SMOTE for class imbalance on a real-world churn dataset',
      'Benchmarks Intel oneAPI-optimised scikit-learn against standard scikit-learn',
      'Real-world implementation on IDC datasets with reproducible notebooks',
    ],
    tags: ['Machine Learning', 'SMOTE', 'Intel oneAPI', 'Data Science'],
    url: 'https://medium.com/@aishugowda3007/title-customer-churn-prediction-smote-with-oneapi-and-intel-ai-toolkits-on-idc-b3cbfa9dc4d9',
    date: 'Feb 11, 2024',
  },
]

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: 'Interactive VR and CV Based 3D Organ Visualization for Medical Training',
    description:
      'VR-based medical simulation reconstructing 2D CT scans into interactive 3D organ models for surgical training. Published at MAiTRI 2025 / Springer LNNS vol. 1911.',
    image: '/projects/vr-medical.jpg',
    tags: ['Python', 'U-Net', 'Marching Cubes', 'NiBabel', 'OpenCV', 'Unity'],
    highlights: ['3D Reconstruction', 'VR Interaction', 'Medical Simulation', 'Springer Published'],
    details:
      'Converts 2D CT scan slices into high-fidelity 3D organ models (heart, lungs, liver) using U-Net segmentation and Marching Cubes. The VR interface supports zoom, rotation and slice-plane navigation for surgical planning. Optimised for Unity/Unreal Engine. Published: MAiTRI 2025, Springer LNNS vol. 1911, pp. 421–436.',
    isPublished: true,
    githubUrl: '#',
    category: 'Computer Vision',
    paperUrl: 'https://link.springer.com/chapter/10.1007/978-3-032-22827-7_40',
  },
  {
    title: 'Customer Churn Prediction Web App with GenAI Integration',
    description:
      'ML model achieving 95.13% accuracy with a Llama-2 chatbot for real-time customer retention strategies.',
    image: '/projects/churn-prediction.jpg',
    tags: ['Machine Learning', 'Streamlit', 'Gen AI', 'Llama-2', 'Python', 'SMOTE'],
    highlights: ['95.13% Accuracy', 'AI Chatbot', 'Real-time Insights', 'Class Balancing'],
    details:
      'Churn prediction model using SMOTE-balanced training data achieving 95.13% accuracy. Integrated a Llama-2 chatbot via Streamlit to generate real-time customer retention strategies and actionable insights.',
    isPublished: true,
    githubUrl: '#',
    category: 'Machine Learning',
    paperUrl: 'https://ieeexplore.ieee.org/document/10430989/metrics',
  },
  {
    title: 'Drone-based Air Quality Monitoring & Respiratory Health Impact Prediction',
    description:
      'Deep learning pipeline analysing UAV-captured air quality data and forecasting respiratory disease risk.',
    image: '/projects/drone-air-quality.jpg',
    tags: ['CNN', 'LSTM', 'RNN', 'Random Forest', 'Python', 'UAV'],
    highlights: ['73% Accuracy', 'UAV Data', 'Public Health', 'AIP Published'],
    details:
      'CNN + LSTM + RNN pipeline processes UAV-captured air quality sensor data and forecasts respiratory disease risk (MSE: 161.55, accuracy: 73%). Enables real-time environmental risk monitoring. Published in AIP Conference Proceedings.',
    isPublished: true,
    githubUrl: '#',
    category: 'Machine Learning',
    paperUrl:
      'https://pubs.aip.org/aip/acp/article-abstract/3259/1/040003/3345082/Integration-of-drone-based-air-quality-monitoring?redirectedFrom=fulltext',
  },
  {
    title: 'Automatic Irrigation Valve Regulation System Using AI and IoT',
    description:
      'Smart irrigation system controlling water flow from soil-moisture sensor data using machine learning.',
    image: '/projects/smart-irrigation.jpg',
    tags: ['IoT', 'Machine Learning', 'Microcontrollers', 'ThingSpeak', 'Sensors'],
    highlights: ['Smart Automation', 'Water Conservation', 'Cloud Analytics'],
    details:
      'Smart irrigation system that controls water flow from soil-moisture sensor readings using ML models. IoT monitoring and cloud-based analytics via ThingSpeak reduce manual water usage and enable efficient resource management.',
    isPublished: false,
    githubUrl: '#',
    category: 'IoT',
  },
]

// ─── Stats (hero animated counters) ─────────────────────────────────────────

export const heroStats: Stat[] = [
  { value: '3', label: 'Published Papers' },
  { value: '9.81', label: 'CGPA' },
  { value: '4+', label: 'Projects' },
  { value: '2', label: 'Hackathon Awards' },
]
