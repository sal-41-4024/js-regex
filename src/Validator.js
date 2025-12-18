export default class Validator {
  static validateUsername(string) {
    const allowedSymbols = /^[A-Za-z0-9-_]+$/;
    const startEnd = /^[A-Za-z]$|^[A-Za-z][A-Za-z0-9-_]*[A-Za-z]$/;
    const digits = /^(?!.*\d{4,})[A-Za-z0-9-_]+$/;
    return allowedSymbols.test(string)
            && startEnd.test(string)
            && digits.test(string);
  }
}
