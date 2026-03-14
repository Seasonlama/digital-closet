let clothes = [];
// Toggle upload form
function toggleForm(){

let form = document.getElementById("uploadCard");

if(form.style.display === "block"){
form.style.display = "none";
}else{
form.style.display = "block";
}

}

function addClothing(){

let category = prompt("Enter clothing type (shirt, pants, shoes)");

if(!category) return;

let image = prompt("Enter image URL");

clothes.push({
category:category,
image:image
});

renderCloset();

}

function renderCloset(){

let closet = document.getElementById("closet");

if(clothes.length === 0){
closet.innerHTML = `<p class="empty">Your closet is empty. Add some clothing items to get started!</p>`;
return;
}

let html = `<div class="grid">`;

clothes.forEach(item=>{
html += `
<div class="item">
<img src="${item.image}">
<p>${item.category}</p>
</div>
`;
});

html += `</div>`;

closet.innerHTML = html;

document.getElementById("count").innerText = clothes.length;

}

function randomizeOutfit(){

if(clothes.length === 0){
alert("Closet is empty");
return;
}

let random = clothes[Math.floor(Math.random()*clothes.length)];

alert("Today's outfit: " + random.category);

}
