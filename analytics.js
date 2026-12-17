// ADSPIRER - ANALYTICS

document.addEventListener("DOMContentLoaded", function () {

    const chart = document.getElementById("analyticsChart");
    const summary = document.getElementById("analyticsSummary");

    if (!chart) return;

    // Sample demonstration data
    const data = [
        { day: "Mon", clicks: 35 },
        { day: "Tue", clicks: 55 },
        { day: "Wed", clicks: 42 },
        { day: "Thu", clicks: 75 },
        { day: "Fri", clicks: 60 },
        { day: "Sat", clicks: 90 },
        { day: "Sun", clicks: 68 }
    ];

    chart.replaceChildren();

    data.forEach(function (item) {

        const group = document.createElement("div");
        group.className = "chart-bar-group";

        const bar = document.createElement("div");
        bar.className = "chart-bar";

        bar.style.height = item.clicks + "%";
        bar.title = item.clicks + " clicks";

        const label = document.createElement("span");
        label.textContent = item.day;

        group.append(bar, label);
        chart.appendChild(group);

    });

    // Calculate total clicks
    const totalClicks = data.reduce(function (total, item) {
        return total + item.clicks;
    }, 0);

    // Display analytics summary
    if (summary) {
        summary.innerHTML = `
            <h3>Total Impressions</h3>
            <p>Sample data unavailable</p>

            <h3>Total Clicks</h3>
            <p>${totalClicks}</p>

            <h3>Click Through Rate</h3>
            <p>Sample data unavailable</p>
        `;
    }


    
});