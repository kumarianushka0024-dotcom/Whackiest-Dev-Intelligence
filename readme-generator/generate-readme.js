
const fs = require("fs");
const { analyzeProject } = require("./analyze-project");

function generateReadme() {
    const project = analyzeProject();

    const readme = `# ${project.name}

## About
${project.description}

## Technologies Used
${project.dependencies.length
    ? project.dependencies.join(", ")
    : "JavaScript"}

## Project Files
${project.files.map(file => `- ${file}`).join("\n")}

## Getting Started
1. Clone this repository.
2. Install dependencies using \`npm install\`.
3. Run the project using \`npm start\`.

## Contribution
Contributions and improvements are welcome.
`;

    fs.writeFileSync("README.md", readme, "utf8");

    console.log("Personalized README generated successfully!");
}

generateReadme();
