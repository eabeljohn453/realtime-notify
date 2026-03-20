# 🚀 Realtime Notify

A real-time notification system built using **Node.js, Socket.IO, Redis, and React/Next.js**.
This project demonstrates how to send and receive instant notifications across clients using WebSockets.

---

## 📌 Features

* ⚡ Real-time notifications using **Socket.IO**
* 🔄 Persistent storage with **Redis (Upstash)**
* 🌐 REST API to fetch previous notifications
* 🔌 WebSocket connection handling
* 🧠 Efficient state management using React hooks
* 📦 Clean and scalable architecture

---

## 🛠️ Tech Stack

### Frontend

* React / Next.js
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO

### Database

* Upstash Redis

---

## 📁 Project Structure

```
realtime-notify/
│
├── server/             # Backend (Node.js + Express + Socket.IO)
│   ├── server.js
│   ├── routes/
│   └── config/
│
├── client/             # Frontend (React / Next.js)
│   ├── components/
│   ├── pages/
│   └── hooks/
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/realtime-notify.git
cd realtime-notify
```

---

### 2️⃣ Install dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd client
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the **server folder**:

```env
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token
PORT=5000
```

---

### 4️⃣ Run the project

#### Start backend

```bash
cd server
npm run dev
```

#### Start frontend

```bash
cd client
npm run dev
```

---

## 🔌 API Endpoints

### Get Notifications

```
GET /notifications
```

### Send Notification (example)

```
POST /notify
```

---

## 🔁 How It Works

1. Client connects to the server via **Socket.IO**
2. Server listens for incoming events
3. Notifications are stored in **Redis**
4. Server emits events to all connected clients
5. Clients receive updates instantly without refresh

---

## 📸 Example Flow

* User triggers an event (e.g., new message)
* Server receives it
* Saves to Redis
* Emits notification to all clients
* UI updates in real-time ⚡

---

## 🚀 Future Improvements

* 🔐 Authentication (JWT)
* 🧑‍🤝‍🧑 User-specific notifications
* 📱 Push notifications
* 🗂️ Notification categories
* 📊 Admin dashboard

---

## 🤝 Contributing

Feel free to fork this repo and submit pull requests!

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Eabel John**
Full Stack Developer

---
