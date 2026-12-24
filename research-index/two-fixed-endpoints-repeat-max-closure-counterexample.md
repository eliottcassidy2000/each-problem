# Two fixed endpoints break general coordinatewise max-closure

Companion to the [one-sided theorem](https://github.com/eliottcassidy2000/each-problem/blob/47486ab01d195bdd10486ad7598183b1a5ebc421/research-index/math-transfer-5338-5340-one-sided-endpoint-closure.md). Fix start 0 and end 4. The tournament on labels 0 through 5 has out-neighborhoods

    0: 2,5     1: 0,5     2: 1,4
    3: 0,1,2   4: 0,1,3   5: 2,3,4

The directed words 02153154 and 05315324 have respective multiplicity vectors (1,2,1,1,1,2) and (1,1,1,2,1,2). The max vector (1,2,1,2,1,2) has no such word.

Proof: Each of the two 1s must be followed by 5, since the only 0 is the first letter. Thus both 5s follow a 1, and 0 must be followed by 2. Each of the two 3s must be preceded by 5, since the only other predecessor type is 4, the last letter. Both 5s therefore precede a 3. The last 4 can only follow 2 or 5; the unique 2 was used in the second position and both 5s are used up. Contradiction.

This max still passes the factor relaxation: use the path 0→2→4 and two disjoint cycles of type 1→5→3→1 on distinct twins. Thus the issue is simultaneous merging, not capacity. Search: DP by (positive or partial count vector, final type), with 0 fixed first, capped each count at 3 through order 5 and at 2 for order 6. No smaller fixture in that bounded census; no claim of global minimality. The two witnesses share a previously doubled 5. This does **not** settle the more restricted mask question, in which each of the two separate witnesses can enlarge only one root from an all-singleton starting vector.
