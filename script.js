const items=[["Cakes","images/cake.jpg","Soft, sweet celebration cakes made to your design."],
["Cookies","images/cookies.jpg","Fresh and crunchy, perfect for snacking and sharing."],
["Caramel Popcorn","images/popcorn.jpg","Sweet caramel crunch in every bite."]];
document.getElementById("menu").innerHTML=items.map(i=>`<article class="item"><img src="${i[1]}"><div><h3>${i[0]}</h3><p>${i[2]}</p></div><a href="https://wa.me/2348081406349?text=${encodeURIComponent("Hello Gift, please how much is your "+i[0]+"?")}">Ask Price</a></article>`).join("");
const reviews=["It was sweet and soft","Its big oo","Thank u very much, I appreciate it. Don't worry, I will refer you"];
document.getElementById("reviews").innerHTML=reviews.map(r=>`<article class="review"><div class="stars">★★★★★</div><p>"${r}"</p></article>`).join("");
