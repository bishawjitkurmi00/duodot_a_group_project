// duodot - CAMPAIGN MANAGEMENT

document.addEventListener("DOMContentLoaded", function () {

    // Get saved campaigns
    function getCampaigns() {
        return JSON.parse(
            localStorage.getItem("adspirerCampaigns") || "[]"
        );
    }

    // Save campaigns
    function saveCampaigns(campaigns) {
        localStorage.setItem(
            "adspirerCampaigns",
            JSON.stringify(campaigns)
        );
    }

    // CREATE CAMPAIGN
    const campaignForm = document.getElementById("campaignForm");

    if (campaignForm) {

        campaignForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("campaignName").value.trim();
            const platform = document.getElementById("campaignPlatform").value;
            const budget = Number(document.getElementById("campaignBudget").value);
            const goal = document.getElementById("campaignGoal").value.trim();

            if (!name || !platform || !goal || !budget) {
                alert("Please complete all campaign fields.");
                return;
            }

            if (!Number.isFinite(budget) || budget <= 0) {
                alert("Please enter a valid budget.");
                return;
            }

            const campaigns = getCampaigns();

            const newCampaign = {
                id: Date.now(),
                name: name,
                platform: platform,
                budget: budget,
                goal: goal,
                status: "Draft",
                date: new Date().toLocaleDateString()
            };

            campaigns.push(newCampaign);

            saveCampaigns(campaigns);

            alert("Campaign created successfully!");

            campaignForm.reset();

            window.location.href = "campaigns.html";
        });
    }

    // DISPLAY CAMPAIGNS
    const campaignList = document.getElementById("campaignList");
    const campaignSearch = document.getElementById("campaignSearch");

    function displayCampaigns(searchText = "") {

        if (!campaignList) return;

        const campaigns = getCampaigns();

        const filteredCampaigns = campaigns.filter(campaign => {

            return campaign.name.toLowerCase().includes(searchText.toLowerCase()) ||
                campaign.platform.toLowerCase().includes(searchText.toLowerCase());

        });

        campaignList.replaceChildren();

        if (filteredCampaigns.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No campaigns found.";
            campaignList.appendChild(emptyMessage);
            return;
        }

        filteredCampaigns.forEach(campaign => {

            const card = document.createElement("div");
            card.className = "campaign-card";

            const heading = document.createElement("h3");
            heading.textContent = campaign.name;

            const platform = document.createElement("p");
            platform.textContent = "Platform: " + campaign.platform;

            const budget = document.createElement("p");
            budget.textContent = "Budget: ₹" + campaign.budget;

            const goal = document.createElement("p");
            goal.textContent = "Goal: " + campaign.goal;

            const status = document.createElement("p");
            status.textContent = "Status: " + campaign.status;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {

                const updatedCampaigns = getCampaigns().filter(
                    item => item.id !== campaign.id
                );

                saveCampaigns(updatedCampaigns);

                displayCampaigns(
                    campaignSearch ? campaignSearch.value : ""
                );

            });

            card.append(
                heading,
                platform,
                budget,
                goal,
                status,
                deleteButton
            );

            campaignList.appendChild(card);

        });
    }

    if (campaignList) {
        displayCampaigns();
    }

    // SEARCH CAMPAIGNS
    if (campaignSearch) {

        campaignSearch.addEventListener("input", function () {
            displayCampaigns(this.value);
        });

    }

});