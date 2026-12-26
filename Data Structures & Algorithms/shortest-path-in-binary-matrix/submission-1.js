class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    shortestPathBinaryMatrix(grid) {
        if(!grid || !grid.length || !grid[0].length || grid[0][0] === 1 || grid[grid.length - 1][grid[grid.length - 1] - 1] === 1) return -1;

        const directions = [[0, 1], [0, -1], [1, 1], [1, -1], [1, 0], [-1, -1], [-1, 0], [-1, 1]];
        const queue = [[0, 0]];
        const visited = grid.map((row) => Array(row.length).fill(0));
        visited[0][0] = 1;
        let path = 1;

        while(queue.length > 0){
            const {length} = queue;

            for(let i = 0; i < length; i++){
                const [r, c] = queue.pop();
                if(r === grid.length - 1 && c === grid[r].length - 1) return path;

                for(const direction of directions){
                    const newR = r + direction[0];
                    const newC = c + direction[1];


                    if(
                        Math.min(newR, newC) < 0
                        || newR >= grid.length
                        || newC >= grid[newR].length
                        || visited[newR][newC] === 1
                        || grid[newR][newC] === 1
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
