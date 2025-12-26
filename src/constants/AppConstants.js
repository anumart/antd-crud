export const dialogType = {
  ERROR: 'ERROR',
  SUCCESS: 'SUCCESS',
  CONFIRM: 'CONFIRM',
  WARNING: 'WARNING',
  INFO: 'INFO',
  ALERT: 'ALERT'
};

export const cacheKey = {
  HOLIDAY: 'holiday-cache',
  PROVINCE: 'province-cache'
};

export const actionType = [
  { value: 'VIEW', color: 'gold', label: 'View' },
  { value: 'ENTRY', color: 'blue', label: 'Entry' },
  { value: 'VERIFY', color: 'green', label: 'Verify' },
  { value: 'DELETE', color: 'red', label: 'Delete' },
  { value: 'REJECT', color: 'yellow', label: 'Reject' },
  { value: 'APPROVE', color: 'orange', label: 'Approve' }
];

export const responseStatusCode = {
  SUCCESS: '200',
  UNSUCCESS: '209',
  INVALID: '101',
  BAD_REQUEST: '400',
  UNAUTHORIZED: '401',
  PAYMENT_REQUESTED: '402',
  FORBIDDEN: '403',
  PAGE_NOT_FOUND: '404',
  METHOD_NOT_ALLOWED: '405',
  NOT_ACCEPTABLE: '406',
  CONFLICT: '409',
  NEED_OTP: '413',
  NEED_AGREE_PDPA: '414',
  DATA_NOT_FOUND: '452',
  SECURITY_MTM_INCOMPLETE: '453',
  ERROR: '500',
  NOT_IMPLEMENTED: '501',
  BAD_GATEWAY: '502',
  SERVICE_UNAVAILABLE: '503',
  DATA_RELATION_ERROR: '512',
  BUSINESS_ERROR: '513',
  AUTH_NOTPASS: '102',
  EXIST_DATA: '514',
  TOO_MANY_REQUESTS: '429'
};

export const allowFileType = {
  IMG: 'image/png, image/jpeg, image/jpg',
  DOCUMENT:
    '.doc,.docx, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/pdf, text/plain',
  VIDEO:
    'video/mp4, video/mpeg, video/x-msvideo, video/x-flv, video/x-ms-wmp, video/x-ms-wmv, video/x-ms-wmx',
  XD: '.305, text/plain',
  MTM: '.csv',
  EXCEL: '.xlsx'
};
