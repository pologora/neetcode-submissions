class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        const path = Array.from({length: m}, () => Array(n).fill(0));
        path[m - 1][n - 1] = 1;
        
        for(let i = m - 1; i >= 0; i--){
            for(let j = n - 1; j >= 0; j--){
                if(i === m - 1 && j === n - 1) continue;
                const right = path[i][j + 1] ?? 0;
                const bottom = i + 1 >= m ?  0 : path[i + 1][j];
                const sum = right + bottom;

                path[i][j] = sum;
            }
        }

        return path[0][0];
    }
}
