/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        freq[s.charCodeAt(i) - 97]++;
    }

    const counts = freq.filter(c => c > 0).sort((a, b) => a - b);
    if (counts.length <= k) return 0;

    let deletions = 0;
    const toRemove = counts.length - k;
    for (let i = 0; i < toRemove; i++) {
        deletions += counts[i];
    }

    return deletions;
};