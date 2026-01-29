const list = document.querySelector("ul")

const buttonShowAll = document.querySelector(".show-All")
const buttonMapAll = document.querySelector(".map-All")
const sumAll = document.querySelector(".sum-all")
const filterAll = document.querySelector(".filter-all")

function formatCurrency(value) {
  return  value.toLocaleString('pt-br', {
     style: 'currency',
      currency: 'BRL',
     })
}

function showAll(productsArray) {
  let myLi = ""
  productsArray.forEach(product => {
    myLi += `
  <li>
    <img src=${product.src}>
    <p>${product.name}</p>
    <p class="item-price"> ${formatCurrency(product.price)}</p>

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
function sumAllItens() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)

  list.innerHTML = `
 <li>
        <p>o valor total dos itens é ${formatCurrency(totalValue)}</p>

  </li>
  `
  console.log(totalValue)
}
function filterAllItens() {
  const filterJustVegan = menuOptions.filter((product) => product.vegan)
  showAll(filterJustVegan)
}


buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', MapAllItens)
sumAll.addEventListener('click', sumAllItens)
filterAll.addEventListener('click', filterAllItens)