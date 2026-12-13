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
        // (a borrowed game is in the same list, it has the status "Borrowed")
        for (let i = 0; i < data.games.length; i++) {
            let game = data.games[i];

            // a game with no rating has null in the json
            let rating = game.rating + "/10";
            if (game.rating == null) {
                rating = "Not rated";
            }

            html += "<div class='card'>";
            html += "<h3>" + game.title + "</h3>";
            html += "<p><b>Platform:</b> " + game.platform + "</p>";
            html += "<p><b>Genre:</b> " + game.genre + "</p>";
            html += "<p><b>Status:</b> " + game.status + "</p>";
            html += "<p><b>Rating:</b> " + rating + "</p>";
            html += "<p><b>Note:</b> " + game.note + "</p>";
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
