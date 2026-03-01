import { memoryUsage } from 'node:process';

const queue = [];

function printQueue() {
  let queueArrCopy =  [...queue];
  queueArrCopy.unshift("[");
  queueArrCopy.push("]");

  let queueString = queueArrCopy.join(" ");
  console.log(queueString);
}

function printMemoryUsage() {
  const usedHeap = memoryUsage().heapUsed;
  console.log(`usedHeap: ${usedHeap / 1024 / 1024} MB`)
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
  consumer();
}, 1000);

setInterval(() => {
  producer(counter++);
  // printQueue();
  console.log('queue size: ', queue.length)
  printMemoryUsage()
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);

setInterval(() => {
  producer(counter++);
}, 20);
