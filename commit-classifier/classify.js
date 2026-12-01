
const { execFileSync } = require("child_process");
const { classifyChanges } = require("./classifier-core");

function runClassifier() {
    try {
        const files = execFileSync(
            "git",
            ["diff", "--cached", "--name-only"],
            { encoding: "utf8" }
        ).trim();

        const diff = execFileSync(
            "git",
            ["diff", "--cached", "--unified=0"],
            { encoding: "utf8" }
        );

        if (!files || !diff) {
            console.log("No staged changes found.");
            process.exitCode = 1;
            return;
        }

        const result = classifyChanges(files, diff);

        console.log("\n================================");
        console.log("   wHACKiest Commit Classifier");
        console.log("================================");

        console.log("\nDetected category:", result.category);
        console.log("Classification score:", result.score);

        if (
            result.secondScore > 0 &&
            result.score - result.secondScore <= 2
        ) {
            console.log("\nWarning: Changes may belong to multiple categories.");
            console.log("Other possible category:", result.secondCategory);
            console.log("Developer review is recommended.");
        }

        if (result.category === null) {
            console.log("\nUnable to confidently classify these changes.");
            console.log("Developer review is required.");
        } else {
            console.log("\nSuggested commit prefix:");
            console.log(result.category + ":");
        }

    } catch (error) {
        console.log("Unable to classify changes.");
        console.log(error.message);
        process.exitCode = 1;
    }
}

runClassifier();
