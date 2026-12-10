    import './src/features/logger/logger.js';
    import { updateDashboard,renderSchemeChart,renderSchemeChartEff, getFilteredPlays,successfulPlay, populateFilterDropdowns} from './src/features/dashboard/dashboard.js';
    import {loadPlaybook,loadTags, loadFormations,loadSchemes } from './src/features/playbook/playbook.js';
    import {playbook, availableSchemes, availableTags, availableFormations, gameLog, setGameLog, saveStateToStorage} from './src/core/state.js';
    console.log("loaded property")
        //Custom Playbook list
        let scheme=["Inside Zone","Counter","Power","Pin & Pull","Outside Zone"];
        let tag=["Speed","Orbit","Hop","Jet","Motion","Play Action","Screen","RPO"];
        console.log(playbook);
    
        loadPlaybook();
        loadTags();
        loadSchemes();

        //Login Variables
        const authEmail = document.getElementById("authEmail");
        const authPassword = document.getElementById("authPassword");
        const loginBtn = document.getElementById("loginBtn");
        const signUpBtn = document.getElementById("signUpBtn");
        const logoutBtn = document.getElementById("logoutBtn");
        const authMessage = document.getElementById("authMessage");
        const filterIds = ['filter-quarter', 'filter-down', 'filter-formation', 'filter-front'];
        filterIds.forEach(id => {
            document.getElementById(id).addEventListener('change', updateDashboard);
        });
//nav bar 
        const btnInput = document.getElementById("btnInput");
        const btnAnalytics = document.getElementById("btnAnalytics");
        const btnPlaybook = document.getElementById("btnPlaybook");
        const inputTab = document.getElementById("inputTab");
        const analyticsTab = document.getElementById("analyticsTab");
        const playbookTab = document.getElementById("playbookTab");
        btnInput.addEventListener("click",function(){
            //show Input, Hide Analytics
            inputTab.classList.add("active");
            analyticsTab.classList.remove("active");
            playbookTab.classList.remove("active");

            //update active button Styling
            btnInput.classList.add("active");
            btnAnalytics.classList.remove("active");
            btnPlaybook.classList.remove("active");
        });
        btnAnalytics.addEventListener("click",function(){
            //show analytics, hide input
            analyticsTab.classList.add("active");
            inputTab.classList.remove("active");
            playbookTab.classList.remove("active");

            //update aactive button styling
            btnAnalytics.classList.add("active");
            btnInput.classList.remove("active");
            btnPlaybook.classList.remove("active");
        });
        btnPlaybook.addEventListener("click",function(){
            //show playbook, hide input and analytics
            playbookTab.classList.add("active");
            inputTab.classList.remove("active");
            analyticsTab.classList.remove("active");

            //update active button styling
            btnPlaybook.classList.add("active");
            btnInput.classList.remove("active");
            btnAnalytics.classList.remove("active");
        });
        //CSV Import Stuff
        //Download CSV Template
        document.getElementById("downloadTemplateButton").addEventListener("click",function(){
            const csvHeader = "Play,Scheme,Tags,Fronts,Formations\n";
            const sampleRow = ["zebra","Inside Zone","Speed","Over","12"];
            const blob = new Blob([csvHeader + sampleRow], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "play_call_template.csv";
            a.click();
            URL.revokeObjectURL(url);
        })
        //Import CSV File
        document.getElementById("importCsvButton").addEventListener("click",function(){
            const fileInput = document.getElementById("csvFileInput");
            const file = fileInput.files[0];
            if (!file) {
                alert("Please select a CSV file to import.");
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e){
                const text = e.target.result;
                const lines = text.split("\n");
                for (let i = 1; i < lines.length; i++) {
                    const row = lines[i].trim();
                    if (row) {
                        const [play, scheme, tags, front, formations] = row.split(',');
                        let trimmedTags = tags ? tags.trim() : "";
                        let trimmedPlay  = play ? play.trim(): "";
                        if (!trimmedPlay) continue;
                        let trimmedScheme = scheme ? scheme.trim():"";
                        let exists = playbook.some(function(item){
                            let existingName = typeof item === "object" ? item.play : item;
                            return existingName.toLowerCase() === trimmedPlay.toLowerCase();
                        });
                        if (!exists){
                            playbook.push({
                                play: trimmedPlay,
                                scheme: trimmedScheme,
                                tags: trimmedTags,
                                fronts: front ? front.trim() : "",
                                formations: formations ? formations.trim() : ""
                            });
                        }
                        if (trimmedScheme && !availableSchemes.includes(trimmedScheme)) {
                            availableSchemes.push(trimmedScheme);
                        }
                        if (trimmedTags && !availableTags.includes(trimmedTags)) {
                            availableTags.push(trimmedTags);
                        }
                        if (formations && !availableFormations.includes(formations)) {
                            availableFormations.push(formations);
                        }
                        console.log("Imported Play:", trimmedPlay, "Scheme:", trimmedScheme, "Tags:", trimmedTags, "Front:", front ? front.trim() : "", "Formations:", formations ? formations.trim() : "");
                    }
                }
                        localStorage.setItem("savedPlays", JSON.stringify(playbook));
                        localStorage.setItem("savedSchemes", JSON.stringify(availableSchemes));
                        localStorage.setItem("savedTags", JSON.stringify(availableTags));
                        localStorage.setItem("savedFormations", JSON.stringify(availableFormations));
                loadSchemes();
                loadTags();
                loadFormations();
                loadPlaybook();
                alert("CSV Import Complete.");
                fileInput.value = "";
            };
            reader.readAsText(file);
        });
// Export CSV GameLog Data
        document.getElementById("exportGameLog").addEventListener("click",function(){
            const csvHeader = "down,distance,schemes,basePlay,tags,fronts,hash,yardsGained,formations\n";
            let csvRows = gameLog.map(play=>{
                let formationsStr = play.formations.join(",");
                let schemesStr = play.schemes.join(",");
                let tagsStr = play.tags.join(",");
                return `${play.down},${play.distance},${schemesStr},${play.basePlay},${tagsStr},${play.front},${play.hash},${play.yardsGained},${formationsStr}`;
            });
            const blob = new Blob([csvHeader + csvRows.join('\n')], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "play_call_template.csv";
            a.click();
            URL.revokeObjectURL(url);
        }); 
        
        //load plays from local storage and display them as buttons
        
//sign  up  button
        signUpBtn.addEventListener("click", () => {
            const email = authEmail.value;
            const password = authPassword.value;
            window.signUpUser(email,password)
                .then((useerCredential) => {
                    authMessage.textContent = "Sign up successful." + useerCredential.user.email;
                }).catch((err) => {
                    authMessage.textContent = "Sign up failed: " + err.message;
                });
        });
//login  button
        loginBtn.addEventListener("click", () => {
            const email = authEmail.value;
            const password = authPassword.value;
            window.signInUser(email,password)
                .then((userCredential) => {
                    authMessage.textContent = "Login successful." + userCredential.user.email;
                }).catch((err) => {
                    authMessage.textContent = "Login failed: " + err.message;
                });
        });
//logout  button
        logoutBtn.addEventListener("click", () => {
            window.signOutUser()
                .then(() => {
                    authMessage.textContent = "Logout successful.";
                }).catch((err) => {
                    authMessage.textContent = "Logout failed: " + err.message;
                });
        });
        //load Schemes from local storage and display them as buttons
        
        //Store logged in-game plays

// kisten for updates from fireBase
        window.onPlaysUpdated = function(cloudPlays){
            setGameLog(cloudPlays);
            updateDashboard();
        };
        
        

        document.getElementById("archiveGameBtn").addEventListener("click", async () => {
            let gameName = document.getElementById("currentGameInput").value.trim();
            
            if (!gameName) {
                alert("Please enter the name of the game you want to archive in the Log Play tab first!");
                return;
            }

            // Filter local plays matching this game name
            let gamePlays = gameLog.filter(play => play.gameName === gameName);

            if (gamePlays.length === 0) {
                alert("No plays found for game: " + gameName);
                return;
            }

            if (confirm(`Are you sure you want to archive ${gamePlays.length} plays for "${gameName}"?`)) {
                try {
                    // Save each play into an 'archivedGames' collection in Firebase
                    for (let play of gamePlays) {
                        await window.saveArchivedPlayToCloud(play, gameName);
                    }
                    alert(`Successfully archived ${gameName}!`);
                } catch (error) {
                    console.error("Error archiving game:", error);
                    alert("Failed to archive game. Check console for details.");
                }
            }
        });

    if ('serviceWorker' in navigator){
        navigator.serviceWorker.register('sw.js')
            .then(()=> console.log('Service Worker registered successfully'))
            .catch((error)=>console.error('Service Worker resistration failed:',error));
    }
    
    window.liveCloudPlays = [];
    document.getElementById("gameSelector").addEventListener("change", async (e) => {
    let selectedGame = e.target.value;
    let currentGame = document.getElementById("currentGameInput")? document.getElementById("currentGameInput").value.trim() : "";
    const user = window.auth.currentUser;
    
    if (selectedGame === "all") {
        // Fallback to regular active game log / season totals
        setGameLog(window.liveCloudPlays);
        updateDashboard();
    } else if (selectedGame === currentGame) {
        let currentFilteredPlays = window.liveCloudPlays.filter(p => p.gameName === currentGame);
        setGameLog(currentFilteredPlays);
        updateDashboard();
        console.log (`loaded ${currentFilteredPlays.length}`)
    } else {
        if (!user) return;

        try {
            // Call our new helper function
            let archivedGamePlays = await window.fetchArchivedGamePlays(user.uid, selectedGame);

            setGameLog(archivedGamePlays);
            updateDashboard();
            console.log(`Loaded ${archivedGamePlays.length} plays for archived game: ${selectedGame}`);
                } catch (error) {
                    console.error("Error fetching archived game plays:", error);
                }
            }
        });

        window.updateArchivedGamesDropdown = function (archivedGames) {
    let selector = document.getElementById("gameSelector");
    if (!selector) return;
    
    // Keep "Season Totals" as the default first option
    selector.innerHTML = '<option value="all">Season Totals</option>';
    
    // Grab the active game name currently being typed in the logger tab
    let currentGame = document.getElementById("currentGameInput") ? document.getElementById("currentGameInput").value.trim() : "";
    
    // If there is an active game, add it as an option at the top
    if (currentGame) {
        let activeOption = document.createElement("option");
        activeOption.value = currentGame;
        activeOption.textContent = currentGame + " (Current Game)";
        selector.appendChild(activeOption);

    }

    // Extract unique game names from the archived plays
    let uniqueGames = [...new Set(archivedGames.map(game => game.gameName))];
    
    // Create an option element for each archived game
    uniqueGames.forEach(gameName => {
        if (gameName !== currentGame) {
            let option = document.createElement("option");
            option.value = gameName;
            option.textContent = gameName;
            selector.appendChild(option);
        }
    });
    document.getElementById("currentGameInput").addEventListener("input", () => {
        if (typeof window.updateArchivedGamesDropdown !== "undefined" && typeof updateArchivedGamesDropdown === "function")
            window.updateArchivedGamesDropdown(window.lastArchivedPlays);
    });
};

    
