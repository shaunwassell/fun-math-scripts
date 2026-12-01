function estimatePi(samples = 100000) {
	if (!Number.isInteger(samples) || samples <= 0) {
		throw new RangeError("samples must be a positive integer");
	}

	let insideCircle = 0;
	for (let i = 0; i < samples; i++) {
		const x = Math.random();
		const y = Math.random();
		if (x * x + y * y <= 1) insideCircle++;
	}

	return 4 * insideCircle / samples;
}

// Example 1: Estimate pi with the default number of samples.
console.log(`Estimate with defaults: ${estimatePi()}`);

// Example 2: Use 10,000 samples.
console.log(`Estimate with 10,000 samples: ${estimatePi(10000)}`);

// Example 3: Use 1 million samples for a potentially more accurate estimate.
console.log(`Estimate with 1,000,000 samples: ${estimatePi(1000000)}`);

console.log(Math.PI); // Display the actual value of pi for comparison
