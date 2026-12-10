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
        for (let i = 0; i < data.games.length; i++) {
            let game = data.games[i];

            // a game that is not started has no rating (null in the json)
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

        // today's date at 00:00 (like the end date below), so only the day counts
        let today = new Date();
        today.setHours(0, 0, 0, 0);

        // now the same for the borrowed games (start with an empty string again)
        html = "";
        for (let i = 0; i < data.borrowedGames.length; i++) {
            let game = data.borrowedGames[i];

            // the end date is optional (null in the json)
            let endDate = game.endDate;
            if (game.endDate == null) {
                endDate = "No end date";
            }

            // the status is not in the json: it is worked out from the dates and today
            // (a returned game is never overdue, so the returned date is checked first)
            let status = "Currently borrowed";
            if (game.returnedDate != null) {
                status = "Returned on " + game.returnedDate;
            } else if (game.endDate != null) {
                // "20/12/2026" is cut at every "/" into ["20", "12", "2026"]
                let parts = game.endDate.split("/");

                // the parts are text, Number() turns them into numbers
                let day = Number(parts[0]);
                let month = Number(parts[1]);
                let year = Number(parts[2]);

                // the end date at 00:00 (the months go from 0 to 11, so month - 1)
                let lastDay = new Date(year, month - 1, day);

                // the end date is the last day you can keep the game
                if (today > lastDay) {
                    status = "Overdue";
                }
            }

            html += "<div class='card'>";
            html += "<h3>" + game.title + "</h3>";
            html += "<p><b>Platform:</b> " + game.platform + "</p>";
            html += "<p><b>Genre:</b> " + game.genre + "</p>";
            html += "<p><b>Borrowed from:</b> " + game.borrowedFrom + "</p>";
            html += "<p><b>Borrowed on:</b> " + game.borrowedDate + "</p>";
            html += "<p><b>End date:</b> " + endDate + "</p>";
            html += "<p><b>Status:</b> " + status + "</p>";
            html += "<p><b>Note:</b> " + game.note + "</p>";
            html += "</div>";
        }

        document.getElementById("borrowedList").innerHTML = html;
    })
    // if the json file could not be loaded (for example without Live Server), show a message
    .catch(error => {
        console.error("Fetch error:", error.message);
        document.getElementById("gameList").innerHTML = "<p>The games could not be loaded.</p>";
        document.getElementById("borrowedList").innerHTML = "<p>The games could not be loaded.</p>";
    });
