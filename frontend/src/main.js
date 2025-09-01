const login_finsh = document.querySelector('#login-submit-btn')
const login_email = document.querySelector('input#login-email')
const login_password = document.querySelector('input#login-password')
login_finsh.addEventListener('click', async e => {
	e.preventDefault()
	if (!(login_email.value == '' || login_password.value == '')) {
		const res = await fetch('http://localhost:3000/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				email: login_email.value,
				password: login_password.value,
			}),
		})
		if (res.ok) {
			const data = await res.json()
			alert(data.message)
		} else {
			const err = await res.json()
			alert(err.message)
		}
	} else {
	}
})

// -------------------
const signup_finsh = document.querySelector('#signup-submit-btn')
const signup_name = document.querySelector('input#signup-name')
const signup_email = document.querySelector('input#signup-email')
const signup_password = document.querySelector('input#signup-password')


signup_finsh.addEventListener('click', async e => {
	e.preventDefault()
	const username = signup_name.value
	const email = signup_email.value
	const password = signup_password.value
	const rest = await fetch('http://localhost:3000/register', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ username, email, password }),
	})
	const data1 = await rest.json()
	alert(data1.message)
})