const courses = [
  {name:"Soups & bread", groups:[
    {h:"Soups", items:["Chicken Chestnut Soup (D)","American Seafood Bisque (D)(G)(Sf)"]},
    {h:"Bread & cheese display", items:["Variety of festive breads & cheese","Assorted bread rolls (G)(D)(N)"]}
  ]},
  {name:"Salads & terrines", groups:[
    {h:"Salad corner", items:["Russian Salad (E)","Bean Salad with Citrus Segment (D)(V)","Tuna Niçoise (E)(Sf)","Greek Salad (D)(V)","Moroccan Quinoa Salad (V)","Roasted Beetroot Goat Cheese Salad (V)(D)","Smoked Turkey and Butternut Salad (G)(D)"]},
    {h:"Terrines", items:["Salmon Terrine (D)(E)(F)","Country Side Terrine (D)(E)(N)","Duck & Figs Terrine (D)(E)"]},
    {h:"Raw salad bar", items:["Garden greens, shoots & sprouts: white & red endive, frisée, Italian baby spinach, mesclun, wheat lolo rosso, snow pea sprouts, cherry & plum tomatoes, radicchio, cucumber, red radish, carrots, shaved fennel, lemon wedges"]},
    {h:"Condiments", items:["Extra virgin olive oil, balsamic vinegar, caesar dressing, cocktail dressing, lemon dressing, basil dressing, herb dressing, oily anchovies, sundried tomatoes, capers, apple capers, black olives, green olives, baby gherkins"]}
  ]},
  {name:"Cold mezze & antipasti", groups:[
    {h:"Cold mezze", items:["Hummus (V)(S)","Avocado Hummus (V)(S)","Moutabel (D)(V)(S)","Muhammara (G)(V)(N)","Arabic pickles (V)"]},
    {h:"Antipasti", items:["Grilled asparagus (V)(D)","Grilled roasted peppers (V)(D)","Roasted zucchini","Roasted pumpkin (V)(D)","Roasted fennel (V)(D)","Roasted garlic (V)","Grilled mushrooms (V)(D)","Roasted onions (V)"]}
  ]},
  {name:"Hot lamp & carvery", groups:[
    {h:"Hot lamp", items:["Homemade chicken spring roll (G)","Assorted dim sum (S)(G) & condiments"]},
    {h:"Live pizza station", items:["Pepperoni / 4 cheese pizza","Margherita (D)(G)"]},
    {h:"Carvery", items:["Roast turkey with trimmings: sage stuffing, giblet gravy & cranberry sauce (D)(G)","Slow cooked beef rump with gravy (D)(G)","Yorkshire pudding (D)(G)(E)"]}
  ]},
  {name:"Main course", groups:[
    {h:"Main course", items:["Coq au vin (contains alcohol) (D)","Confit duck leg, braised red cabbage (D)","Mashed potato truffle (D)(V)","Pan seared seabass, butter lemon caper sauce (D)","Seafood thermidor (D)(G)(Sf)","Glazed winter vegetables (D)(V)","Sautéed Brussels with bacon (D)","Wild mushroom rice (D)(V)"]}
  ]},
  {name:"Desserts", groups:[
    {h:"Desserts", items:["Mini mince pie (D)(G)(E)(N)","Christmas plum cake (D)(G)(E)(N)","Panettone (D)(G)(E)(N)","Christmas stollen (D)(G)(E)(N)","Pumpkin pie (D)(G)(E)","Red velvet yule log (D)(G)(E)","Snowflake’s tiramisu (D)(G)(E)","Pink pepper & chocolate fudge","Raspberry mousse (D)(G)(E)(N)","Green apple caramel mousse (D)(G)(E)","Passion fruit panna cotta (D)(G)(E)","Raspberry mousse (D)(G)(E)","Freshly cut chunky fruit salad","Assorted fresh whole fruits"]},
    {h:"Hot dessert", items:["Christmas plum pudding with crème anglaise (D)(G)(E)(N)"]}
  ]}
];
const chips=document.getElementById('chips'), sec=document.getElementById('sec');
function show(i){
  [...chips.children].forEach((c,j)=>c.classList.toggle('on', i===j));
  const codes=/((?:\((?:SF|Sf|Se|D|G|N|S|E|V|M|F)\)\s*)+)/g;
  sec.innerHTML = courses[i].groups.map(g=>'<h3>'+g.h.replace(codes,m=>'<span class="al">'+m.trim()+'</span>')+'</h3>'+'<ul class="dishes">'+g.items.map(x=>'<li>'+x.replace(codes,m=>'<span class="al">'+m.trim()+'</span>')+'</li>').join('')+'</ul>').join('');
}
courses.forEach((c,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=c.name;b.onclick=()=>show(i);chips.appendChild(b);});
show(0);
