// Game info page - Web design: Salvatore
// gets the games from json/games.json and shows them as cards

fetch("json/games.json")
    .then(response => {
        // check if the file was found
        if (!response.ok) {
            throw new Error("HTTP error! Status: " + response.status);
        }
        return response.json();
    })
    .then(data => {
        let html = "";

        // make one card for every game
        // (a borrowed game is in the same list, it has "borrowed": true)
        for (let i = 0; i < data.games.length; i++) {
            let game = data.games[i];

            // a game with no rating has score 0 in the json
            let rating = game.score + "/10";
            if (game.score == 0) {
                rating = "Not rated";
            }

            // a borrowed game gets "(borrowed)" after its status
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
            // an empty note ("") counts as false, so it is not shown
            if (game.note) {
                html += "<p><b>Note:</b> " + game.note + "</p>";
            }
            html += "</div>";
        }

        // put the cards on the page
        document.getElementById("gameList").innerHTML = html;
    })
    // if the json file could not be loaded (for example without Live Server), show a message
    .catch(error => {
        console.error("Fetch error:", error.message);
        document.getElementById("gameList").innerHTML = "<p>The games could not be loaded.</p>";
    });
