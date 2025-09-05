# MedGen - Medical AI Chatbot Platform

A comprehensive full-stack medical AI fine-tuned chatbot platform that helps patients understand complex medical summaries and provides educational resources. The platform features user authentication, an intelligent chatbot powered by LLaMA models, and a knowledge hub with medical articles.

## 🏗️ Architecture

MedGen is built with a modern three-tier architecture:

- **Frontend**: React.js with Vanilla CSS
- **Authentication Service**: Node.js+Express.js+PostgreSQL
- **AI Backend**: FastAPI with Python, Hugging Face Transformers, TRL, PEFT, LoRA, DataSets, Uvicorn

## 🚀 Features

### Core Features
- **AI-Powered Medical Chatbot**: Intelligent responses to medical queries using LLaMA models
- **User Authentication**: Secure registration and login system
- **Knowledge Hub**: Educational medical articles and resources
- **Chat History**: Persistent chat interactions stored in database
- **Responsive Design**: Modern, mobile-friendly interface

### Authentication Features
- User registration and login
- Session management with localStorage
- Protected routes and features
- In-chat authentication prompts

### AI Features
- **Model Support**: LLaMA-2-7B-Chat and TinyLlama fallback (Model can be changed to the one which is to be fine-tuned on the dataset and input by the user)
- **SFT Fine-Tuning**: Supervised Fine-Tuning capability for custom medical data
- **Custom Training**: Model can be fine-tuned on provided medical datasets
- **Smart Fallbacks**: Automatic model switching for compatibility
- **Context-Aware Responses**: Medical-focused conversation handling
- **Database Logging**: All interactions saved for analysis

## 📁 Project Structure

```
medgen/
├── frontend/                 # React.js frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/          # Main application pages
│   │   ├── styles/         # CSS stylesheets
│   │   └── routes/         # Routing configuration
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── auth/                   # Node.js authentication service
│   ├── controllers/        # Authentication logic
│   ├── routes/            # API routes
│   ├── db/                # Database configuration
│   └── package.json       # Auth service dependencies
├── backend/               # FastAPI AI backend
│   ├── app/
│   │   ├── models/        # AI model loading and generation
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Business logic
│   │   ├── schemas/       # Data validation schemas
│   │   └── utils/         # Utility functions and database
│   ├── main.py           # FastAPI application entry point
│   ├── train.py          # SFT fine-tuning script for custom training
│   └── requirements.txt  # Python dependencies
└── README.md            # This file
```

## 🛠️ Technology Stack

### Frontend
- **React 19**: Modern React with hooks and functional components
- **React Router DOM**: Client-side routing
- **CSS3**: Modern styling with flexbox and grid layouts
- **Local Storage**: Session management

### Authentication Service
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **PostgreSQL**: Relational database
- **CORS**: Cross-origin resource sharing
- **Body Parser**: Request parsing middleware

### AI Backend
- **FastAPI**: Modern Python web framework
- **Hugging Face Transformers**: AI model library
- **PyTorch**: Deep learning framework
- **LLaMA Models**: Large language models for medical conversations
- **PostgreSQL**: Chat interaction storage
- **Uvicorn**: ASGI server

## 📋 Prerequisites

Before running the application, ensure you have:

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **PostgreSQL** (v12 or higher)
- **Git** (for cloning the repository)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SakshamTalwar12/MedGen.git
cd MedGen
```

### 2. Database Setup

Create a PostgreSQL database and run the following SQL commands:

```sql
-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create chat_interactions table
CREATE TABLE chat_interactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    prompt TEXT NOT NULL,
    reply TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Environment Configuration

#### Authentication Service (.env in auth/ directory)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=medgen_db
```

#### AI Backend (Environment Variables)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=medgen_db
USE_CUDA=1  # Set to 0 for CPU-only mode
```

### 4. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Authentication Service
```bash
cd auth
npm install
```

#### AI Backend
```bash
cd backend
pip install -r requirements.txt
```

## 🚀 Running the Application

### Start All Services

You'll need to run three services simultaneously. Open three terminal windows:

#### Terminal 1: Authentication Service
```bash
cd auth
npm start
```
Service runs on: http://localhost:5000

#### Terminal 2: AI Backend
```bash
cd backend
python main.py
```
Service runs on: http://localhost:8000

#### Terminal 3: Frontend
```bash
cd frontend
npm start
```
Application runs on: http://localhost:3000

### Access the Application

Open your browser and navigate to: **http://localhost:3000**

## 🎯 Usage Guide

### 1. User Registration/Login
- Navigate to the Login page
- Create a new account or login with existing credentials
- Authentication is required for chatbot access

### 2. Using the Chatbot
- Go to the Chat page
- Type your medical questions or concerns
- The AI will provide helpful, contextual responses
- All conversations are saved to the database

### 3. Knowledge Hub
- Browse educational medical articles
- Click "Read Article" to view full content
- No authentication required for reading articles

### 4. Navigation
- Use the navbar to switch between pages
- Settings page for user preferences
- About page for application information

## 🔧 Configuration Options

### AI Model Configuration

The application supports multiple AI models with automatic fallback:

1. **Primary Model**: `meta-llama/Llama-2-7b-chat-hf` or `aboonaji/llama2finetune-v2`
2. **Fallback Model**: `TinyLlama/TinyLlama-1.1B-Chat-v1.0`

### Fine-Tuning & Training

#### SFT (Supervised Fine-Tuning) Capabilities
- **Custom Medical Data**: The model can be fine-tuned on your specific medical datasets
- **Training Script**: Use `backend/train.py` for custom fine-tuning
- **Data Format**: Supports medical conversation pairs and Q&A datasets
- **Model Adaptation**: Fine-tune the base LLaMA model for specialized medical knowledge

#### Training Process
1. **Data Preparation**: Format your medical data as conversation pairs
2. **Training Configuration**: Adjust hyperparameters in the training script
3. **Model Fine-Tuning**: Run the training process with your custom dataset
4. **Model Integration**: Replace the base model with your fine-tuned version

#### Example Training Data Format
```json
{
  "conversations": [
    {
      "input": "What are the symptoms of diabetes?",
      "output": "Common symptoms of diabetes include increased thirst, frequent urination, extreme fatigue, blurred vision, and slow-healing sores."
    }
  ]
}
```

### Performance Tuning

- **CUDA Support**: Enable GPU acceleration by setting `USE_CUDA=1`
- **Response Length**: Adjust `max_length` parameter in model configuration
- **Memory Optimization**: Automatic quantization for lower memory usage

## 🐛 Troubleshooting

### Common Issues

#### 1. Authentication Service Not Starting
- Check PostgreSQL connection settings
- Verify database exists and tables are created
- Ensure all dependencies are installed

#### 2. AI Backend Errors
- Install required Python packages: `pip install -r requirements.txt`
- For Windows users, install `psycopg[binary]` for PostgreSQL support
- Check CUDA availability for GPU acceleration

#### 3. Frontend Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check React version compatibility
- Verify all environment variables are set

#### 4. Database Connection Issues
- Verify PostgreSQL is running
- Check connection credentials
- Ensure database and tables exist

### Performance Issues

- **Slow AI Responses**: Consider using GPU acceleration or smaller models
- **Memory Issues**: Reduce model size or enable quantization
- **Database Slowdown**: Optimize queries and add indexes

## 🔒 Security Considerations

- Passwords are stored in plaintext (consider implementing hashing)
- CORS is configured for development (restrict in production)
- Database credentials should be secured
- Consider implementing JWT tokens for enhanced security

## 🚀 Deployment

### Production Deployment

1. **Environment Variables**: Set production database credentials
2. **Security**: Implement proper password hashing and JWT tokens
3. **CORS**: Restrict origins to production domains
4. **Database**: Use production PostgreSQL instance
5. **Monitoring**: Add logging and error tracking

### Docker Deployment (Optional)

Consider containerizing the application for easier deployment:

```dockerfile
# Example Dockerfile for backend
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Saksham Talwar** - Initial work and development

## 🙏 Acknowledgments

- Hugging Face for providing the transformer models
- FastAPI for the excellent Python web framework
- React team for the frontend framework
- PostgreSQL community for the robust database system

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the application logs for error details

---

**Note**: This application is for educational and informational purposes. It should not replace professional medical advice. Always consult with healthcare professionals for medical concerns.
