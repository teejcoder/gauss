/**
 * Compute the Gauss sum n * (n + 1) / 2.
 * Accepts either a positive integer `n` or an array-like object (uses `.length`).
 *
 * @param {number|{length:number}} x - number n or an array-like object
 * @returns {number} the sum 1+2+...+n
 */
function gauss(x) {
    let n;
    if (typeof x === 'number' && Number.isFinite(x)) {
        n = x;
    } else if (x && typeof x.length === 'number') {
        n = x.length;
    } else {
        throw new TypeError('gauss expects a number or an array-like object');
    }

    return Number(n * (n + 1) / 2);
}

module.exports = gauss;