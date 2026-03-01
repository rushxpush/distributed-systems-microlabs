import { clientCallUnstableOperationAsyncEndpoint } from "./clientCallUnstableOperationAsyncEndpoint.mjs";

async function testUnstableOperationASyncEndpoint() {
  const clients = Array.from({ length: 5000 }, () => clientCallUnstableOperationAsyncEndpoint());

  try {
    const results = await Promise.allSettled(clients);
    console.log(results);
  }
  catch(err) {
    console.error(err);
  }
}


const start = performance.now();
await testUnstableOperationASyncEndpoint();
const end = performance.now();
const duration = end - start;
console.log('Async duration: ', duration);