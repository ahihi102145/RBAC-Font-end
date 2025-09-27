// https://github.com/ahihi102145?tab=repositories
import { rolePermissions } from '~/config/rbacConfig'

//custom Hook cho việc kiểm tra quyền hạn của user theo role và permission (rbac)
export const usePermission = (useRole) => {
    const hasPermission = (permission ) => {
        const allowedPermissions = rolePermissions[useRole] || []
        return allowedPermissions.includes(permission)
    }
    return { hasPermission }
}