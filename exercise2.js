for (let i = 1; i <= 20; i++) {
  if (i === 17) { break; }        // stop the whole loop
  if (i % 3 === 0) { continue; }  // skip 3, 6, 9, 12, 15
  console.log(i);
}