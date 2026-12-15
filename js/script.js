fetch("json/games.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP error! Status: " + response.status);
        }
        return response.json();
    })
    .then(data => {
        let html = "";

        for (let i = 0; i < data.games.length; i++) {
            let game = data.games[i];

            let rating = game.score + "/10";
            if (game.score == 0) {
                rating = "Not rated";
            }

            let status = game.status;
            if (game.borrowed) {
                status += " (borrowed)";
            }

            html += "<div class='card'>";
            html += "<h3>" + game.title + "</h3>";
            html += "<p><b>Platform:</b> " + game.platform + "</p>";
            html += "<p><b>Genre:</b> " + game.genre + "</p>";
            html += "<p><b>Status:</b> " + status + "</p>";
            html += "<p><b>Rating:</b> " + rating + "</p>";
            if (game.note) {
                html += "<p><b>Note:</b> " + game.note + "</p>";
            }
            html += "</div>";
        }

        document.getElementById("gameList").innerHTML = html;
    })
    .catch(error => {
        console.error("Fetch error:", error.message);
        document.getElementById("gameList").innerHTML = "<p>The games could not be loaded.</p>";
    });
