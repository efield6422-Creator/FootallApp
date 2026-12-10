import { availableSchemes, availableTags, availableFormations, playbook } from '../../core/state.js';
import { schemesArray, tagsArray, formationsArray } from '../logger/logger.js';

//Load Schemes
        let schemesContainer = document.getElementById("schemesContainer");
        let newSchemeInput = document.getElementById("newSchemeInput");
        let addSchemeButton = document.getElementById("addSchemeButton");
        addSchemeButton.onclick = function addScheme(){
            let newScheme = newSchemeInput.value.trim();
            if(newScheme && !availableSchemes.includes(newScheme)){
                availableSchemes.push(newScheme);
                //saves to browser history
                localStorage.setItem("savedSchemes", JSON.stringify(availableSchemes));
                loadSchemes();
                newSchemeInput.value = "";
            }
        };

//create foramtions display btns
        let formationContainer = document.getElementById("formationContainer");
        let newformationInput = document.getElementById("newFormationInput"); 
        let addformationButton = document.getElementById("addFormationButton");
        addformationButton.onclick = function addFormation(){
            let newFormation = newFormationInput.value.trim();
            if(newFormation && !availableFormations.includes(newFormation)){
                availableFormations.push(newFormation);
                localStorage.setItem("savedFormations", JSON.stringify(availableFormations));
                loadFormations();
                newFormationInput.value = "";
            }
        };

        // Create/display new plays from input field
        let playbookContainer = document.getElementById("playbookContainer");
        let newPlayInput = document.getElementById("newPlayInput"); 
        let activeScheme = document.getElementById("playSchemeDropdown").value;
        let addPlayButton = document.getElementById("addPlayButton");
        addPlayButton.onclick = function addPlay(){
            let newPlay = newPlayInput.value.trim();
            let exists = playbook.some(p=>(typeof p === "object" ? p.play:p) === newPlay);
            if(newPlay && !exists){
                let activeScheme = document.getElementById("playSchemeDropdown").value;
                if (activeScheme === "" || activeScheme===null){
                    return;
                }
                playbook.push({play:newPlay, scheme:activeScheme});
                localStorage.setItem("savedPlays", JSON.stringify(playbook));
                loadPlaybook();
                newPlayInput.value = "";
            }
        };
        //load avaiable tags from local storage
        let tagsContainer = document.getElementById("tagsContainer");
        let newTagInput = document.getElementById("newTagInput");
        let addTagButton = document.getElementById("addTagButton");
        addTagButton.onclick = function addTag(){
            let newTag = newTagInput.value.trim();
            if(newTag && !availableTags.includes(newTag)){
                availableTags.push(newTag);
                localStorage.setItem("savedTags", JSON.stringify(availableTags));
                loadTags();
                newTagInput.value = "";
            }
        };

export function loadSchemes(){
            let container = document.getElementById("schemesContainer");
            container.innerHTML="";
            document.getElementById("playSchemeDropdown").innerHTML = "<option value=''>Select a Scheme...</option>"; //clear the selction of old buttons
            //loops through each scheme to ensure no cop y and add X to each button
            availableSchemes.forEach(scheme=>{
                let wrapper=document.createElement("span");
                wrapper.classList.add("btn-pill");
                wrapper.style.marginRight="8px";
                //create options for dropdown for attachin gplay to a scheme
                let option = document.createElement("option");
                option.value = scheme;
                option.textContent = scheme;
                //change background color for used/unused buttons
                let button=document.createElement("button");
                button.classList.add("select-btns");
                button.type="button";
                button.innerText=scheme;
                //#ff6b00 highlight seleceted
                if (schemesArray.includes(scheme)){
                    button.classList.add('selected');
                }
                button.onclick=function(){
                    let index=schemesArray.indexOf(scheme);
                    if (index===-1){
                        schemesArray.push(scheme);
                        button.classList.add('selected');
                    } else{
                        schemesArray.splice(index,1);
                        button.classList.remove('selected');
                    }
                    loadPlaybook();
                };
                let deleteBtn=document.createElement("button");
                deleteBtn.classList.add("delete-btn");
                deleteBtn.type="button";
                deleteBtn.innerText="X";
                deleteBtn.onclick=function(){
                    //remove stored schemes list
                    let sIndex=availableSchemes.indexOf(scheme);
                    if (sIndex!==-1) availableSchemes.splice(sIndex,1);
                    //remove from currently active selction
                    let selIndex=schemesArray.indexOf(scheme);
                    if (selIndex!==-1) schemesArray.splice(selIndex,1);
                    //update local storage
                    localStorage.setItem("savedSchemes", JSON.stringify(availableSchemes));
                    loadSchemes();
                };
                wrapper.appendChild(button);
                wrapper.appendChild(deleteBtn);
                document.getElementById("playSchemeDropdown").appendChild(option);
                container.appendChild(wrapper);
            });
        }
        export function loadTags(){
            let container = document.getElementById("tagsContainer");
            container.innerHTML = ""; //clear old buttons
            //loop through each play in our array
            availableTags.forEach(tag=> {
                let wrapper=document.createElement("span");
                wrapper.classList.add("btn-pill");
                wrapper.style.marginRight="8px";
                //New Element Button
                let button = document.createElement("button");
                button.classList.add("select-btns");
                button.type = "button";
                button.innerText = tag;
                //Set What Happens when You Click Play
                button.onclick = function(){
                    console.log(tag);
                    let index=tagsArray.indexOf(tag);
                    if(index===-1){
                        tagsArray.push(tag);
                        //highlight button clicked
                        button.classList.add('selected');
                    } else {
                        tagsArray.splice(index,1);
                        button.classList.remove('selected');
                    };
                };
                //add delete button for each tag
                let deleteTagBtn = document.createElement("button");
                deleteTagBtn.classList.add("delete-btn");
                deleteTagBtn.type = "button";
                deleteTagBtn.innerText = "X";
                deleteTagBtn.onclick=function(){
                    //remove stored tags list
                    let tIndex=availableTags.indexOf(tag);
                    if (tIndex!==-1) availableTags.splice(tIndex,1);
                    //remove from currently active selction
                    let selIndex=tagsArray.indexOf(tag);
                    if (selIndex!==-1) tagsArray.splice(selIndex,1);
                    //update local storage
                    localStorage.setItem("savedTags", JSON.stringify(availableTags));
                    loadTags();
                };
                //add the new button to conatiner
                wrapper.appendChild(button);
                wrapper.appendChild(deleteTagBtn);
                container.appendChild(wrapper);
            });
        }
        //load avaiable tags
        loadTags();

//Load foramtions
export function loadFormations(){
            let container = document.getElementById("formationsContainer");
            container.innerHTML = ""; //clear old buttons
            //loop through each play in our array
            availableFormations.forEach(formation=> {
                let wrapper=document.createElement("span");
                wrapper.classList.add("btn-pill");
                wrapper.style.marginRight="8px";
                //New Element Button
                let button = document.createElement("button");
                button.classList.add("select-btns");
                button.type = "button";
                button.innerText = formation;
                //Set What Happens when You Click Play
                button.onclick = function(){
                    console.log(formation);
                    let index=formationsArray.indexOf(formation);
                    if(index===-1){
                        formationsArray.push(formation);
                        //highlight button clicked
                        button.classList.add('selected');
                    } else {
                        formationsArray.splice(index,1);
                        button.classList.remove('selected');
                    };
                };
                //add delete button for each formation
                let deleteFormationBtn = document.createElement("button");
                deleteFormationBtn.classList.add("delete-btn");
                deleteFormationBtn.type = "button";
                deleteFormationBtn.innerText = "X";
                deleteFormationBtn.onclick=function(){
                    //remove stored tags list
                    let fIndex=availableFormations.indexOf(formation);
                    if (fIndex!==-1) availableFormations.splice(fIndex,1);
                    //remove from currently active selction
                    let selsIndex=formationsArray.indexOf(formation);
                    if (selsIndex!==-1) formationsArray.splice(selsIndex,1);
                    //update local storage
                    localStorage.setItem("savedFormations", JSON.stringify(availableFormations));
                    loadFormations();
                };
                //add the new button to conatiner
                wrapper.appendChild(button);
                wrapper.appendChild(deleteFormationBtn);
                container.appendChild(wrapper);
            });
        }
        //load avaiable tags
        loadFormations();
        export function loadPlaybook(){
                    let container = document.getElementById("playbookContainer");
                    container.innerHTML = ""; //clear old buttons
                    let playsToDisplay = playbook.filter(function(play){
                        if (schemesArray.length ===0) return true;
                        let playScheme = typeof play === "object" ? play.scheme: "";
                        return schemesArray.includes(playScheme);
                    });
                    // lopp through filtered list
                    playsToDisplay.forEach(function(play){
                    //loop through each play in our array
                        //New Element Button
                        let button = document.createElement("button");
                        button.classList.add("select-btns");
                        button.type = "button";
                        let playName = typeof play === "object" ? play.play : play;
                        let schemeName = typeof play === "object" ? play.scheme : "";
                        button.innerText = playName;
                        //Set What Happens when You Click Play
                        button.onclick = function(){
                            const selectedInput = document.getElementById("selectedPlay");
                            const isAlreadySelected = (selectedInput.value === playName);
                            document.querySelectorAll("#playbookContainer .select-btns").forEach(btn=>btn.classList.remove('selected'));
                            //highlight button clicked/Clear color is clicked again
                            if (isAlreadySelected){
                                selectedInput.value = "";
                                schemesArray.length=0;
                                loadSchemes();
                            } else {
                                button.classList.add('selected');
                                selectedInput.value = playName;
                            }
                            //Save Selected PLay into Hidden Input
                            schemesArray.length=0;
                            let schemesBtns = document.querySelectorAll("#schemesContainer .select-btns")
                            schemesBtns.forEach(btn => btn.classList.remove('selected'));
                            console.log("looking for scheme:", schemeName)
                            if (schemeName){
                                schemesArray.push(schemeName);
                                schemesBtns.forEach(function(schemeBtn){
                                    if (schemeBtn.innerText.trim() === schemeName.trim()){
                                        schemeBtn.classList.add('selected');
                                    }
                                });
                            }
                        };
                        let deletePlayBtn = document.createElement("button");
                        deletePlayBtn.classList.add("delete-btn");
                        deletePlayBtn.type = "button";
                        deletePlayBtn.innerText = "X";
                        deletePlayBtn.onclick = function(){
                            let index = playbook.indexOf(play);
                            playbook.splice(index,1);
                            localStorage.setItem("savedPlays", JSON.stringify(playbook));
                            loadPlaybook();
                        };
                        //add the new button to conatiner
                        let wrapper = document.createElement("span");
                        wrapper.classList.add("btn-pill");
                        wrapper.appendChild(button);
                        wrapper.appendChild(deletePlayBtn);
                        container.appendChild(wrapper);
                    });
                }