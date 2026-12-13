/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const chars = s.split('');

    for (let i = 1; i < chars.length; i += 2) {
        const baseCode = chars[i - 1].charCodeAt(0);
        const shiftVal = Number(chars[i]);
        chars[i] = String.fromCharCode(baseCode + shiftVal);
    }

    return chars.join('');
};