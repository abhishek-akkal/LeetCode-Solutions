/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    const [u, v] = edges[0];
    return edges[1][0] === u || edges[1][1] === u ? u : v;
};