/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n) {
        let start = 1;
        let end = n;

        while(true){
            const num = Math.floor((start + end) / 2);
            const result = guess(num);

            if(result === 0){
                return num;
            }else if(result === -1){
                end = num - 1;
            }else {
                start = num + 1;
            }
        }
    }
}
