import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from '../features/auth/authSlice';
import { useNavigate } from "react-router-dom";


const AuthPage = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(email, password);

        if (email === "test@test.com" && password === "1234") {
            dispatch(login("fake-jwt-token"))
            navigate('/')
        } else {
            alert("Доступ запрещен!")
        }
    }


    return <form className="auth-form" onSubmit={handleSubmit}>
        <input type="email" placeholder="email" value={email} onChange={(e) => {
            setEmail(e.target.value)
        }} />
        <input type="password" placeholder="password" value={password} onChange={e => {
            setPassword(e.target.value)
        }} />
        <button className="btn" type="submit">
            Submit
        </button>
    </form>

}

export default AuthPage;