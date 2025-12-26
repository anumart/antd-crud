import LocalStorageUtils from '@Utils/LocalStorageUtils';
import { cacheKey } from '@Constants/AppConstants';
import supportCommonService from '@Services/SupportCommonService';

export const reloadHoliday = async () => {
  let appTime = null;

  //check apptime
  {
    const holidayCache = LocalStorageUtils.getData(cacheKey.HOLIDAY);

    if (holidayCache != null) {
      appTime = holidayCache.appTime;
    }
  }

  const constant = await supportCommonService.getHoliday(appTime);

  if (constant && constant.holidayList) {
    LocalStorageUtils.setData(cacheKey.HOLIDAY, constant);

    return constant.holidayList;
  } else {
    console.log('Null response data from supportCommonService.getHoliday');
  }

  return null;
};

export const clearHolidayData = () => {
  LocalStorageUtils.setData(cacheKey.HOLIDAY, null);
};

export const getHolidayList = () => {
  let holidayCache = LocalStorageUtils.getData(cacheKey.HOLIDAY);

  if (holidayCache == null) {
    console.log('Null holiday in cache.');

    reloadHoliday();

    return null;
  }

  const holiday = holidayCache.holidayList;

  return holiday;
};

export const reloadProvince = async () => {
  let appTime = null;

  //check apptime
  {
    const provinceCache = LocalStorageUtils.getData(cacheKey.PROVINCE);

    if (provinceCache != null) {
      appTime = provinceCache.appTime;
    }
  }

  const constant = await supportCommonService.getProvince(appTime);

  if (constant && constant.constants && constant.constants.province) {
    LocalStorageUtils.setData(cacheKey.PROVINCE, constant);

    return constant.constants.province;
  } else {
    console.log('Null response data from supportCommonService.getProvince');
  }

  return null;
};

export const clearProvinceData = () => {
  LocalStorageUtils.setData(cacheKey.PROVINCE, null);
};

export const getProvinceList = () => {
  let provinceCache = LocalStorageUtils.getData(cacheKey.PROVINCE);

  if (provinceCache == null) {
    console.log('Null province in cache.');

    reloadProvince();

    return null;
  }

  const province = provinceCache.constants.province;

  return province;
};

export const getBusinessPlusNextDate = async (businessDate, interval = 1) => {
  let appTime = null;
  //check apptime
  {
    if (businessDate != null) {
      appTime = {
        transactionDate: businessDate,
        currencyCode: 'THB',
        interval: interval,
        backward: true
      };
    }
  }

  const constant = await supportCommonService.getBusinessPlusNextDate(appTime);

  if (constant) {
    return constant;
  } else {
    return null;
  }
};
