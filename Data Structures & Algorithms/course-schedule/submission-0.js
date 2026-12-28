class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const adjList = Array(numCourses).fill(0).map(() => []);
        const visited = new Set();

        for(const [crs, pre] of prerequisites){
            adjList[crs].push(pre);
        }


        function dfs(crs){
            if(visited.has(crs)) return false;
            if(adjList[crs].length === 0) return true;

            visited.add(crs);

            for(const pre of adjList[crs]){
                if(!dfs(pre)) return false;
            }

            adjList[crs] = [];
            visited.delete(crs);
            return true;
        }

        for(let i = 0; i < adjList.length; i++){
            if(!dfs(i)) return false;
        }
        return true;
    }
}