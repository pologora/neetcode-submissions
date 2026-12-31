class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let one = 1;
        let second = 1;
        let i = 2;

        while(i <= n){
            i++;

            let temp = second;
            second += one;
            one = temp;
        }

        return second;
    }
}
