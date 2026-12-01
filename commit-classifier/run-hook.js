const { execFileSync } = require("child_process");
const path = require("path");

console.log("\nStarting wHACKiest Commit Analysis...\n");

try {
    execFileSync(
        process.execPath,
        [path.join(__dirname, "analyze.js")],
        { stdio: "inherit" }
    );

    execFileSync(
        process.execPath,
        [path.join(__dirname, "classify.js")],
        { stdio: "inherit" }
    );

    execFileSync(
        process.execPath,
        [path.join(__dirname, "generate-message.js")],
        { stdio: "inherit" }
    );

} catch (error) {
    console.log("\nCommit analysis failed.");
    process.exit(1);
}