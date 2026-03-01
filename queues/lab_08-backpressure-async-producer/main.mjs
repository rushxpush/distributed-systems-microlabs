const queue = [];
const MAX_QUEUE_SIZE = 10;

function printQueue() {
  let queueArrCopy =  [];
  console.log()
  for (let i = 0; i < queue.length; i++) {
    queueArrCopy.push(queue[i].data);
  }
  queueArrCopy.unshift("[");
  queueArrCopy.push("]");

  let queueString = queueArrCopy.join(" ");
  console.log(queueString);

}

let attempt = 0;
let latencyList = [];

async function producer() {
  try {
    if (counter >= 20) {
      await calculateAverageLatency();
      return;
    } 
    const data = counter;

    const producedAt = performance.now();
    await sendDataToQueue(data, producedAt);
    counter++;
    attempt = 0;
    printQueue();
    producer();
  }
  catch(err) {
    if (err.message === 'Queue full') {
      attempt++;
      console.log(`⚠ Backpressure! Queue is full. Attempt ${attempt} `)
      console.log('timestamp: ', new Date());
      setTimeout(() => {
        producer()
      }, 600);
    }
  }

}

async function sendDataToQueue(data, producedAt) {
  if (queue.length > MAX_QUEUE_SIZE - 1) {
    throw new Error("Queue full");
  }
  else {
    queue.unshift({
      data: data,
      producedAt: producedAt
    });
  }
}

async function calculateAverageLatency() {
  let latencySum = 0;
  const listLength = latencyList.length;
  let latencyMin = 0;
  let latencyMax = 0;

  for (let i = 0; i < latencyList.length; i++) {
    if (i === 0) {
      latencyMax = latencyList[i];
      latencyMin = latencyMax;
    }
    else if (latencyList[i] > latencyMax) { latencyMax = latencyList[i] }
    else if (latencyList[i] < latencyMin) { latencyMin = latencyList[i] }

    latencySum += latencyList[i];
  }

  const latencyAverage = latencySum / listLength;
  console.log('---------------   Latency ---------------');
  console.log("Latency Average: ", latencyAverage);
  console.log("Latency Min:     ", latencyMin);
  console.log("Latency Max:     ", latencyMax);
  return;
}

function consumer() {
  let response = queue.pop();

  if (!response) return;

  let consumedAt = performance.now();
  let producedAt = response.producedAt;
  let latency = consumedAt - producedAt;
  latencyList.push(latency);
}

let counter = 0;

producer()

setInterval(() => {
  consumer();
}, 500);