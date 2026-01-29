const list = document.querySelector("ul")

const buttonShowAll = document.querySelector(".show-All")
const buttonMapAll = document.querySelector(".map-All")
const sumAll = document.querySelector(".sum-all")

function showAll(productsArray) {
  let myLi = ""
  productsArray.forEach(product => {
    myLi += `
  <li>
    <img src=${product.src}>
    <p>${product.name}</p>
    <p class="item-price">R$ ${product.price}</p>

  </li>
  `
  })
  list.innerHTML = myLi
}

function MapAllItens() {
  const newPrices = menuOptions.map((product) => ({
    //name: product.name,
    ...product,//colocando essa linha spread operator, posso acrescentar apenas o que quero alterar
    price: product.price * 0.9,
    //vegan: product.vegan,
    //src: product.src
    
  }))
showAll(newPrices)
}
function sumAllItens(){
  const totalValue = menuOptions.reduce((acc, curr)=>acc + curr.price, 0)
  
  list.innerHTML=`
 <li>
        <p>o valor total dos itens é R$ ${totalValue}</p>

  </li>
  `
console.log (totalValue)
}

buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', MapAllItens)
sumAll.addEventListener('click', sumAllItens)