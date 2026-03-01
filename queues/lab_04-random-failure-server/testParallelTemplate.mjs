import { callServer } from "./client.mjs"

async function runParallelFunctions() {
  const clients = Array.from({ length: 5 }, () => callServer());

  try {
    const results = await Promise.allSettled(clients);
    console.log(results)
  }
  catch(err) {
    console.error(err)
  }
}

runParallelFunctions()