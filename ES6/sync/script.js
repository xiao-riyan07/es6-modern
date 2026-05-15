// =====================================
// STEP 1: SYNCHRONOUS EXECUTION
// =====================================

console.log("=== STEP 1: SYNC ===");
console.log("A");
console.log("B");
console.log("C");
// Expected: A → B → C

// =====================================
// STEP 2: setTimeout (MACROTASK)
// =====================================

console.log("\n=== STEP 2: setTimeout ===");

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");

// Expected: Start → End → Timeout

// =====================================
// STEP 3: PROMISE (MICROTASK)
// =====================================

console.log("\n=== STEP 3: Promise ===");

console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

// Expected: Start → End → Promise

// =====================================
// STEP 4: MICRO vs MACRO
// =====================================

console.log("\n=== STEP 4: Micro vs Macro ===");

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

// Expected: Start → End → Promise → Timeout

// =====================================
// STEP 5: ASYNC / AWAIT
// =====================================

console.log("\n=== STEP 5: Async/Await ===");

async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}

console.log("3");
test();
console.log("4");

// Expected: 3 → 1 → 4 → 2

// =====================================
// STEP 6: ADVANCED FLOW
// =====================================

console.log("\n=== STEP 6: Advanced ===");

console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");

// Expected: A → D → C → B
