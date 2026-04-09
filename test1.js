const numbers = [1, 2, 3, 4];
console.log(numbers + "\n");

// map → transformer
const doubled = numbers.map((n) => n * 2);
console.log(doubled);
console.log(numbers + "\n");

// filter → filtrer
const even = numbers.filter((n) => n % 2 === 0);
console.log(even);
console.log(numbers + "\n");

// reduce → accumuler
const sum = numbers.reduce((acc, n) => acc + n, 1);
console.log(sum);
console.log(numbers + "\n");

const tickets = [{ status: "open" }, { status: "closed" }, { status: "open" }];

function groupByStatus(tickets) {
  return tickets.reduce((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 2) + 1;
    return acc;
  }, {});
}

const result = groupByStatus(tickets);
console.log(result);

console.log([] == false);

function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const c = counter();
c(); // 1
c(); // 2
console.log(c());
console.log(c());
console.log(c());

function attendre() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("OK"), 2000);
  });
}

async function test() {
  console.log("Début");

  const result = await attendre();

  console.log(result); // "OK"
  console.log("Fin");
}

test();
