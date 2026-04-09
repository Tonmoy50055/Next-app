export const tagTypes = {
  VISA: 'VISA',
  PACKAGE: 'PACKAGE',
  MYPROFILE_SHOW: 'MYPROFILE_SHOW',
  MYPROFILE_EDIT: 'MYPROFILE/EDIT',
  USER_DELETE: 'USER/DELETE',
} as const;

export type TagTypes = (typeof tagTypes)[keyof typeof tagTypes];

export const tagTypesList: TagTypes[] = [
  tagTypes.VISA,
  tagTypes.MYPROFILE_EDIT,
  tagTypes.USER_DELETE,
  tagTypes.MYPROFILE_SHOW,
  tagTypes.PACKAGE,
]
