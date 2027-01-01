const cruch=[["Cakes","images/cake.jpg","Soft, sweet celebration cakes made to your design."],
["Cupcakes","images/cupcakes.jpg","Cute, soft cupcakes for any occasion."],
["Pancakes","images/pancakes.jpg","Fluffy pancakes, sweet and filling."],
["Egg Roll","images/egg-roll.jpg","Crunchy outside, whole egg inside."],
["Meat Pie","images/meat-pie.jpg","Golden, flaky pie with rich meat filling."],
["Puff Puff","images/puff-puff.jpg","Soft, golden, sweet puff puff."],
["Cookies & Snacks","images/cookies.jpg","Fresh and crunchy, perfect for snacking and sharing."],
["Caramel Popcorn","images/popcorn.jpg","Sweet caramel crunch in every bite."],
["Shortbread Cookies","images/shortbread.jpg","Buttery, melt-in-your-mouth shortbread."]];
const mishai=[["Stir-Fried Noodles","images/stir-fried-noodles.jpg","Hot stir-fried noodles, mai shai style."],
["Egg Noodles","images/noodles.jpg","Tasty noodles with egg."],
["Sausage & Egg Noodles","images/sausage-noodles.jpg","Noodles loaded with sausage and egg."],
["Stir-Fried Spaghetti with Egg","images/spaghetti.jpg","1 takeaway + 1 egg: ₦1,500."],
["Special Mishai","images/mishai.jpg","The special mai shai combo."]];
const render=(id,items)=>document.getElementById(id).innerHTML=items.map(i=>`<article class="item"><img src="${i[1]}" alt="${i[0]}" loading="lazy"><div><h3>${i[0]}</h3><p>${i[2]}</p></div><a href="https://wa.me/2348081406349?text=${encodeURIComponent("Hello Gift, please how much is your "+i[0]+"?")}">Ask Price</a></article>`).join("");
render("menu-cruch",cruch); render("menu-mishai",mishai);
const reviews=["It was sweet and soft","Its big oo","Thank u very much, I appreciate it. Don't worry, I will refer you"];
document.getElementById("reviews").innerHTML=reviews.map(r=>`<article class="review"><div class="stars">★★★★★</div><p>"${r}"</p></article>`).join("");
function showMenu(which){
  document.getElementById("menu-cruch").style.display=which==="cruch"?"grid":"none";
  document.getElementById("menu-mishai").style.display=which==="mishai"?"grid":"none";
  document.getElementById("tab-cruch").classList.toggle("active",which==="cruch");
  document.getElementById("tab-mishai").classList.toggle("active",which==="mishai");
}
