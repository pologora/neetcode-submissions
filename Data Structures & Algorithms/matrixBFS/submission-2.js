class Solution {
    /**
     * @param {number[][]}
     * @returns {number}
     */
    shortestPath(grid) {
        if(!grid.length || !grid[0].length) return -1;
        if(grid[0][0]) return -1;

        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        const queue = [[0, 0]];
        const visited = grid.map((row) => Array(row.length).fill(0));
        visited[0][0] = 1;
        let path = 0;
        
        while(queue.length > 0){
            const { length } = queue;

            for(let i = 0; i < length; i++){
                const [r, c] = queue.pop();
                if(r === grid.length - 1 && c === grid[r].length -1) return path;

                for(const direction of directions){
                    const newR = r + direction[0];
                    const newC = c + direction[1];

                    if(
                       Math.min(newR, newC) < 0
                       || newR >= grid.length
                       || newC >= grid[newR].length
                       || grid[newR][newC]
                       || visited[newR][newC]
                       ){
                        continue;
                    }
                    
                    visited[newR][newC] = 1;
                    queue.unshift([newR, newC]);
                }    
            }
            path++;
        }

        return -1;
    }
}
