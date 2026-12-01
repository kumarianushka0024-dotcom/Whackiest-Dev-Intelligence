
const fs = require("fs");
const path = require("path");

function analyzeProject() {
    const root = process.cwd();

    const files = fs.readdirSync(root);
    let packageData = {};

    if (fs.existsSync(path.join(root, "package.json"))) {
        packageData = JSON.parse(
            fs.readFileSync(path.join(root, "package.json"), "utf8")
        );
    }

    const sourceFiles = files.filter(file =>
        /\.(js|ts|py|java|jsx|tsx)$/.test(file)
    );

    return {
        name: packageData.name || path.basename(root),
        description: packageData.description || "A software development project.",
        files: sourceFiles,
        dependencies: Object.keys(packageData.dependencies || {})
    };
}

module.exports = { analyzeProject };
