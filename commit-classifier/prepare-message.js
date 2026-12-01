const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { classifyChanges } = require("./classifier-core");

function prepareMessage() {
    try {
        const messageFile = process.argv[2];

        if (!messageFile) {
            throw new Error("Commit message file not found.");
        }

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
            throw new Error("No staged changes found.");
        }

        const result = classifyChanges(files, diff);

        const descriptions = {
            whack: "add new functionality",
            unbreak: "fix application issues",
            polish: "improve user interface",
            brainwave: "implement AI functionality",
            experiment: "add experimental functionality",
            blueprint: "improve project structure",
            scribble: "update project documentation",
            tune: "improve application performance",
            checkpoint: "add tests and validation"
        };

        const firstFile = path.basename(files.split("\n")[0]);
        const featureName = firstFile.replace(/\.[^/.]+$/, "")
            .replace(/[-_]/g, " ");

        const description = result.score === 0
            ? `update ${featureName}`
            : descriptions[result.category];

        const message = `${result.category}: ${description}`;

        fs.writeFileSync(messageFile, message + "\n", "utf8");

        console.log("\n================================");
        console.log("   wHACKiest Commit Generator");
        console.log("================================");

        console.log("\nSuggested commit message:");
        console.log(message);
        console.log("\nMessage added to Git's commit editor.");

    } catch (error) {
        console.error("Unable to prepare commit message:");
        console.error(error.message);
        process.exitCode = 1;
    }
}

prepareMessage();