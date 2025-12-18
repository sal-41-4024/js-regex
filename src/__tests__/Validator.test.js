import Validator from '../Validator';

test('Correct A', () => {
  expect(Validator.validateUsername('A')).toBe(true);
});

test('Correct a', () => {
  expect(Validator.validateUsername('a')).toBe(true);
});

test('Correct 1', () => {
  expect(Validator.validateUsername('1')).toBe(false);
});

test('Correct -', () => {
  expect(Validator.validateUsername('-')).toBe(false);
});

test('Correct _', () => {
  expect(Validator.validateUsername('_')).toBe(false);
});

test('Correct A1', () => {
  expect(Validator.validateUsername('A1')).toBe(false);
});

test('Correct 1A', () => {
  expect(Validator.validateUsername('1A')).toBe(false);
});

test('Correct Aa', () => {
  expect(Validator.validateUsername('Aa')).toBe(true);
});

test('Correct A123a', () => {
  expect(Validator.validateUsername('A123a')).toBe(true);
});

test('Correct A123_-a', () => {
  expect(Validator.validateUsername('A123_-a')).toBe(true);
});

test('Correct A1234a', () => {
  expect(Validator.validateUsername('A1234a')).toBe(false);
});
