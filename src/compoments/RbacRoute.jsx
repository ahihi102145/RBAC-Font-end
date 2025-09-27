import { Navigate, Outlet } from 'react-router-dom'
import { usePermission } from '~/hooks/usePermission'
import { roles } from '~/config/rbacConfig'

function RbacRoute ({
    requiredPermission, 
    redirectTo = 'access-denied',
    // eslint-disable-next-line no-unused-vars
    children //thường dùng cho dự án react-router-dom ver cũ từ 5.x.x trở xuống
}) {
    const user =JSON.parse(localStorage.getItem('userInfo'))
    const userRole = user?.role || roles.CLIENT

    const { hasPermission } = usePermission(userRole)
    //nếu như user k có quyền hạn -> điều hướng tới page access-denied
    if (!hasPermission(requiredPermission)) {
    return <Navigate to={redirectTo} replace={true}/>
    }

    //dùng Outlet (dùng với dự án xài  react-router-dom ver mới từ 6.x.x trở lên) hiện đại và dễ bảo trì
    return <Outlet/>
    // dùng children (dùng cho dự án với react-router-dom ver cũ từ 5.x.x trở xuống)
    // return children
}

export default RbacRoute
