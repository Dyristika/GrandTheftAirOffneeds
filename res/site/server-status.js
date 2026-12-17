const serverAddress = "109.195.227.106:25565";
const statusElements = document.querySelectorAll(".server-ip-status");

async function updateServerStatus() {
    statusElements.forEach((element) => {
        element.dataset.state = "checking";
        element.textContent = `IP сервера: ${serverAddress} · Проверяем...`;
    });

    try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${serverAddress}`);
        if (!response.ok) {
            throw new Error(`Status API returned ${response.status}`);
        }

        const data = await response.json();
        if (typeof data.online !== "boolean") {
            throw new Error("Status API returned an invalid response");
        }

        const state = data.online ? "online" : "offline";
        const label = data.online ? "Онлайн" : "Офлайн";
        statusElements.forEach((element) => {
            element.dataset.state = state;
            element.textContent = `IP сервера: ${serverAddress} · ${label}`;
        });
    } catch (error) {
        console.error("Не удалось проверить статус Minecraft-сервера:", error);
        statusElements.forEach((element) => {
            element.dataset.state = "unavailable";
            element.textContent = `IP сервера: ${serverAddress} · Статус недоступен`;
        });
    }
}

if (statusElements.length > 0) {
    updateServerStatus();
    window.setInterval(updateServerStatus, 5 * 60 * 1000);
}
