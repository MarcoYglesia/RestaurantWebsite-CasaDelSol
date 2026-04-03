async function getTeams() {
    let response = await fetch("/allteams");
    let data = await response.json();

    let list = document.getElementById("teamList");
    list.innerHTML = "";

    data.forEach(team => {
        let item = document.createElement("li");
        item.className = "list-group-item";
        item.textContent = JSON.stringify(team);
        list.appendChild(item);
    });
}