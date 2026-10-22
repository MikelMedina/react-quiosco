import { Link } from 'react-router-dom'
import { createRef, useState } from 'react'
import Alerta from '../components/Alerta';
import { useAuth } from '../hooks/useAuth';


export default function Registro() {

    const nameRef = createRef();
    const emailRef = createRef();
    const passwordRef = createRef();
    const passwordConfirmationRef = createRef();

    const [errores, setErrores] = useState([])
    const {registro} = useAuth({middleware: 'guest', url : '/'})

    const handleSubmit = async e => {
        e.preventDefault();

        const datos = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmationRef.current.value
        }

        registro(datos, setErrores)

    }

    return (
        <> 
            <h1 className="text-4xl font-black">Crea tu Cuenta</h1>
            <p>Crea tu Cuenta llenando el formulario</p>

            <div className="bg-white shadow-md rounded-md mt-10 px-5 py-10">
                <form
                    noValidate
                    onSubmit={handleSubmit}
                >

                    {errores ? errores.map((error, i) => <Alerta key={i}>{error}</Alerta>) : null}
                    <div className="mb-4">
                        <label 
                            htmlFor="name"
                            className="tex-slate-800"
                        >
                            Nombre
                        </label>
                        <input 
                            type="text" 
                            id="name"  
                            className="mt-2 w-full p-3 bg-gray-50"
                            name="name"
                            placeholder="Tu Nombre"
                            ref={nameRef}
                        />
                    </div>

                    <div className="mb-4">
                        <label 
                            htmlFor="email"
                            className="tex-slate-800"
                        >
                            Email
                        </label>
                        <input 
                            type="text" 
                            id="email"  
                            className="mt-2 w-full p-3 bg-gray-50"
                            name="email"
                            placeholder="Tu Email"
                            ref={emailRef}
                        />
                    </div>
                    
                    <div className="mb-4">
                        <label 
                            htmlFor="password"
                            className="tex-slate-800"
                        >
                            Password
                        </label>
                        <input 
                            type="password" 
                            id="password"  
                            className="mt-2 w-full p-3 bg-gray-50"
                            name="password"
                            placeholder="Tu Password"
                            ref={passwordRef}
                        />
                    </div>
                
                    <div className="mb-4">
                        <label 
                            htmlFor="password_confirmation"
                            className="tex-slate-800"
                        >
                            Repetir Password
                        </label>
                        <input 
                            type="password" 
                            id="password_confirmation"  
                            className="mt-2 w-full p-3 bg-gray-50"
                            name="password_confirmation"
                            placeholder="Repite tu Password"
                            ref={passwordConfirmationRef}
                        />
                    </div>

                    <input 
                        type="submit" 
                        className="bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer" 
                        value="Crear Cuenta" 
                    />

                </form>

            </div>

            <nav className="mt-5">
                <Link to="/auth/login">
                    ¿Ya tienes cuenta? Inicia Sesión
                </Link>
            </nav>
        </>


    )
}
