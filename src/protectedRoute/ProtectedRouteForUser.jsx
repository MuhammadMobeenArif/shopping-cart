import{Navigate} from "react-router"
const ProtectedRouteForUser =({childern}) => {
    const user =JSON.parse (localStorage.getItem('users'))
    if(user?.role === "user") {
        return childern}
        else {return <Navigate to ={'/login'}/>}
}
export default ProtectedRouteForUser