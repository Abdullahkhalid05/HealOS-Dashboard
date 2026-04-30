'use client'

import { useState , useContext , createContext , ReactNode } from "react"
import {Doctor  , Nurse , Role} from '@/data/mockData'


type AuthUser = {
    role : Role
    data : Doctor | Nurse
}

type AuthContextType = {
    user : AuthUser | null
    login: (role : Role , data : Doctor | Nurse) => void
    logout: () => void

}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({children}:{children : ReactNode}) {
    const [user, setUser] = useState<AuthUser | null>(null)

    const login = (role : Role  , data : Doctor | Nurse) => setUser({role  , data})
    const logout = ()=> setUser(null)

    return(
        <AuthContext.Provider value={{user , login , logout}}>
           {children}
        </AuthContext.Provider>
    )
}
export function useAuth(){
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return context
}