export const hasPermission = (user, resource, action) => {
    if (!user || !user.role) return false;

    const rolePermissions = user.role.permissions || [];

    return rolePermissions.some(
        (perm) =>
            perm.resource === resource &&
            perm.action === action
    );
};