const input = document.getElementById("username");

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getProfile();
    }
});

async function getProfile() {

    const username = input.value.trim();
    const container = document.getElementById("profile-container");

    if (!username) return;

    container.innerHTML = `<p>Loading...</p>`;

    try {

        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) throw new Error("User not found");

        const data = await response.json();

        container.innerHTML = `
            <div class="profile-card">

                <img src="${data.avatar_url}" alt="avatar">

                <h2>${data.name || "No Name"}</h2>
                <p class="username">@${data.login}</p>
                <p class="bio">${data.bio || "No bio available"}</p>

                <div class="stats">
                    <div class="stat-box">
                        <h3>${data.public_repos}</h3>
                        <p>Repositories</p>
                    </div>

                    <div class="stat-box">
                        <h3>${data.followers}</h3>
                        <p>Followers</p>
                    </div>

                    <div class="stat-box">
                        <h3>${data.following}</h3>
                        <p>Following</p>
                    </div>
                </div>

                <a href="${data.html_url}" target="_blank" class="github-btn">
                    View on GitHub →
                </a>

            </div>
        `;

    } catch {

        container.innerHTML = `<p class="error">User not found</p>`;
    }
}
