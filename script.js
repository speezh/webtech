console.log('Привет, мир!')
let userName = prompt('Как вас зовут?')
alert('Привет, ' + userName + '!')

const myButton = document.getElementById('myBtn')
myButton.addEventListener('click', function () {
	alert('Кнопка нажата!')
})

const myButton1 = document.getElementById('myBtn1')
let i = 0
myButton1.addEventListener('click', function () {
	i += 1
	console.log('Клик!', i)
})
