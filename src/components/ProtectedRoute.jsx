
// import { Navigate, Outlet } from 'react-router-dom';

// import { useAuth } from '../context/AuthContext';

// function ProtectedRoute({ allowedRole }) {

//     const { user } = useAuth();

//     // User not logged in
//     if (!user) {
//         return <Navigate to="/login" replace />;
//     }

//     // Wrong role
//     if (user.role !== allowedRole) {

//         if (user.role === 'ADMIN') {
//             return <Navigate to="/admin/dashboard" replace />;
//         }

//         return <Navigate to="/profile" replace />;
//     }

//     return <Outlet />;
// }

// export default ProtectedRoute;




import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ allowedRole }) {

    const { user } = useAuth();

    if (!user) {

        const loginPath =
            allowedRole === 'ADMIN'
                ? '/admin/login'
                : '/login';

        return <Navigate to={loginPath} replace />;

    }

    if (user.role !== allowedRole) {

        if (user.role === 'ADMIN') {
            return <Navigate to="/admin/dashboard" replace />;
        }

        return <Navigate to="/profile" replace />;

    }

    return <Outlet />;

}

export default ProtectedRoute;

