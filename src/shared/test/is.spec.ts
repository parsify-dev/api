import { isNullish, isDefined } from '../is';

describe('isNullish/isDefined', () => {
  it('works', () => {
    expect(isNullish(null)).toBe(!isDefined(null));
    expect(isNullish(undefined)).toBe(!isDefined(undefined));
    expect(isNullish('')).toBe(!isDefined(''));
    expect(isNullish('hey')).toBe(!isDefined('hey'));
    expect(isNullish(0)).toBe(!isDefined(0));
    expect(isNullish(10)).toBe(!isDefined(10));
    expect(isNullish([])).toBe(!isDefined([]));
    expect(isNullish([null])).toBe(!isDefined([null]));
    expect(isNullish([undefined])).toBe(!isDefined([undefined]));
    expect(isNullish([1, 'a'])).toBe(!isDefined([1, 'a']));
    expect(isNullish(() => null)).toBe(!isDefined(() => null));
    expect(isNullish(() => undefined)).toBe(!isDefined(() => undefined));
    expect(isNullish(() => true)).toBe(!isDefined(() => true));
    expect(isNullish(() => false)).toBe(!isDefined(() => false));
    expect(isNullish(true)).toBe(!isDefined(true));
    expect(isNullish(false)).toBe(!isDefined(false));
    expect(isNullish(Number.NaN)).toBe(!isDefined(Number.NaN));
  });
});
