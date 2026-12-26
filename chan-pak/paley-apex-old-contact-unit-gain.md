# A prime-H +2 edge through an apex–old contact on Paley 7

Take old labels 0..6, with i→j iff j−i mod 7 is in {1,2,4}. Extra vertices a=7,b=8 have b→a. The out-neighbors of a among old vertices are {1,2,3}, those of b are {0,1,4,5}. Reverse b→4. Then the two Hamilton counts are 2721 and **2719**, and 2719 is prime by trial division through 52. Both boards are prime as tournaments (no proper module of size ≥2) and have directed vertex connectivity 3. Both keep each apex's old outdegree in {3,4}. This evades the [inter-apex divisibility obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3a50e13d1d7eae3238aa4e4befa030700ae8bdbe); the new board leaves the stricter antipodal bank on b. No general spectrum statement.

The old b→4 occurs on 583 Hamilton paths. Its reversed replacement occurs on 581. This is a near-cancellation of large losses and gains, not a monotone +2 edge. The 2138 Hamilton paths not using the contact are unchanged.

## Exact replay

For any ordered candidate contact i→j let T_end(U,i) count Hamilton paths of U ending at i; use the usual last-vertex recurrence. Define T_start by the converse recurrence. Then
```
used(i→j)=sum_{U containing i, excluding j} T_end(U,i) T_start(V minus U,j).
```
Both factors are independent of the arc being toggled, since endpoints are on different shores. Thus from one pair of subset tables we can get both the removed and inserted counts for every candidate flip. The displayed witness was additionally replayed by direct DFS on directed permutations. Connectivity is checked by traversing each surviving subset from a fixed start in both directions; module exclusion by checking some outside row is nonconstant on each proper subset of size at least two.

## Census of the antipodal entry bank

Each starting apex chooses exactly one of each nonzero ±pair, and independently chooses its contact to old root 0. Test both orientations of ab and all 14 apex–old contact flips. Across 7,168 directed proposals (256 starting boards times two ab choices times 14), exactly 96 have absolute gain two. Their smaller counts are 2535,2561,2719,2793,2799,2823,3045,3051, with multiplicity 12 each. Of those 96, exactly 60 keep both apex-to-old outdegrees in {3,4}; their smaller counts are 2535,2561,2719,2793,2823. No isomorphism quotient is applied in this census. In particular the paired-apex contact obstruction is positional and not a rank obstruction for every edge on the same founder.

Seeing which register remains glued is the common point of the [ordered-root factor split](https://github.com/eliottcassidy2000/math/commit/e0c2fe1bcbf6a6c7d75a2773ea57451c1e87ee23), [hypergraph subset orbit enumeration](https://github.com/eliottcassidy2000/math/commit/f7d14fbd5fe42754a13f6d1389cd14f8e43d7060), and [antipodal fibration](https://github.com/eliottcassidy2000/math/commit/a0e8d9a18b00e6038e360d4bf4aba9a83fb81603).
