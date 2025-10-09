import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [user, setUser] = useState({
        email: '',
        password: '',
    })

    const navigate = useNavigate()

    const handleChange = (event) => {
        const { value, name } = event.target
        setUser({
            ...user,
            [name]: value
        })

    }

   const handleUserSubmit = (event) => {
        event.preventDefault()
        fetch('https://vigilant-space-dollop-7vwwrgw4rwwjhrrr6-3001.app.github.dev/api/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        })
            .then(response => {
                if (response.status === 200) {
                    alert('Bienvenido')
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                if(data.access_token){
                    localStorage.setItem('token', data.access_token)
                    navigate("/demo")
                }
            })
            .catch(error => console.log(error))
    }

    console.log(user)

    return (
        <div className="p-5 m-auto">
            <form className="p-5" onSubmit={handleUserSubmit}>
                <h1 className="h3 mb-3 fw-normal"> Please sign in</h1>

                <div className="form-floating">
                    <input onChange={handleChange} name="email" type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                    <label for="floatingInput">Email address</label>
                </div>

                <div className="form-floating">
                    <input onChange={handleChange} name="password" type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                    <label for="floatingPassword">Password</label>
                </div>

                <button className="btn btn-primary w-100 py-2" type="submit">Login</button>
                <p className="mt-5 mb-3 text-body-secondary">© 2017–2025</p>
            </form>
        </div>
    );
};

export default Login;