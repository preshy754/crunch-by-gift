const items=[["Cakes","images/cake.jpg","Soft, sweet celebration cakes made to your design."],
["Cookies","images/cookies.jpg","Fresh and crunchy, perfect for snacking and sharing."],
["Caramel Popcorn","images/popcorn.jpg","Sweet caramel crunch in every bite."],
["Spaghetti","images/spaghetti.jpg","Rich, saucy spaghetti cooked fresh to order."],
["Noodles","images/noodles.jpg","Hot, tasty noodles with plenty flavour."],
["Sausage Noodles","images/sausage-noodles.jpg","Noodles loaded with sausage, extra satisfying."],
["Meat Pie","images/meat-pie.jpg","Golden, flaky pie with rich meat filling."],
["Egg Roll","images/egg-roll.jpg","Crunchy outside, whole egg inside."],
["Mishai","images/mishai.jpg","Hot bread and egg, mai shai style."],
["Puff Puff","images/puff-puff.jpg","Soft, golden, sweet puff puff."],
["Cupcakes","images/cupcakes.jpg","Cute, soft cupcakes for any occasion."],
["Pancakes","images/pancakes.jpg","Fluffy pancakes, sweet and filling."],
["Shortbread","images/shortbread.jpg","Buttery, melt-in-your-mouth shortbread."]];
document.getElementById("menu").innerHTML=items.map(i=>`<article class="item"><img src="${i[1]}" alt="${i[0]}" loading="lazy"><div><h3>${i[0]}</h3><p>${i[2]}</p></div><a href="https://wa.me/2348081406349?text=${encodeURIComponent("Hello Gift, please how much is your "+i[0]+"?")}">Ask Price</a></article>`).join("");
const reviews=["It was sweet and soft","Its big oo","Thank u very much, I appreciate it. Don't worry, I will refer you"];
document.getElementById("reviews").innerHTML=reviews.map(r=>`<article class="review"><div class="stars">★★★★★</div><p>"${r}"</p></article>`).join("");

