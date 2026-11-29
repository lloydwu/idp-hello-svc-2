const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'idp-hello-svc-2' }));
app.get('/', (req, res) => res.json({ service: 'idp-hello-svc-2', description: 'hello service 2 from idp' }));

app.listen(PORT, () => console.log(`idp-hello-svc-2 running on port ${PORT}`));
