# Archived transfer invertibility conjecture fails on seven vertices

Transfer [S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0), which tested det(M) nonzero at n=5 and asked at n=7. Use the archive's diagonal M[v,v]=sum_P (-1)^pos(v,P) over directed Hamilton paths and off-diagonal M[a,b]=sum_J (-1)^|J| E_a(J+a) B_b(R+b). Positions zero-indexed.

Here is a simple exact counterexample at order 7. Number vertices 0 through 6. Adjacency rows (1 means row beats column):
```
0100001
0001101
1101111
1000100
1000011
1101000
0001010
```
The integer transfer matrix is
```
 3 -3  6 -3 -3 -3 -3
-3 -3  9 -3 -3 -3 -3
 6  9 45  6  9  9  6
-3 -3  6  3 -3 -3 -3
-3 -3  9 -3 -3 -3 -3
-3 -3  9 -3 -3 -3 -3
-3 -3  6 -3 -3 -3  3
```
Rows 1,4,5 are identical, so the kernel contains e1-e4 and e1-e5. This tournament has a source (vertex 2); the counterexample is to the unrestricted invertibility conjecture, not a strong-only variant.

Reproducible calculation: enumerate all 7! permutations. Let bad be the set of consecutive directed edges not present in the tournament. If bad is empty, add (-1)^position to diagonal entries, and for each consecutive ordered pair (a,b) add (-1)^position(a) to M[a,b]. If bad has exactly one edge (a,b), add the same signed contribution only to M[a,b]. Otherwise no term. For off-diagonal a,b this counts exactly the permutations in which the break separates a-ending from b-starting paths, ignoring the connecting edge. This proves the replay equals the archived transfer formula.

A second archive claim, that self-converse tournaments force every off-diagonal entry to vanish, is already false on the transitive 3-tournament 0->1->2 with 0->2. It is self-converse and M[0,1]=1 (U={2}, B_1=1, E_0=0). The correct implication for a self-converse witness sigma is M[sigma(a),sigma(b)]=(-1)^n M[a,b]; if an unordered pair is fixed by sigma and n odd, its entry vanishes, but not every pair is fixed. The named witness cannot be dropped. No new general strong invertibility claim is made.
