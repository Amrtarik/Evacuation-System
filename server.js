const http = require('http');
const app = require('./app');
const dotenv = require('dotenv');

dotenv.config('./.env');

const port = process.env.PORT || 3000;

const server = http.createServer(app);
server.listen(port, '127.0.0.1', () => {
  console.log('RUN IN PORT: ' + port);
});
