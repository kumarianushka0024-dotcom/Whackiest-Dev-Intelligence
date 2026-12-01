const { execFileSync } = require("child_process");

function analyzeChanges() {
    try {
        // Get the names of all staged files
        const files = execFileSync(
            "git",
            ["diff", "--cached", "--name-only"],
            { encoding: "utf8" }
        ).trim();

        // Check whether any files are staged
        if (!files) {
            console.log("No staged changes found.");
            console.log("Use git add to stage your changes first.");
            return;
        }

        // Get the actual code changes
        const diff = execFileSync(
            "git",
            ["diff", "--cached", "--no-ext-diff", "--unified=3"],
            { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }
        );

        console.log("\n================================");
        console.log("   wHACKiest Change Analyzer");
        console.log("================================");

        console.log("\nFiles being analyzed:");

        files.split("\n").forEach((file) => {
            console.log("- " + file);
        });

        console.log("\nActual Code Changes:");
        console.log("----------------------------");
        console.log(diff);

        console.log("\nAnalysis completed successfully!");

    } catch (error) {
        console.log("Error: Unable to analyze Git changes.");
        console.log("Make sure you are running this inside a Git repository.");
    }
}

// Run the analyzer
analyzeChanges();