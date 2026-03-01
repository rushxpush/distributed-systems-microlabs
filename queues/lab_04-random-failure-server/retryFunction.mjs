import { sleep } from "./timerFunction.mjs";
import { unstableOperationSync } from "./unstableFunctions.mjs";

async function retryFunction(fn, fnArgs, maxRetries = 3, isJitterEnabled = true) {
  let attempt = 0;

  while(attempt <= maxRetries) {
    console.log(`attempt: ${attempt}`);

    try {
      const result = fn(fnArgs);
      console.log("Attempt Successful");

      return result;
    }
    catch(err) {
      console.log("Error: ", err)

      attempt++;

      if (attempt > maxRetries) {
        throw err;
      }

      // 
      let baseDelay = 100 * attempt ** 2
      let jitter = isJitterEnabled ? Math.random() * 100 : 0;
      let delay = baseDelay + jitter

      await sleep(delay);

    }
  }
}

export { retryFunction };