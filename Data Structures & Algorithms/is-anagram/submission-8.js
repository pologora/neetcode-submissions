class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const counts = Array(26).fill(0);
        const aCode = 'a'.charCodeAt(0);

        for(let i = 0; i < s.length; i++){
            counts[s[i].charCodeAt(0) - aCode]++;
            counts[t[i].charCodeAt(0) - aCode]--;
        }

        return counts.every((num) => num === 0);
    }
}
