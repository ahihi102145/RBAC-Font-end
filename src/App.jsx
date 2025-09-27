import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'
import Login from '~/pages/Login'
import Dashboard from '~/pages/Dashboard'
import AccessDenied from '~/pages/AccessDenied'
import RbacRoute from './compoments/RbacRoute'
import { permissions } from '~/config/rbacConfig'

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('userInfo'))
  } catch {
    return null
  }
}

const ProtectedRoutes = () => {
  const user = getUser()
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

const UnauthorizeRoutes = () => {
  const user = getUser()
  if (user) return <Navigate to="/dashboard" replace />
  return <Outlet />
}

// const RoleRoute = ({ allowRoles }) => {
//   const user = getUser()
//   const location = useLocation()
//   // Nếu chưa login, đẩy về login, nhớ kèm state "from" nếu muốn quay lại
//   if (!user) return <Navigate to="/login" replace state={{ from: location }} />
//   // Nếu đã login nhưng role không match -> Access Denied
//   if (!allowRoles.includes(user.role)) return <Navigate to="/access-denied" replace />
//   return <Outlet />
// }

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Chưa đăng nhập mới được vào /login */}
      <Route element={<UnauthorizeRoutes />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Đã đăng nhập mới vào được các trang dưới */}
      <Route element={<ProtectedRoutes />}>
        {/* <Outlet /> của react-router-dom sẽ chạy vào các child route trong này */}

        {/* 
    Tất cả element ở đây đều gọi tới cùng component Dashboard 
    vì chúng ta đang gom chung các pages dưới dạng tabs 
    và code hết trong component Dashboard này để test cho gọn, 
    thực tế có thể sẽ tách pages và component khác nhau tuỳ dự án nhé.
  */}

        {/* 
    Nếu RoleAccessRoute viết code theo cách trả về Outlet 
    thì dùng cách này (cách này thường dùng cho dự án xài react-router-dom 
    ver mới từ 6.x.x trở lên) hiện đại và dễ bảo trì hơn 
  */}
        <Route element={<RbacRoute requiredPermission={permissions.VIEW_DASHBOARD} />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        {/* 
    Nếu RoleAccessRoute viết code theo cách trả về children 
    thì dùng cách này (cách này thường dùng cho dự án xài react-router-dom 
    ver cũ từ 5.x.x trở xuống) 
  */}
        {/* <Route
    path="/dashboard"
    element={
      <RbacRoute requiredPermission={permissions.VIEW_DASHBOARD}>
        <Dashboard />
      </RbacRoute> 
    }/> */}

        <Route element={<RbacRoute requiredPermission={permissions.VIEW_SUPPORT} />}>
          <Route path="/support" element={<Dashboard />} />
          {/* <Route path="/support/update" element={<Dashboard />} />
      <Route path="/support/delete" element={<Dashboard />} /> */}
        </Route>
        <Route element={<RbacRoute requiredPermission={permissions.VIEW_MESSAGES} />}>
          <Route path="/messages" element={<Dashboard />} />
        </Route>
        <Route element={<RbacRoute requiredPermission={permissions.VIEW_REVENUE} />}>
          <Route path="/revenue" element={<Dashboard />} />
        </Route>
        <Route element={<RbacRoute requiredPermission={permissions.VIEW_ADMIN_TOOLS} />}>

          <Route path="/admin_tools" element={<Dashboard />} />
        </Route>

      </Route>


      <Route path="/access-denied" element={<AccessDenied />} />

      {/* 404 */}
      <Route path="*" element={<div>404 not found</div>} />
    </Routes>
  )
}

export default App
