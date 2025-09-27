
import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import authorizedAxiosInstance from '~/utils/authorizedAxios'
// import { toast } from 'react-toastify'
import Button from '@mui/material/Button'
import { API_ROOT, TAB_URLS } from '~/utils/constants'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { handleLogoutAPI } from '~/apis'

import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'

import RbacpermissionVector52hz from '~/assets/RBACPERMISSION.png'
import { usePermission } from '~/hooks/usePermission'
import { permissions } from '~/config/rbacConfig'

function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
   // Hook kiểm tra quyền theo role user
  const { hasPermission } = usePermission(user?.role)
  // console.log(hasPermission(permissions.VIEW_ADMIN_TOOLS));

  useEffect(() => {
    const fetchData = async () => {
       const res = await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
  //      await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
  // await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
  //   await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
        // console.log('Data from API :',res.data)
        // const userInfoFromLocalStorage  = localStorage.getItem('userInfo')
        //  console.log('Data from local storeage: ',JSON.parse(userInfoFromLocalStorage))
        setUser(res.data)
    }
    fetchData()
  }, [])

    const handleLogout = async () => {
      // gọi api logout để xóa cookies phía BE
      await handleLogoutAPI()
    //  // nếu trường hợp dùng cookies thì xóa userInfo trong localStorage
    //   localStorage.removeItem('userInfo')
      // cuối cùng điều hướng về trang login
        navigate('/login')
    }

    // https://mui.com/material-ui/react-tabs/#experimental-api
    //func đơn giản có nhiệm vụ lấy ra giá trị tabs dựa theo url sau khi request trang
    // console.log(location);
    const getDefaultActiveTab = () => {
      let activeTab = TAB_URLS.DASHBOARD
      Object.values(TAB_URLS).forEach(tab => {
        if (location.pathname.includes(tab)) activeTab = tab
      })
      return activeTab
    }
    // https://mui.com/material-ui/react-tabs/#experimental-api
    const [tab, setTab] = useState(getDefaultActiveTab())


  const handleChange = (_event, newTab) => {
    setTab(newTab)
  }

  if (!user) {
    return (
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        width: '100vw',
        height: '100vh'
      }}>
        <CircularProgress />
        <Typography>Đang tải...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{
      maxWidth: '1120px',
      // marginTop: '1em',
      margin:'0 auto',
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '0 1em',
      gap: 2
    }}>
      {/* <Box as ={Link} to="https://github.com/ahihi102145?tab=repositories" >
        <a style={{ textDecoration: 'none' }} href="https://github.com/ahihi102145?tab=repositories" 
        target="_blank" rel="noreferrer">

         <Box
      component="img"
      sx={{ width: '100%', height: '180px', borderRadius: '6px', objectFit: 'cover' }}
      src={VecTor52hz}
      alt="VecTor52hz"
    />
          </a> */}
      
      <Alert severity="info" sx={{ '.MuiAlert-message': { overflow: 'hidden' }, width: { md :'max-content' } }}>
        Đây là trang Dashboard sau khi user:&nbsp;
        <Typography variant="span" sx={{ fontWeight: 'bold', '&:hover': { color: '#fdba26' } }}>{user?.email}</Typography>
        &nbsp; đăng nhập thành công thì mới cho truy cập vào.
      </Alert>

      <Alert severity="success" variant="outlined" sx={{ '.MuiAlert-message': { overflow: 'hidden' }, width: { md :'max-content' } }}>
        Role hiện tại của User đăng nhập là :&nbsp;
        <Typography variant="span" sx={{ fontWeight: 'bold', '&:hover': { color: '#fdba26' } }}>{user?.role}</Typography>
      </Alert>
      {/* khu vực phân quyền truy cập . sử dụng MUI tabs */}
       <TabContext value={tab}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="Vector 52hz RBAC">
            {hasPermission(permissions.VIEW_DASHBOARD) && (
              <Tab label="Dashboard" value={TAB_URLS.DASHBOARD} component={Link} to={'/dashboard'} />
            )}
            {hasPermission(permissions.VIEW_SUPPORT) && (
              <Tab label="Support" value={TAB_URLS.SUPPORT} component={Link} to={'/support'} />
            )}
            {hasPermission(permissions.VIEW_MESSAGES) && (
              <Tab label="Message" value={TAB_URLS.MESSAGE} component={Link} to={'/messages'} />
            )}
            {hasPermission(permissions.VIEW_REVENUE) && (
              <Tab label="Revenue" value={TAB_URLS.REVENUE} component={Link} to={'/revenue'} />
            )}
            {hasPermission(permissions.VIEW_ADMIN_TOOLS) && (
              <Tab label="Admin_tools" value={TAB_URLS.ADMIN_TOOLS} component={Link} to={'/admin_tools'} />
            )}
          </TabList>
        </Box>

        {/* Nội dung từng tab – chỉ render khi có quyền */}
        {hasPermission(permissions.VIEW_DASHBOARD) && (
          <TabPanel value={TAB_URLS.DASHBOARD}>
            <Alert severity="success" sx={{ width: 'max-content' }}>
              Nội dung trang Dashboard (mọi role có quyền sẽ thấy)
            </Alert>
          </TabPanel>
        )}

        {hasPermission(permissions.VIEW_SUPPORT) && (
          <TabPanel value={TAB_URLS.SUPPORT}>
            <Alert severity="success" sx={{ width: 'max-content' }}>
              Nội dung trang Support
            </Alert>
          </TabPanel>
        )}

        {hasPermission(permissions.VIEW_MESSAGES) && (
          <TabPanel value={TAB_URLS.MESSAGE}>
            <Alert severity="info" sx={{ width: 'max-content' }}>
              Nội dung trang Message
            </Alert>
          </TabPanel>
        )}

        {hasPermission(permissions.VIEW_REVENUE) && (
          <TabPanel value={TAB_URLS.REVENUE}>
            <Alert severity="warning" sx={{ width: 'max-content' }}>
              Nội dung trang Revenue
            </Alert>
          </TabPanel>
        )}

        {hasPermission(permissions.VIEW_ADMIN_TOOLS) && (
          <TabPanel value={TAB_URLS.ADMIN_TOOLS}>
            <Alert severity="error" sx={{ width: 'max-content' }}>
              Nội dung trang Admin Tools
            </Alert>
          </TabPanel>
        )}
      </TabContext>
        <Divider/>
      <Button 
        type='button'
        variant='contained' 
        color='primary'
        size='large'
        sx={{ mt: 2, maxWidth: 'min-content', alignSelf: 'flex-end' }}
        onClick={handleLogout}
      >
        Logout
      </Button>
      <Divider sx={{ my: 2 }} />

      <Box
        component="img"
        sx= {{ with :'77%' }}
        src={RbacpermissionVector52hz}
        alt="vector52hz"
      />
    </Box>

  )
}

export default Dashboard
