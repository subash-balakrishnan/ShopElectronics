
import {
    createContext,
    useContext,
    useState
} from 'react';

import db from '../data/db.json';

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('currentUser');

        return savedUser ? JSON.parse(savedUser) : null;
    });

    // Login function
    const login = (email, password, expectedRole) => {

        const storedUsers = JSON.parse(
            localStorage.getItem('users') || 'null'
        );

        const users = storedUsers || db.users;

        const foundUser = users.find(
            (item) =>
                item.email.toLowerCase() === email.toLowerCase() &&
                item.password === password &&
                item.role === expectedRole
        );

        if (!foundUser) {
            return {
                success: false,
                message: 'Invalid email or password.'
            };
        }

        const loggedInUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
            role: foundUser.role
        };

        localStorage.setItem(
            'currentUser',
            JSON.stringify(loggedInUser)
        );

        setUser(loggedInUser);

        return {
            success: true,
            user: loggedInUser
        };
    };

    // Registration function
    const register = (name, email, password) => {

        const storedUsers = JSON.parse(
            localStorage.getItem('users') || 'null'
        );

        const users = storedUsers || db.users;

        const existingUser = users.find(
            (item) =>
                item.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            return {
                success: false,
                message: 'Email already registered.'
            };
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role: 'CUSTOMER'
        };

        const updatedUsers = [...users, newUser];

        localStorage.setItem(
            'users',
            JSON.stringify(updatedUsers)
        );

        return {
            success: true
        };
    };

    // Logout function
    const logout = () => {

        localStorage.removeItem('currentUser');

        setUser(null);

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook
export function useAuth() {
    return useContext(AuthContext);
}
