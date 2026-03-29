const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
];
const numbers = [..."0123456789"];
const symbols = [..."~`!@#$%^&*()-_=+[{]}|\\:;<>.?/"];

function getCharacterPool() {
	let pool = [...letters];
	if (document.getElementById("includeNumbers").checked){
		pool = pool.concat(numbers);
	}
	if (document.getElementById("includeSymbols").checked){
		pool = pool.concat(symbols);
	}
	return pool;
}

function getRandomCharacter() {
	const characters = getCharacterPool();
	let randomIndex = Math.floor(Math.random() * characters.length);
	let randomChar = characters[randomIndex];
	return randomChar
}

function generatePassword() {
	const lengthInput = document.getElementById("length").value;
	const length = lengthInput ? parseInt(lengthInput) : 12;

	let password = "";
	for (let i = 0; i < length; i++) {
		let randomCharacter = getRandomCharacter()
		password += randomCharacter
	}
	return password
}

function getPasswords(){
	let password1 = generatePassword()
	document.getElementById("pass1").textContent = password1
	let password2 = generatePassword()
	document.getElementById("pass2").textContent = password2
}