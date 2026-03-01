function unstableOperation() {
  if (Math.random() < 0.5) {
    throw new Error("Random failure")
  }
  return "Success"
}

function testFunc(fn) {
  try {
    const result = fn()
    return 0;
  }
  catch(err) {
    return -1
  }
}

function callWithRetry(fn, maxRetry) {
  let attempt = 0;
  let error = null;
  while (attempt < maxRetry) {
    try {
      let result = fn();
      if (result === 0) return result;
    }
    catch(err) {
      console.log(`Failed with error: ${err}`)
      attempt++;
      error = err;
    }
  }

  throw error;
}


const tries = {
  success: 0,
  failure: 0,
  unknown: 0
}

function callTestFunc(fn, count) {
  for (let i = 0; i < 10; i++) {
    const testResult = testFunc(fn);
    if (testResult == 0) {
      tries.success++
    }
    else if (testResult == -1) {
      tries.failure++
    }
    else {
      tries.unknown++
    }
  }
  console.log(tries)
}

function resetTries() {
  tries.success = 0
  tries.failure = 0
  tries.unknown = 0
}

// callTestFunc(unstableOperation, 10)
// resetTries()
// callTestFunc(unstableOperation, 10)
// resetTries()


callWithRetry(unstableOperation, 3)
