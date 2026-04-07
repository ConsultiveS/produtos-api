import { app } from './src/app';

const port = Number(process.env.PORT ?? 3000);

app.listen(port);

console.log(`🚀 Fake Products API running at http://localhost:${port}`);
console.log(`📘 Scalar docs (Mars): http://localhost:${port}/docs`);
console.log(`📄 OpenAPI JSON: http://localhost:${port}/docs/json`);
