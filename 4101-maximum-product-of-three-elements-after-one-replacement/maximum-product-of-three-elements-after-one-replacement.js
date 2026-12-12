/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    const BOUND = 100000n;
    const arr = nums.map(BigInt).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const n = arr.length;

    const maxPair = arr[0] * arr[1] > arr[n - 1] * arr[n - 2]
        ? arr[0] * arr[1]
        : arr[n - 1] * arr[n - 2];
    const minPair = arr[0] * arr[n - 1];

    const orig1 = arr[n - 1] * arr[n - 2] * arr[n - 3];
    const orig2 = arr[0] * arr[1] * arr[n - 1];

    let best = orig1 > orig2 ? orig1 : orig2;
    const candPos = maxPair * BOUND;
    const candNeg = minPair * (-BOUND);

    if (candPos > best) best = candPos;
    if (candNeg > best) best = candNeg;

    return Number(best);
};