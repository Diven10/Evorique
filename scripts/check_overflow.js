// Quick DOM width checker
import http from 'http';

http.get('http://localhost:4173/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('HTML fetched, length:', data.length);
  });
});
