export let playbook=JSON.parse(localStorage.getItem("savedPlays")) || [];
export let  availableTags=JSON.parse(localStorage.getItem("savedTags")) || [];
export let  availableSchemes=JSON.parse(localStorage.getItem("savedSchemes")) || [];
export let  availableFormations=JSON.parse(localStorage.getItem("savedFormations")) || [];
export let gameLog = JSON.parse(localStorage.getItem("savedGame")) || [];
export function setGameLog(newLog){
    gameLog = newLog;
}
export function saveStateToStorage (key,value){
    localStorage.setItem(key, JSON.stringify(value));
}