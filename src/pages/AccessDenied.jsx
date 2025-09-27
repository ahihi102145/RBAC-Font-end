import { Box, Typography, Button } from '@mui/material'
import LockPersonIcon from '@mui/icons-material/LockPerson'
import { Link } from 'react-router-dom'

function AccessDenied() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        textAlign: 'center',
        gap: 2,
        flexDirection: 'column'
      }}
    >
      <LockPersonIcon sx={{ fontSize: 84 }} />
      <Typography variant="h3" fontWeight={700}>
        403 — Access Denied
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520 }}>
        Bạn không có quyền truy cập trang này. Vui lòng đăng nhập bằng tài khoản có quyền phù hợp
        hoặc quay lại trang trước.
      </Typography>

      <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
        <Button component={Link} to="/login" variant="contained" size="large">
          Đăng nhập
        </Button>
        <Button component={Link} to="/dashboard" variant="outlined" size="large">
          Về Dashboard
        </Button>
      </Box>
    </Box>
  )
}

export default AccessDenied
