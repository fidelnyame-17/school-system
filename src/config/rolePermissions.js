// Preview permissions are UI-only. They do not provide server-side authorization.
export const rolePermissions = {
  admin: {
    canViewFees: true,
    canReviewAdmissions: true,
    canEditStudentRecords: true,
    canToggleStaffShift: true,
    canViewInventory: true,
    canRestockInventory: true,
    canViewNotifications: true,
    notificationAudiences: ['All Parents', 'Staff Only'],
  },
  staff: {
    canViewFees: false,
    canReviewAdmissions: false,
    canEditStudentRecords: false,
    canToggleStaffShift: false,
    canViewInventory: false,
    canRestockInventory: false,
    canViewNotifications: false,
    notificationAudiences: [],
  },
}
