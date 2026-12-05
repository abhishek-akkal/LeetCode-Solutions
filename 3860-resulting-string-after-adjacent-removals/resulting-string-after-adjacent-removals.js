/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];

    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (stack.length > 0) {
            const top = stack[stack.length - 1];
            const diff = Math.abs(ch.charCodeAt(0) - top.charCodeAt(0));
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(ch);
    }

    return stack.join('');
};