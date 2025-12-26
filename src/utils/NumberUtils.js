import { numeral } from 'numeral';
import BigNumber from 'bignumber.js';

const DECIMAL_PLACES = 10;

export default class NumberUtils {
  static isBlank(value) {
    return (
      value === null ||
      value === undefined ||
      (typeof value === 'string' && value.trim() === '') ||
      (typeof value === 'number' && isNaN(value))
    );
  }

  static isNotBlank(value) {
    return !this.isBlank(value);
  }

  static isNullSetZero(number) {
    if (!number) {
      return 0;
    }
    return number;
  }

  static decimalStep(decimal) {
    if (decimal <= 0) {
      throw new Error('decimal must be greater than 0');
    }
    return '0.' + ('0'.repeat(Number(decimal) - 1) + 1);
  }

  static getLastDecimal(decimal) {
    if (Number(decimal) >= 1) {
      return Math.ceil(Math.abs(Math.log10(Number(decimal))));
    }
    return -Math.ceil(Math.abs(Math.log10(Number(decimal))));
  }

  static parseNumberToString(number, decimal) {
    if (number == undefined) return null;
    if (isNaN(number)) return null;
    return this.formatNumber(number, decimal, false);
  }

  static parseStringToNumber(number) {
    return Number(number);
  }

  static parseStringToBigNumber(number) {
    return new BigNumber(number);
  }

  static formatNumber(number, decimal, isShowComma = true) {
    let formatDecimal;

    if (!isNaN(decimal) && decimal >= 0) {
      if (isShowComma) {
        const bigNumber = new BigNumber(number);

        const result = bigNumber.toFormat(decimal);

        return '-0.00' === result ? '0.00' : result;
      } else {
        const bigNumber = new BigNumber(number);

        const fmt = {
          decimalSeparator: '.',
          groupSeparator: '',
          groupSize: 3,
          secondaryGroupSize: 0
        };

        const result = bigNumber.toFormat(decimal, fmt);

        return '-0.00' === result ? '0.00' : result;
      }
    } else {
      if (isShowComma) {
        formatDecimal = '0,0';
      } else {
        formatDecimal = '0';
      }
      let str = `${numeral(number).format(formatDecimal)}`;
      const split = number.toString().split(/\./g);
      if (split.length > 1) {
        return `${str}.${split[1]}`;
      }
      return str;
    }
  }

  static add(num1, num2) {
    const number1 = new BigNumber(num1);
    const number2 = new BigNumber(num2);
    return this.filterResult(number1.plus(number2));
  }

  static subtract(num1, num2) {
    const number1 = new BigNumber(num1);
    const number2 = new BigNumber(num2);

    return this.filterResult(number1.minus(number2));
  }

  static multiply(num1, num2) {
    const number1 = new BigNumber(num1);
    const number2 = new BigNumber(num2);
    return this.filterResult(number1.multipliedBy(number2));
  }

  static divide(
    num1,
    num2,
    roundingMode = BigNumber.ROUND_UP,
    decimalPlaces = 20
  ) {
    const number1 = new BigNumber(num1);
    const number2 = new BigNumber(num2);

    const result = this.filterResult(
      number1.dividedBy(number2).toFixed(decimalPlaces, roundingMode)
    );

    return result;
  }

  static pow(num1, num2 = 0) {
    const number1 = new BigNumber(num1);
    const number2 = new BigNumber(num2);
    return this.filterResult(number1.pow(number2));
  }

  static filterResult(result) {
    if (result && !isNaN(result)) {
      return result.toString(DECIMAL_PLACES);
    }

    return null;
  }

  static roundDown(src, decimalPoint = 0) {
    BigNumber.config({ ROUNDING_MODE: BigNumber.ROUND_FLOOR });

    const val = new BigNumber(src);

    const result = val.decimalPlaces(decimalPoint);

    // BigNumber.config({ ROUNDING_MODE: BigNumber.ROUND_UP });

    return result;
  }
}
