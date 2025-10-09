import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [user, setUser] = useState({
        email: '',
        password: '',
        name: ''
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
        event.preventDefault();
        fetch('https://vigilant-space-dollop-7vwwrgw4rwwjhrrr6-3001.app.github.dev/api/user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(err => { throw new Error(err.msg || 'Error al registrar el usuario') });
                }
                return response.json();
            })
            .then(data => {
                if (data.access_token) {
                    localStorage.setItem('token', data.access_token);
                    navigate("/demo");
                } else {
                    alert("Registro exitoso, pero no se pudo iniciar sesión automáticamente.");
                }
            })
            .catch(error => {
                console.error("Error en el registro:", error);
                alert(error.message);
            });
    };

    return (
        <div className="p-5 m-auto">
            <form className="p-5" onSubmit={handleUserSubmit}>
                <h1 className="h3 mb-3 fw-normal"> Please sign in</h1>

                <div className="form-floating">
                    <input onChange={handleChange} name="name" type="text" className="form-control" id="floatingInput" placeholder="Paulo Maracara" />
                    <label for="floatingInput">Full name</label>
                </div>

                <div className="form-floating">
                    <input onChange={handleChange} name="email" type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                    <label for="floatingInput">Email address</label>
                </div>

                <div className="form-floating">
                    <input onChange={handleChange} name="password" type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                    <label for="floatingPassword">Password</label>
                </div>

                <button className="btn btn-primary w-100 py-2" type="submit">Sign in</button>
                <p className="mt-5 mb-3 text-body-secondary">© 2017–2025</p>
            </form>
        </div>
    );
};

export default Register;