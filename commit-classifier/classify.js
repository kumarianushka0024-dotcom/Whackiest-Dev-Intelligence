const { execFileSync } = require("child_process");

function classifyChanges() {
    try {
        // Read staged file names
        const files = execFileSync(
            "git",
            ["diff", "--cached", "--name-only"],
            { encoding: "utf8" }
        ).trim();

        // Read staged code changes
        const diff = execFileSync(
            "git",
            ["diff", "--cached"],
            { encoding: "utf8" }
        );

        if (!files || !diff) {
            console.log("No staged changes found.");
            return;
        }

        const content = (files + "\n" + diff).toLowerCase();

        // Give points to different categories
        const scores = {
            whack: 0,
            unbreak: 0,
            polish: 0,
            brainwave: 0,
            experiment: 0,
            blueprint: 0,
            scribble: 0,
            tune: 0,
            checkpoint: 0
        };

        // Documentation
        if (/\.md$|\.txt$|\.rst$|readme|documentation/.test(content)) {
            scores.scribble += 5;
        }

        // Testing
        if (/test|spec|assert|describe\(|it\(/.test(content)) {
            scores.checkpoint += 5;
        }

        // AI and Machine Learning
        if (/machine learning|prediction|model|neural|tensorflow|pytorch|llm|openai|ai detection/.test(content)) {
            scores.brainwave += 5;
        }

        // UI and UX
        if (/\.css$|\.scss$|\.html$|\.jsx$|\.tsx$|color|layout|button|dashboard|styling/.test(content)) {
            scores.polish += 4;
        }

        // Performance
        if (/optimize|performance|cache|lazy loading|memory usage|faster/.test(content)) {
            scores.tune += 5;
        }

        // Bug fixes
        if (/fix|bug|error|exception|undefined|null pointer|validation/.test(content)) {
            scores.unbreak += 4;
        }

        // Architecture and refactoring
        if (/refactor|restructure|architecture|rename|move file|module/.test(content)) {
            scores.blueprint += 4;
        }

        // Experiments and prototypes
        if (/experiment|prototype|proof of concept|poc|trial/.test(content)) {
            scores.experiment += 5;
        }

        // New features
        if (/function |function\(|=>|class |export |import /.test(diff)) {
            scores.whack += 2;
        }

        // New source files are often new features
        if (/\.js$|\.py$|\.java$|\.ts$/.test(files)) {
            scores.whack += 2;
        }

        // Find the highest scoring category
        const sorted = Object.entries(scores)
            .sort((a, b) => b[1] - a[1]);

        const [category, score] = sorted[0];
        const secondScore = sorted[1][1];

        if (score === 0) {
            console.log("Unable to confidently classify these changes.");
            return;
        }

        console.log("\n================================");
        console.log("   wHACKiest Commit Classifier");
        console.log("================================");

        console.log("\nDetected category:", category);
        console.log("Classification score:", score);

        if (score - secondScore <= 1 && secondScore > 0) {
            console.log("\nWarning: Changes may belong to multiple categories.");
            console.log("Other possible category:", sorted[1][0]);
            console.log("Developer review is recommended.");
        }

        console.log("\nSuggested commit prefix:");
        console.log(category + ":");

    } catch (error) {
        console.log("Unable to classify changes.");
        console.log("Make sure Git is initialized and changes are staged.");
    }
}

classifyChanges();