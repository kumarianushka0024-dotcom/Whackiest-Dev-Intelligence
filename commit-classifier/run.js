const { execFileSync } = require("child_process");
const path = require("path");

const scripts = [
    "analyze.js",
    "classify.js",
    "generate-message.js"
];

console.log("\n==================================");
console.log("   wHACKiest Dev Intelligence");
console.log("==================================");

for (const script of scripts) {

    console.log(`\nRunning ${script}...\n`);

    try {
        execFileSync(
            process.execPath,
            [path.join(__dirname, script)],
            { stdio: "inherit" }
        );

    } catch (error) {
        console.log(`Error while running ${script}`);
        process.exit(1);
    }
}

console.log("\n==================================");
console.log("   Analysis completed!");
console.log("==================================");