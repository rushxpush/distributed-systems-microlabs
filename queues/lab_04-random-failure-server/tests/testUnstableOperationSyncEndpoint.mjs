import { clientCallUnstableOperationSyncEndpoint } from "./clientCallUnstableOperationSyncEndpoint.mjs";

async function testUnstableOperationSyncEndpoint() {
  const clients = Array.from({ length: 5000 }, () => clientCallUnstableOperationSyncEndpoint());

  try {
    const results = await Promise.allSettled(clients);
    console.log(results);
  }
  catch(err) {
    console.error(err);
  }
}

const start = performance.now();
await testUnstableOperationSyncEndpoint();
const end = performance.now();
const duration = end - start;
console.log('Sync duration: ', duration);