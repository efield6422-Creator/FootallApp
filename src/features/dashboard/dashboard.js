import { gameLog, setGameLog} from "../../core/state.js";


        let myChart = null;
        let myChartEff = null;
export function updateDashboard(){
            populateFilterDropdowns();
            const dataToDisplay = getFilteredPlays();
                let totalYards=0;
                //Calculate total yards
                dataToDisplay.forEach(play=>{
                    totalYards+= +play.yardsGained;
                });
                //Calulate AVG yards
                let totalPlays=dataToDisplay.length;
                //Avoid dividing by zero
                let avgYards=totalPlays>0?(totalYards/totalPlays).toFixed(1):0;
                //Update HTML Displays
                document.getElementById("totalPlays").innerText=totalPlays;
                document.getElementById("totalYards").innerText=totalYards;
                document.getElementById("avgYards").innerText=avgYards;
                let container=document.getElementById("playBreakDownContainer");
                let chartContainer=document.getElementById("chartContainer");
                if (totalPlays === 0) {
                    if (chartContainer) chartContainer.style.display="none";
                    container.innerHTML = "<p>No plays to display</p>";
                    renderSchemeChart([], []);
                    renderSchemeChartEff([], []);
                    return;
                } else {
                    if (chartContainer) chartContainer.style.display="grid";
                }
            // Scheme Breakdwon Stats
                let schemeStats={};
                dataToDisplay.forEach(play=>{
                    if (play.schemes){
                        play.schemes.forEach(scheme=>{
                            if (scheme === "None") return;

                            if (!schemeStats[scheme]){
                                schemeStats[scheme]={calls:0, totalYards:0, successful:0};
                            }
                            schemeStats[scheme].calls++;
                            schemeStats[scheme].totalYards+=play.yardsGained;
                            if (successfulPlay(play)){
                                schemeStats[scheme].successful++;
                            }
                        });
                    }
                });
//Load/Populate Scheme Counts chart 
                let labels = Object.keys(schemeStats);
                let dataCounts = labels.map(scheme => schemeStats[scheme].calls);
                renderSchemeChart(labels, dataCounts);
//Load/Populate Scheme Efficiency Chart
                let efficiencyData = labels.map(scheme => {
                    let stats = schemeStats[scheme];
                    return Math.round((stats.successful / stats.calls) * 100);
                });
                renderSchemeChartEff(labels, efficiencyData);
                // Update Scheme Breakdown Display
                let tableHtml="<table border='1' cellPadding='5'><tr><th>Scheme</th><th>Calls</th><th>Total Yards</th><th>Avg Yards</th><th>Success Rate</th></tr>";
                for (let scheme in schemeStats){
                    let stats=schemeStats[scheme];
                    let avgYards=(stats.totalYards/stats.calls).toFixed(1);
                    let successRate=Math.round((stats.successful/stats.calls)*100).toFixed(1)+"%";
                    tableHtml+=`<tr><td>${scheme}</td><td>${stats.calls}</td><td>${stats.totalYards}</td><td>${avgYards}</td><td>${successRate}</td></tr>`;
                }
                tableHtml+="</table>";
                container.innerHTML=tableHtml;
            }
            updateDashboard();
        
//export function to determine if a play is successful based on down, distance, and yards gained
        export function successfulPlay(play){
            let down = play.down;
            let distance = play.distance;
            let yardsGained = play.yardsGained;
            if (down === 1) return yardsGained >= .5 * distance;
            if (down === 2) return yardsGained >= .7 * distance;
            if (down === 3 || down === 4) return yardsGained >= distance;
            return false;
        }
//set yards to 0 for incomplete pass
        let incompleteBtn = document.getElementById("incomplete-btn");
        let sackBtn = document.getElementById("sack-btn");
        let penaltyBtn = document.getElementById("penalty-btn");
        incompleteBtn.addEventListener('click', ()=>{
            incompleteBtn.classList.toggle('selected');
            document.getElementById('yardsGained').value = 0;
        });
        sackBtn.addEventListener('click',()=>{
            sackBtn.classList.toggle('selected');
            const yardsInput = document.getElementById('yardsGained');
            yardsInput.focus();
            yardsInput.select();
        });
        penaltyBtn.addEventListener('click',() =>{
            penaltyBtn.classList.toggle('selected');
        });

        
//render Pie Chart for Scheme Counts
        export function renderSchemeChart(labels, dataCounts){
            const ctx = document.getElementById('schemeChart').getContext('2d');
            if (myChart) {
                myChart.destroy(); // Destroy the previous chart instance
            } 
            if(labels.length === 0 || dataCounts.length === 0){ 
                return;
            }
            myChart = new Chart(ctx, {
                type: 'pie',
                data:{
                    labels: labels,
                    datasets:[{
                        data: dataCounts,
                        backgroundColor:[
                            '#ff6b00',
                            '#38bdf8', 
                            '#10b981',
                            '#3b82f6', 
                            '#64748b',
                            '#e67e22', 
                            '#1abc9c', 
                            '#34495e'
                        ],
                        borderColor: '#1e2631',
                        borderWidth: 2
                    }]
                },
                options:{
                    responsive:true,
                    maintainAspectRatio: true,
                    plugins:{
                        legend:{
                            position:'bottom'
                        }
                    }
                }
            });
        }
//Bar Chart For Scheme Efficiency 
        export function renderSchemeChartEff(labels, efficiencyData){
            const ctx = document.getElementById('schemeEfficiencyChart').getContext('2d');
            if (myChartEff) {
                myChartEff.destroy(); // Destroy the previous chart instance
            }
            if(labels.length === 0 || efficiencyData.length === 0){ 
                return;
            }
            myChartEff = new Chart(ctx, {
                type: 'bar',
                data:{
                    labels: labels,
                    datasets:[{
                        label: 'Efficiency (%)',
                        data: efficiencyData,
                        backgroundColor:[
                            '#ff6b00',
                            '#38bdf8', 
                            '#10b981',
                            '#3b82f6', 
                            '#64748b',
                            '#e67e22', 
                            '#1abc9c', 
                            '#34495e'
                        ]
                    }]
                },
                options:{
                    responsive:true,
                    maintainAspectRatio: false,
                    scales:{
                        x:{ticks:{color:'#f0f4f8'}, grid:{color:'#2e3846'}},
                        y: {ticks:{color:'#f0f4f8'}, grid:{color:'#2e3846'}}}
                    },
                    plugins: [{
                        id: 'barValues',
                        afterDatasetsDraw(chart){
                            const {ctx} = chart;
                            ctx.save();
                            ctx.font = 'bold 12px Arial';
                            ctx.fillStyle = '#f0f4f8';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            chart.data.datasets.forEach((dataset, datasetIndex)=>{
                                const meta = chart.getDatasetMeta(datasetIndex);
                                meta.data.forEach((bar, index)=>{
                                    const value = dataset.data[index];
                                    if (value !== undefined && value !== null){
                                    ctx.fillText(value + '%', bar.x, bar.y - 5);
                                    }
                                });
                            });
                            ctx.restore();
                        }
                    }]
            });
        }
        //Filter Plays Function for Charts
        export function getFilteredPlays(){
            const selectedGame = document.getElementById("gameSelector")? document.getElementById("gameSelector").value : "all";
            const selectedQuarter = document.getElementById("filter-quarter").value;
            const selectedDown = document.getElementById("filter-down").value;
            const selectedFormation = document.getElementById("filter-formation").value;
            const selectedFront = document.getElementById("filter-front").value;
            return gameLog.filter(play => {
                //rejects play if it does not fit the selected filters
                if (selectedGame !== "all" && play.gameName !== selectedGame) return false;
                if (selectedQuarter !== "all" && String(play.quarter) !== selectedQuarter) return false;
                if (selectedDown !== "all" && String(play.down) !== selectedDown) return false;
                if (selectedFormation !== "all" && (!play.formations || !play.formations.includes(selectedFormation))) return false;
                if (selectedFront !== "all" && play.front !== selectedFront) return false;
                return true;
            });
        }
        //End of Filtered Plays Function

        //Function to Auto-Populate the formation and front dropdowns
        export function populateFilterDropdowns(){
            const formationsSelect = document.getElementById("filter-formation");
            const frontsSelect = document.getElementById("filter-front");
            const uniqueFormations = [...new Set(gameLog.flatMap(p=>p.formations || []))].filter(f=>f && f !=="none");
            const uniqueFronts = [...new Set(gameLog.map(p=>p.front ? p.front.trim() :''))].filter(Boolean);
            const currentFormation = formationsSelect.value;
            const currentFront = frontsSelect.value;
            formationsSelect.innerHTML = '<option value = "all">All Formations</option>';
            uniqueFormations.forEach(formation => {
                formationsSelect.innerHTML += `<option value="${formation}">${formation}</option>`;
            });
            formationsSelect.value = currentFormation;

            frontsSelect.innerHTML = '<option value = "all">All Fronts</option>';
            uniqueFronts.forEach(front => {
                frontsSelect.innerHTML += `<option value="${front}">${front}</option>`;
            });
            frontsSelect.value = currentFront;
        }
        //end of Auto-Populate the formation and front dropdowns

        //Reset Game log to clear all entries
        document.getElementById("resetGameLog").addEventListener("click",async function(){
            const selectedGame = document.getElementById("gameSelector").value;
            const confirmMessage = selectedGame === "all"    
            ? "the season" 
            : "this game";
            if (!confirm("Are you sure you want to reset " + confirmMessage + "? This cannot be undone.")){
                return;
            }
            if (selectedGame === "all") {
                setGameLog([]);
            } else {
                setGameLog(gameLog.filter(p=>p.gameName !== selectedGame));
            }
            localStorage.setItem("savedGame", JSON.stringify(gameLog));
            if(typeof window.deletePlaysFromCloud === "function") {
                await window.deletePlaysFromCloud(selectedGame);
            }
            const hasArchived = (window.lastArchivedPlays || []).some(p => selectedGame === "all" || p.gameName === selectedGame);
            if (hasArchived && typeof window.deleteArchivedGameFromCloud === "function"){
                const archivedMessage = selectedGame === "all" ? "all archived games" : 'the archived copy of "${selectedGame}"';
                if (confirm('Also delete ${archivedMessage}? This cannot be undone.')){
                    await window.deleteArchivedGameFromCloud(selectedGame);
                }
            }
            updateDashboard();
        });

