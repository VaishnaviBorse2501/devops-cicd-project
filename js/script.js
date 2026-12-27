
const deployBtn = document.getElementById("deployBtn");
const deploymentStatus = document.getElementById("deploymentStatus");
const deploymentCount = document.getElementById("deploymentCount");
const activityLog = document.getElementById("activityLog");

let isDeploying = false;

deployBtn.addEventListener("click", function () {
    if (isDeploying) return;

    isDeploying = true;
    deployBtn.disabled = true;
    deployBtn.textContent = "Deploying...";
    deploymentStatus.textContent = "Running";
    deploymentStatus.style.color = "#d69a35";

    addActivity("Deployment process started.");

    setTimeout(function () {
        deploymentCount.textContent =
            Number(deploymentCount.textContent) + 1;

        deploymentStatus.textContent = "Completed";
        deploymentStatus.style.color = "#159c70";

        deployBtn.textContent = "↗ Simulate Deployment";

        addActivity("Demo deployment completed successfully.");

        deployBtn.disabled = false;
        isDeploying = false;
    }, 2000);
});

function addActivity(message) {
    const activity = document.createElement("p");
    const dot = document.createElement("span");

    dot.className = "activity-dot";
    activity.appendChild(dot);
    activity.appendChild(document.createTextNode(message));

    activityLog.prepend(activity);
}
