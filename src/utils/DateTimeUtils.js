import moment from 'moment';

import { formatDateTime } from '@Constants/DateTimeFormat';
import NumberUtils from './NumberUtils';

export default class DateTimeUtils {
  static parseDateToMoment(date) {
    if (!date) {
      return null;
    }
    return moment(date);
  }

  static parseDateToFullDate(date, format = formatDateTime.FULLDATETIME) {
    if (!date) {
      return null;
    }
    return moment(date).format(format);
  }

  static parseDateToString(date, format = formatDateTime.FULLDATETIME) {
    if (!date) {
      return null;
    }
    return moment(date).format(format);
  }

  static parseFullDateToString(date, format = formatDateTime.FULLDATETIME) {
    if (!date) {
      return null;
    }
    return moment(date).format(format);
  }

  static parseStringToDate(dateString, format = formatDateTime.FULLDATETIME) {
    if (!dateString) {
      return null;
    }
    return moment(dateString, format).toDate();
  }

  static parseNumberToDate(dateNumber) {
    if (!dateNumber) {
      return null;
    }
    return moment(dateNumber).toDate();
  }

  static clearTime(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  static parseString(dateString, parseFormat, expectFormat) {
    if (!dateString || !parseFormat || !expectFormat) {
      return null;
    }
    return moment(dateString, parseFormat).format(expectFormat);
  }

  static getCurrentMomentDateTime() {
    return moment();
  }

  static getCurrentDateTime() {
    return moment().toDate();
  }

  static getCurrentDate() {
    return moment().startOf('day').toDate();
  }

  static getLastDateOfMonth(momentDate = moment()) {
    if (
      !momentDate ||
      !momentDate.clone ||
      typeof momentDate.clone !== 'function'
    ) {
      momentDate = moment();
    }
    return momentDate.clone().endOf('month');
  }

  static getGapDaysBetweenDate(date1, date2, options = { abs: false }) {
    let time = NumberUtils.subtract(
      this.parseNumberToDate(date2).getTime(),
      this.parseNumberToDate(date1).getTime()
    );
    // let days = time / (1000 * 3600 * 24);
    const days = NumberUtils.divide(
      time,
      NumberUtils.multiply(NumberUtils.multiply(1000, 3600), 24)
    );

    if (options && options.abs) {
      return Math.abs(days);
    }
    return Number(days);
  }

  /**
   *
   * @param {* if pass null or undefined date will current date} date
   * @param {* years|y, quarters|q, months|M, weeks|w, days|d, hours|h, minutes|m, seconds|s, milliseconds|ms } Key
   * @param {* number for add}
   */
  static addDate(date = this.getCurrentDateTime(), key, nums) {
    return moment(date).add(nums, key).toDate();
  }

  /**
	 * 	The method returns 1 if date1 is greater than date2
		The method returns 0 if date1 equals date2
		The method returns -1 if date1 is less than date2
	 * 
	 */
  static compare(date1, date2) {
    let moment1 = moment(date1);
    let moment2 = moment(date2);
    if (moment1 > moment2) return 1;
    else if (moment1 < moment2) return -1;
    else return 0;
  }
}
