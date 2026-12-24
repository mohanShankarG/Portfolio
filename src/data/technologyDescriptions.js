export const technologyDescriptions = {
  // Frontend
  "React.js": "A JavaScript library for building interactive user interfaces.",
  JavaScript: "A programming language that makes websites interactive.",
  AngularJS: "A JavaScript framework for building dynamic web applications.",
  HTML5: "A markup language that defines the structure of web pages.",
  CSS3: "A stylesheet language used to design and style web pages.",
  "Tailwind CSS":
    "A CSS framework for building responsive designs using utility classes.",
  "Material UI":
    "A React component library for building modern user interfaces.",

  // Backend
  "Node.js": "A runtime for running JavaScript on servers.",
  "Express.js": "A Node.js framework for building web servers and APIs.",
  "REST APIs":
    "A standard approach for applications to exchange data over HTTP.",
  JWT: "JSON Web Token, a compact format commonly used for authentication.",
  RBAC: "Role-Based Access Control manages permissions according to user roles.",
  "Cron Jobs": "Scheduled tasks that run automatically at specified times.",
  "SAP ABAP":
    "A programming language used to develop and customize SAP business applications.",

  // Databases
  MongoDB:
    "A NoSQL database that stores information in flexible documents.",
  PostgreSQL:
    "An open-source relational database for storing and managing structured data.",
  MySQL: "A relational database that organizes information into tables.",
  Redis: "An in-memory data store used for caching and task queues.",
  Prisma:
    "An ORM that simplifies database operations in JavaScript and TypeScript applications.",
  Mongoose:
    "A library for defining and managing MongoDB data models in Node.js.",

  // AI & Computer Vision
  Python:
    "A programming language widely used for AI, automation and data processing.",
  PyTorch:
    "A machine learning framework for building and training deep learning models.",
  YOLO: "You Only Look Once, an AI model for detecting objects in images and videos.",
  OpenCV: "A computer vision library for processing images and videos.",
  "BoT-SORT":
    "An algorithm that tracks multiple moving objects across video frames.",
  ByteTrack:
    "An algorithm that maintains object identities across consecutive video frames.",
  "Label Studio":
    "A data annotation tool for preparing machine learning datasets.",
  LabelImg:
    "An image annotation tool for drawing object detection bounding boxes.",

  // Cloud & Tools
  Git: "A version control system that tracks source code changes.",
  GitHub:
    "A platform for hosting code and collaborating on software projects.",
  Docker:
    "A platform for packaging and running applications inside containers.",
  Postman: "A tool for developing, testing and debugging APIs.",
  Vercel: "A cloud platform for deploying and hosting web applications.",
  Render:
    "A cloud platform for hosting web services, applications and databases.",
  Cloudinary:
    "A cloud service for storing, optimizing and delivering images and videos.",

  // Embedded & IoT
  "Raspberry Pi":
    "A small single-board computer used in robotics, automation and IoT projects.",
  "Embedded C":
    "C programming adapted for microcontrollers and embedded hardware.",
  ROS: "Robot Operating System, a framework for developing robotic applications.",
  MQTT: "A lightweight messaging protocol for communication between IoT devices.",
  LiDAR:
    "A sensor technology that uses laser light to measure distances and map surroundings.",
  Sensors:
    "Electronic devices that detect physical conditions such as temperature, motion or distance.",
  GPIO: "General-Purpose Input/Output pins used to connect and control electronic components.",

  // ATCC, Data Processing, Desktop & Automation
  CUDA: "A technology that uses NVIDIA GPUs to speed up parallel computations.",
  Supervision:
    "A Python library for managing object detection, tracking, annotations and counting zones.",
  MOG2: "A background subtraction technique used to identify moving objects in video.",
  "Hungarian Algorithm":
    "An algorithm that finds the best matching pairs between detections and existing tracks.",
  PCA: "A mathematical technique used to identify important directions and patterns in data.",
  NumPy:
    "A Python library for fast numerical calculations and multidimensional arrays.",
  SciPy:
    "A Python library for scientific calculations, optimization and mathematical analysis.",
  Pandas:
    "A Python library for organizing and analysing structured data.",
  OpenPyXL: "A Python library for reading and creating Excel files.",
  PyQt5:
    "A Python framework for developing desktop applications with graphical interfaces.",
  QThread:
    "A Qt class for running background tasks without freezing the user interface.",
  QGraphicsView:
    "A Qt component for displaying and interacting with graphical objects.",
  "Google Drive API":
    "An interface for automatically managing files and folders in Google Drive.",
  "OAuth 2.0":
    "An authorization framework that allows applications to access permitted resources.",
  FFmpeg:
    "A multimedia tool for converting, encoding and processing video and audio.",
  "Windows Task Scheduler":
    "A Windows utility that automatically runs programs at scheduled times.",
  "Python unittest":
    "A built-in Python framework for automated software testing.",
  EMA: "A mathematical smoothing technique that gives more weight to recent observations.",
  ROI: "Region of Interest, a selected area of an image or video used for processing.",
  "Phase Correlation":
    "An image processing technique used to estimate movement between two images.",
  HSV: "A colour representation based on hue, saturation and brightness.",
  "Canny Edge Detection":
    "An image processing method used to identify object boundaries and edges.",

  // Road Condition Intelligence, GIS & Sensor Fusion
  FastAPI: "A Python framework for building web APIs.",
  Uvicorn:
    "A server used to run Python web applications such as FastAPI.",
  SQLAlchemy:
    "A Python toolkit for interacting with relational databases using Python objects and SQL.",
  psycopg2: "A Python driver for connecting to PostgreSQL.",
  "scikit-image":
    "A Python library for image processing and analysis.",
  Shapely:
    "A Python library for working with geometric shapes and spatial operations.",
  "Leaflet.js":
    "A JavaScript library for building interactive maps.",
  GeoJSON:
    "A file format for storing geographic features and coordinates.",
  OpenStreetMap:
    "A collaborative mapping project providing geographic map data.",
  GIS: "A system for managing, analysing and visualizing geographic information.",
  GPS: "A satellite-based system for determining location.",
  IMU: "A sensor unit that measures acceleration and angular movement.",
  "Wheel Encoder":
    "A sensor that measures wheel rotation to estimate travelled distance and speed.",
  Accelerometer:
    "A sensor that measures acceleration and helps estimate device tilt.",
  "Sensor Fusion":
    "A technique that combines information from multiple sensors.",
  "Camera Calibration":
    "A process used to determine camera geometry and lens distortion.",
  "Lens Undistortion":
    "An image correction technique that reduces distortion caused by camera lenses.",
  "Ground-Plane Projection":
    "A technique for mapping image points onto an estimated real-world ground surface.",
  Skeletonization:
    "An image processing technique that reduces shapes to thin centerlines.",
  IoU: "Intersection over Union measures the overlap between two detected regions.",
  Deduplication:
    "A process that reduces repeated counting of the same detected object.",
  Chainage:
    "The distance measured along a road from a defined reference point.",
  "Docker Compose":
    "A tool for configuring and running multiple connected Docker containers.",
  "Git & GitHub":
    "Version control and collaborative code hosting for tracking changes and managing repositories.",
  "Docker & Docker Compose":
    "Containerization tools for packaging applications and running multi-container services consistently.",
  "H.264":
    "A video compression standard used for efficient video storage and playback.",
  "HTTP 206":
    "A response used to deliver a requested portion of a file, supporting video seeking.",
};

export function getTechnologyDescription(name) {
  return technologyDescriptions[name] || null;
}
