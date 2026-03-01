async function unstableOperationSync(instabilityLevel = 0.5) {
  if (Math.random() < instabilityLevel) {
    throw new Error("Random Error: UnstableOperationSync")
  }
  else {
    let sum = 0
    for (let i = 0; i < 10000000; i++) {
      sum += i; // Blocks thread
    }
    return "Success: UnstableOperationSync";
  }
}

async function unstableOperationAsync(stabilityLevel = 0.9) {
  if (Math.random() < stabilityLevel) {
    throw new Error("Random Error: UnstableOperationAsync")
  }
  else {
    await new Promise(resolve => setTimetout(resolve, 100));
    return "Sucess: UnstableOperationAsync";
  }
}

export { unstableOperationSync, unstableOperationAsync };