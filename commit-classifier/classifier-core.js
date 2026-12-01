
function classifyChanges(files, diff) {
    const fileList = files
        .split("\n")
        .map(file => file.toLowerCase());

    // Ignore the classifier's own files.
    const relevantFiles = fileList.filter(file =>
        !file.startsWith("commit-classifier/")
    );

    // Separate Git diff into individual file sections.
    const diffSections = diff.split(/(?=diff --git )/);

    // Ignore changes made to the classifier itself.
    const relevantDiff = diffSections
        .filter(section =>
            !section.startsWith("diff --git a/commit-classifier/")
        )
        .join("\n");

    // Extract only added and removed code lines.
    const changedLines = relevantDiff
        .split("\n")
        .filter(line =>
            (line.startsWith("+") && !line.startsWith("+++")) ||
            (line.startsWith("-") && !line.startsWith("---"))
        )
        .map(line => line.slice(1).toLowerCase())
        .join("\n");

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
    if (relevantFiles.some(file =>
        /\.(md|txt|rst)$/.test(file) || file.includes("readme")
    )) {
        scores.scribble += 6;
    }

    // Testing
    if (relevantFiles.some(file =>
        /(^|\/)(test|tests|spec|specs)(\/|\.|-)/.test(file)
    )) {
        scores.checkpoint += 7;
    }

    // UI / UX
    if (relevantFiles.some(file =>
        /\.(css|scss|html|jsx|tsx)$/.test(file)
    )) {
        scores.polish += 6;
    }

    // AI / ML
    if (/tensorflow|pytorch|scikit-learn|machine learning|neural network|llm|openai/.test(changedLines)) {
        scores.brainwave += 6;
    }

    // Performance
    if (/lazy loading|caching|cache|optimi[sz]|performance improvement/.test(changedLines)) {
        scores.tune += 5;
    }

    // Bug fixes
    if (/bug fix|error handling|exception handling|fix validation|handle invalid/.test(changedLines)) {
        scores.unbreak += 5;
    }

    // Architecture
    if (/refactor|restructure|architecture|modulariz/.test(changedLines)) {
        scores.blueprint += 5;
    }

    // Experiments
    if (/prototype|proof of concept|experimental feature/.test(changedLines)) {
        scores.experiment += 5;
    }

    // New source files
    if (relevantFiles.some(file =>
        /\.(js|ts|py|java)$/.test(file)
    )) {
        scores.whack += 2;
    }

    // New functions or classes
    if (/^\s*(function\s|class\s|export\s|async\s+function)/m.test(changedLines)) {
        scores.whack += 3;
    }

    const sorted = Object.entries(scores)
        .sort((a, b) => b[1] - a[1]);

    // No confident classification
    if (sorted[0][1] === 0) {
        return {
            category: null,
            score: 0,
            secondCategory: null,
            secondScore: 0
        };
    }

    return {
        category: sorted[0][0],
        score: sorted[0][1],
        secondCategory: sorted[1][0],
        secondScore: sorted[1][1]
    };
}

module.exports = { classifyChanges };
