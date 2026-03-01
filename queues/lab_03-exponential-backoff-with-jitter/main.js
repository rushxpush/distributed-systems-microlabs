function unstableOperation() {
  if (Math.random() < 0.2) {
    return 0;
  }
  else {
    // return -1;
    throw new Error("Random error occurred!");
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function retryWithBackoff(fn, maxRetries) {
  let attempt = 1;

  while (attempt <= maxRetries) {
    try {
      console.log(`Attempt ${attempt}`)
      let result = fn();
      console.log("Success!")
      return result;
    }
    catch(err) {
      console.log(`Failed ${err}`)

      attempt++;

      if (attempt > maxRetries) {
        throw err;
      }

      const baseDelay = 100 * 2 ** attempt
      const jitter = Math.random() * 100;
      const delay = baseDelay + jitter;
      console.log(`Awaiting ${delay}ms`)
      await sleep(delay)
    }
  }
}

retryWithBackoff(unstableOperation, 3)