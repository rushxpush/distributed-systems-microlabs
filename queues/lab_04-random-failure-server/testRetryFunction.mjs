import { retryFunction } from "./retryFunction.mjs";
import { unstableOperationSync } from "./unstableFunctions.mjs";

const result = await retryFunction(unstableOperationSync, 0.5, 3, true);
console.log("Final result:", result);