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

	const estimate = 4 * insideCircle / samples;
	console.log("Estimation error:", Math.abs(Math.PI - estimate));
	return estimate;
}

const readline = require("node:readline");

const prompt = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
});

prompt.question("Enter the number of samples: ", (answer) => {
	try {
		console.log(estimatePi(Number(answer)));
	} catch (error) {
		console.error(error.message);
		process.exitCode = 1;
	} finally {
		prompt.close();
	}
});
