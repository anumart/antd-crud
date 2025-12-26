export const getEnumLabel = (enumVal, enumList) => {
  if (enumVal && enumList) {
    const result = enumList.find((e) => e?.value === enumVal);
    if (result) return result.label;
  }
  return enumVal;
};

export const getColorPayment = (enumVal) => {
  if (enumVal) {
    const colorPaymentList = {
      TRANSFER: 'rgba(2, 125, 131, 1)',
      TRANSFER_FCD: 'rgba(184, 150, 133, 1)',
      NET_TRANSFER: 'rgba(9, 188, 138, 1)',
      DEPOSIT_MARGIN: 'rgba(248, 90, 62, 1)',
      CHEQUE: 'rgba(118, 106, 206, 1)',
      BAHTNET: 'rgba(4, 67, 137, 1)',
      SWIFT: 'rgba(196, 91, 170, 1',
      SWIFT_B: 'rgba(115, 0, 113, 1)',
      DRAFT: '#fa541c',
      CASH: '7cb305',
      NO_PAYMENT: 'rgba(116, 109, 117, 1)'
    };

    const result = colorPaymentList[enumVal];

    if (result) return result;
  }
  return '';
};

export const getClassPayment = (enumVal) => {
  if (enumVal) {
    const classPaymentList = {
      TRANSFER: 'teal-solid-radio',
      TRANSFER_FCD: 'verdigris-solid-radio',
      NET_TRANSFER: 'mint-solid-radio',
      DEPOSIT_MARGIN: 'tomato-solid-radio',
      CHEQUE: 'mediumslateblue-solid-radio',
      BAHTNET: 'polynesianblue-solid-radio',
      SWIFT: 'skymargenta-solid-radio',
      SWIFT_B: 'purple-solid-radio',
      NO_PAYMENT: 'dimgrey-solid-radio'
    };

    const result = classPaymentList[enumVal];

    if (result) return result;
  }
  return '';
};
