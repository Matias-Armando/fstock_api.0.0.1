// import express from 'express';
// const app = express();
// const SECRET_KEY = 'your_jwt_secret_key';
// import jwt from 'jsonwebtoken';
// app.use(express.json());

// const users = [
//   { id: 1, username: 'user1', password: 'pass1', role: 'admin' },
//   { id: 2, username: 'user2', password: 'pass2', role: 'user' },
// ];

// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });


// app.post('/login', (req, res) => {
//     const { username, password } = req.body;
//     const user = users.find(u => u.username === username && u.password === password);

//     if (user) {
//         const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
//         res.status(201).json({ message:  token });
//     } else {
//         res.status(401).json({ message: 'Invalid credentials' });
//     }
// }
// );


// const authenticateToken = (req, res, next) => {
//     const token = req.headers['authorization'];

//     if(!token) return res.status(403).json({message: 'token nao fornecido!'});
//     jwt.verify(token, SECRET_KEY, (err, user) => {
//         if(err)  return res.status(403).json({message: 'token invalido'})
//             req.user = user;
//             next();
//     })
// }
 
// app.get('/protected', authenticateToken, (req, res) => {
//     res.status(200).json({message: ' bem vindo a rota autenticada!'})
// })



// app.get("/admin", authenticateToken, (req, res) => {

// if(req.user.role !== 'admin'){

// res.status(403).json({message: 'accesso negado'})
// }
//   res.status(200).json({ message: " seja bem vindo a area administrativa" });
// });


