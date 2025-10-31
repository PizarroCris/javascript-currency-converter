const USD = 0.87
const GBP = 1.14
const BRL = 0.16

const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer = document.querySelector('main footer')
const description = document.getElementById('description')
const result = document.getElementById('result')

amount.addEventListener('input', () => {
  const charactersRegex = /\D+/g
  amount.value = amount.value.replace(charactersRegex, '')
})

form.onsubmit = (event) => {
  event.preventDefault()

  switch (currency.value) {
    case 'USD':
      convertCurrency(amount.value, USD, 'US$')
      break
    case 'GBP':
      convertCurrency(amount.value, GBP, '£')
      break
    case 'BRL':
      convertCurrency(amount.value, BRL, 'R$')
      break
  }

}

function convertCurrency(amount, price, symbol){
  try {
    description.textContent = `${symbol} 1 = ${formatCurrencyEUR(price)}`

    let total = amount * price
    total = formatCurrencyEUR(total).replace('€', '')
    result.textContent = `${total} Euros`


    footer.classList.add('show-result')
  }  catch (error) {
    console.log(error)
    footer.classList.remove('show-result')
    alert('An error occurred while converting the currency.')
  }
}


function formatCurrencyEUR(value){
  return Number(value).toLocaleString('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  })
}