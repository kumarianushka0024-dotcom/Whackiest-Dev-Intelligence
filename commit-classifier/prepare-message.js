const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const readline = require("readline");

function prepareMessage() {
    try {
        const messageFile = process.argv[2];

        if (!messageFile) {
            throw new Error("Git commit message file was not provided.");
        }

        const files = execFileSync(
            "git",
            ["diff", "--cached", "--name-only"],
            { encoding: "utf8" }
        ).trim();

        const diff = execFileSync(
            "git",
            ["diff", "--cached"],
            { encoding: "utf8" }
        );

        if (!files || !diff) {
            console.log("No staged changes found.");
            process.exitCode = 1;
            return;
        }

        const content = (files + "\n" + diff).toLowerCase();

        let prefix = "whack";
        let description = "add new functionality";

        if (/test|spec|assert|describe\(|it\(/.test(content)) {
            prefix = "checkpoint";
            description = "add test and validation cases";
        } else if (/readme|documentation|\.md$|\.txt$/.test(content)) {
            prefix = "scribble";
            description = "update project documentation";
        } else if (/machine learning|prediction|model|tensorflow|pytorch|llm|openai/.test(content)) {
            prefix = "brainwave";
            description = "implement AI-based functionality";
        } else if (/fix|bug|error|exception|validation/.test(content)) {
            prefix = "unbreak";
            description = "fix input validation and error handling";
        } else if (/\.css$|\.scss$|\.html$|color|layout|button|styling/.test(content)) {
            prefix = "polish";
            description = "improve user interface and styling";
        } else if (/optimize|performance|cache|faster/.test(content)) {
            prefix = "tune";
            description = "improve application performance";
        } else if (/refactor|restructure|architecture/.test(content)) {
            prefix = "blueprint";
            description = "improve project structure";
        } else if (/experiment|prototype|proof of concept/.test(content)) {
            prefix = "experiment";
            description = "add experimental functionality";
        } else {
            const fileName = path.basename(files.split("\n")[0]);
            const featureName = fileName.replace(/\.[^/.]+$/, "");
            description = `add ${featureName.replace(/[-_]/g, " ")} functionality`;
        }

        let message = `${prefix}: ${description}`;

        console.log("\n================================");
        console.log("   wHACKiest Commit Generator");
        console.log("================================");

        console.log("\nSuggested message:");
        console.log(message);

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question("\nChoose yes / edit / no: ", (answer) => {
            answer = answer.trim().toLowerCase();

            if (answer === "edit") {
                rl.question("Enter your commit message: ", (editedMessage) => {
                    editedMessage = editedMessage.trim();

                    if (!editedMessage) {
                        console.log("Empty message. Commit cancelled.");
                        process.exitCode = 1;
                        rl.close();
                        return;
                    }

                    confirmMessage(editedMessage, messageFile, rl);
                });
            } else if (answer === "yes") {
                confirmMessage(message, messageFile, rl);
            } else {
                console.log("Commit message rejected.");
                process.exitCode = 1;
                rl.close();
            }
        });

    } catch (error) {
        console.log("Unable to prepare commit message.");
        console.log(error.message);
        process.exitCode = 1;
    }
}

function confirmMessage(message, messageFile, rl) {
    console.log("\nMessage to be used:");
    console.log(message);

    rl.question("\nApprove this message? (yes/no): ", (answer) => {
        if (answer.trim().toLowerCase() === "yes") {
            fs.writeFileSync(messageFile, message + "\n", "utf8");
            console.log("\nCommit message saved successfully!");
        } else {
            console.log("\nCommit cancelled.");
            process.exitCode = 1;
        }

        rl.close();
    });
}

prepareMessage();