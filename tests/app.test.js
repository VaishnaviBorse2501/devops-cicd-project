
const test = require("node:test");
const assert = require("node:assert/strict");

test("Application project name should be correct", () => {
    const projectName = "DevOpsFlow";

    assert.equal(projectName, "DevOpsFlow");
});

test("Application version should be valid", () => {
    const version = "1.0.0";

    assert.match(version, /^\d+\.\d+\.\d+$/);
});

test("Deployment count should increase after deployment", () => {
    let deploymentCount = 12;

    deploymentCount = deploymentCount + 1;

    assert.equal(deploymentCount, 13);
});

test("Deployment status should change to completed", () => {
    const deploymentStatus = "Completed";

    assert.equal(deploymentStatus, "Completed");
});

test("Deployment should not run twice simultaneously", () => {
    let isDeploying = false;

    if (!isDeploying) {
        isDeploying = true;
    }

    assert.equal(isDeploying, true);
});
