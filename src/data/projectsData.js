export const projectsData = [
  {
    id: "easymart-multivendor",
    title: "EasyMart — Multi-Vendor E-Commerce Marketplace",
    category: "Full Stack",
    shortDesc: "A full-stack multi-vendor e-commerce marketplace supporting buyers, vendors, and administrators with separate workflows and role-based access.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    technologies: [
      "React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary"
    ],
    features: [
      "Full-stack multi-vendor marketplace supporting buyers, vendors, and administrators",
      "Product catalog, shopping cart, checkout, order management, and role-based authentication",
      "Cloudinary integration for secure product image uploads and optimized media delivery",
      "Redux Toolkit state management for scalable frontend architecture",
      "RESTful APIs for users, products, carts, orders, and inventory management",
      "Responsive UI optimized for desktop and mobile devices"
    ],
    overview: "EasyMart is an enterprise-grade multi-vendor marketplace built with the MERN stack. It empowers independent sellers to manage inventory and orders while providing buyers a seamless checkout experience.",
    problem: "Traditional single-seller e-commerce applications lack merchant isolation, vendor-level order tracking, and dynamic media management.",
    solution: "Engineered scalable RESTful API routes with JWT RBAC, backend-side order splitting, and Redux Toolkit state slices for modular frontend handling.",
    frontendArch: "React.js with Redux Toolkit for cart & user sessions, Tailwind CSS, Axios for backend API calls.",
    backendArch: "Node.js + Express.js in MVC pattern, JWT auth middleware, Cloudinary integration, Bcrypt security.",
    databaseArch: "MongoDB with Mongoose ORM data modeling linking Users, Vendors, Carts, and Orders.",
    apiEndpoints: [
      { method: "POST", route: "/api/v1/auth/login", desc: "Issues JWT Cookie & user session role" },
      { method: "POST", route: "/api/v1/products/upload", desc: "Uploads images to Cloudinary & creates product entry" },
      { method: "POST", route: "/api/v1/orders/checkout", desc: "Processes order cart & distributes vendor commissions" }
    ],
    mongooseSchema: `// EasyMart Product Schema
const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  price: { type: Number, required: true },
  images: [{ type: String }],
  stock: { type: Number, default: 0 }
}, { timestamps: true });`,
    liveDemo: "#",
    github: "https://github.com/Binish-dotcom"
  },
  {
    id: "student-teacher-system",
    title: "Student & Teacher Management System",
    category: "Full Stack",
    shortDesc: "A complete academic management platform designed to connect students, teachers, and administrators through a digital portal.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80",
    technologies: [
      "React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt", "Nodemailer", "Socket.io"
    ],
    features: [
      "Academic management platform for students, teachers, and administrators",
      "Secure JWT authentication with Bcrypt password hashing and role-based authorization",
      "Nodemailer integration for automated email notifications",
      "Socket.io implementation for real-time communication and instant announcements",
      "Responsive dashboards for attendance, academic records, assignments, and grades"
    ],
    overview: "Built a centralized academic workflow portal where teachers manage courses, track attendance, and issue grades while students submit homework and receive live notifications.",
    problem: "Academic communication and assignment submissions often get fragmented across disjointed channels.",
    solution: "Constructed a centralized MERN web portal equipped with Socket.io real-time web sockets and Nodemailer automated email alerts.",
    frontendArch: "React.js role-protected dashboards with dynamic route rendering.",
    backendArch: "Express.js REST APIs with Bcrypt security, role validation middleware, and Socket.io event emitters.",
    databaseArch: "MongoDB database storing Users, Assignments, Attendance Records, and Announcements.",
    apiEndpoints: [
      { method: "POST", route: "/api/v1/auth/register", desc: "Registers student/teacher with hashed password" },
      { method: "POST", route: "/api/v1/assignments/submit", desc: "Handles homework file submission & sends teacher alert" }
    ],
    mongooseSchema: `// Academic Assignment Schema
const AssignmentSchema = new mongoose.Schema({
  course: { type: String, required: true },
  title: { type: String, required: true },
  dueDate: { type: Date, required: true },
  submissions: [{ student: String, fileUrl: String, grade: Number }]
});`,
    liveDemo: "#",
    github: "https://github.com/Binish-dotcom"
  },
  {
    id: "natra-silk-ecommerce",
    title: "Natra Silk — Full Stack E-Commerce Website",
    category: "Full Stack",
    shortDesc: "A premium silk product e-commerce web application with modern responsive UI/UX and product management.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    technologies: [
      "React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"
    ],
    features: [
      "Premium silk product e-commerce website with modern UI/UX",
      "Responsive frontend components built using React.js and Tailwind CSS",
      "Backend RESTful APIs for products, customer inquiries, and order management",
      "Dynamic product filtering and smooth catalog navigation for enhanced UX"
    ],
    overview: "Natra Silk is an elegant e-commerce platform crafted to display luxury silk garments and haircare products with high performance and smooth responsiveness.",
    problem: "Luxury e-commerce stores demand instant visual responsiveness and smooth search filtering without page reloads.",
    solution: "Designed a clean frontend UI powered by React.js and Tailwind CSS coupled with Node.js and MongoDB REST APIs.",
    frontendArch: "React.js component-driven design with Tailwind CSS styling and search filter hooks.",
    backendArch: "Express.js REST API serving catalog data and managing customer inquiry submissions.",
    databaseArch: "MongoDB document collection for luxury products and customer inquiries.",
    apiEndpoints: [
      { method: "GET", route: "/api/v1/silk/products", desc: "Fetches silk product catalog with category filters" },
      { method: "POST", route: "/api/v1/silk/inquiry", desc: "Submits customer order inquiry to backend" }
    ],
    mongooseSchema: `// Natra Silk Product Schema
const SilkProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  inStock: { type: Boolean, default: true }
});`,
    liveDemo: "#",
    github: "https://github.com/Binish-dotcom"
  }
];
