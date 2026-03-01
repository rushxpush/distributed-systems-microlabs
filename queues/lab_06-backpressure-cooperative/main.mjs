const queue = [];
const MAX_QUEUE_SIZE = 10;

function printQueue() {
  let queueArrCopy =  [...queue];
  queueArrCopy.unshift("[");
  queueArrCopy.push("]");

  let queueString = queueArrCopy.join(" ");
  console.log(queueString);

}

function producer(data) {
  queue.unshift(data);
}

function consumer() {
  let data = queue.pop();

  if (!data) return;
}

let counter = 0;

setInterval(() => {
  if (queue.length > MAX_QUEUE_SIZE - 1) {
    console.log('⚠ Backpressure! Awaiting to send new data...');
  }
  else {
    producer(counter++);
  }
  printQueue();
}, 300);

setInterval(() => {
  consumer();
}, 500);