// https://github.com/ahihi102145?tab=repositories

//roles cua user trong hệ thống
export const roles = {
    ADMIN: 'admin',
    MODERATOR:'moderator',
    CLIENT: 'client'
}

// Định nghĩa các quyền – Permissions
export const permissions = {
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_SUPPORT: 'view_support',
  VIEW_MESSAGES: 'view_messages',
  VIEW_REVENUE: 'view_revenue',
  VIEW_ADMIN_TOOLS: 'view_admin_tools',
  // EDIT_PRODUCT: 'edit_product',
  // DELETE_POST: 'delete_post',
  // ...etc
}

//kết hợp roles và Permission để xác định quyền hạn của user
// tùy từng đặc thù dự án và phân quyền phù hợp
export const rolePermissions = {
  [roles.CLIENT]: [
    permissions.VIEW_DASHBOARD,
    permissions.VIEW_SUPPORT
  ],

  [roles.MODERATOR]: [
    permissions.VIEW_DASHBOARD,
    permissions.VIEW_SUPPORT,
    permissions.VIEW_MESSAGES
  ],

  [roles.ADMIN]: Object.values(permissions) // admin có toàn bộ quyền(có thể viết gọn lại như này)
//   [roles.ADMIN]: [
//     permissions.VIEW_DASHBOARD,
//     permissions.VIEW_SUPPORT,
//     permissions.VIEW_MESSAGES,
//     permissions.VIEW_ADMIN_TOOLS
//   ]
}