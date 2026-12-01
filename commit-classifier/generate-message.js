
const { execFileSync } = require("child_process");
const path = require("path");
const readline = require("readline");

function generateCommitMessage() {
    try {
        const diff = execFileSync(
            "git",
            ["diff", "--cached"],
            { encoding: "utf8" }
        );

        const files = execFileSync(
            "git",
            ["diff", "--cached", "--name-only"],
            { encoding: "utf8" }
        ).trim();

        if (!diff || !files) {
            console.log("No staged changes found.");
            return;
        }

        const content = (files + "\n" + diff).toLowerCase();

        let prefix = "whack";
        let description = "add new functionality";

        if (/test|spec|assert|describe\(|it\(/.test(content)) {
            prefix = "checkpoint";
            description = "add test and validation cases";
        }
        else if (/readme|documentation|\.md$|\.txt$/.test(content)) {
            prefix = "scribble";
            description = "update project documentation";
        }
        else if (/machine learning|prediction|model|tensorflow|pytorch|llm|openai/.test(content)) {
            prefix = "brainwave";
            description = "implement AI-based functionality";
        }
        else if (/fix|bug|error|exception|validation/.test(content)) {
            prefix = "unbreak";
            description = "fix input validation and error handling";
        }
        else if (/\.css$|\.scss$|\.html$|color|layout|button|styling/.test(content)) {
            prefix = "polish";
            description = "improve user interface and styling";
        }
        else if (/optimize|performance|cache|faster/.test(content)) {
            prefix = "tune";
            description = "improve application performance";
        }
        else if (/refactor|restructure|architecture/.test(content)) {
            prefix = "blueprint";
            description = "improve project structure";
        }
        else if (/experiment|prototype|proof of concept/.test(content)) {
            prefix = "experiment";
            description = "add experimental functionality";
        }
        else {
            const fileName = path.basename(files.split("\n")[0]);
            const featureName = fileName.replace(/\.[^/.]+$/, "");
            description = `add ${featureName.replace(/[-_]/g, " ")} functionality`;
        }

        let message = `${prefix}: ${description}`;

        console.log("\n================================");
        console.log("   wHACKiest Commit Generator");
        console.log("================================");

        console.log("\nSuggested commit message:");
        console.log(message);

        console.log("\nFiles included:");
        files.split("\n").forEach(file => console.log("- " + file));

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question("\nChoose an option (yes / edit / no): ", (answer) => {

            if (answer.toLowerCase() === "edit") {
                rl.question("\nEnter your new commit message: ", (editedMessage) => {
                    message = editedMessage.trim();

                    if (!message) {
                        console.log("Empty message. Commit cancelled.");
                        rl.close();
                        return;
                    }

                    console.log("\nUpdated message:", message);
                    askForApproval(message, rl);
                });
                return;
            }

            if (answer.toLowerCase() === "yes") {
                askForApproval(message, rl);
            }
            else {
                console.log("\nCommit message rejected. No commit created.");
                rl.close();
            }
        });

    } catch (error) {
        console.log("Unable to generate commit message.");
        console.log(error.message);
    }
}

function askForApproval(message, rl) {
    rl.question("\nApprove this commit message? (yes/no): ", (answer) => {

        if (answer.toLowerCase() === "yes") {
            console.log("\nCommit message approved!");
            console.log("Suggested message: " + message);
            console.log("You can now use this message in your Git commit.");
        }
        else {
            console.log("\nCommit cancelled.");
            process.exitCode = 1;
        }

        rl.close();
    });
}
generateCommitMessage();
