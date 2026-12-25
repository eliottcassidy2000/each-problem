# Rooted marks alone can miss one arc and change H

This is a six-vertex counterexample to deleting the stationary data from the [rooted reduced-lattice lift](https://github.com/eliottcassidy2000/each-problem/commit/58395e7bba00066cc26554fba833389d5449f87d). Use outdegree Laplacians and delete vertex 6. The two full matrices are
```
2 0 0 -1 0 -1
-1 3 -1 0 0 -1
-1 0 2 0 -1 0
0 -1 -1 2 0 0
-1 -1 0 -1 3 0
0 0 -1 -1 -1 3

3 -1 0 -1 0 -1
0 2 -1 0 0 -1
-1 0 2 0 -1 0
0 -1 -1 2 0 0
-1 -1 0 -1 3 0
0 0 -1 -1 -1 3
```
Their only changed arc is 1–2. They are near-regular, each with three scores 2 and three scores 3. Both reduced determinants are 37. More strongly (B_2=B_1U), where the integral unimodular matrix U is
```
2 -1 0 0 0
1 0 0 0 0
1 -1 1 0 0
1 -1 0 1 0
1 -1 0 0 1
```
Thus their reduced column lattices on the same five named coordinates are identical, and their full standard coordinate marks agree in the rooted quotient (not merely the Smith factors). Their Hamilton counts are respectively 45 and 43. For a direct check, use (D(\{v\},v)=1) and (D(S,v)=sum_{uin S\setminus\{v\},,u\to v} D(S\setminus\{v\},u)); summing the last layer gives the stated counts. Their primitive stationary rows are (2,1,2,2,1,1) and (41,70,83,59,40,37), respectively, whose lift maps differ. The normalized scalar root cofactor is not being equated: the *integer rooted cofactor* is 37 in both. In particular the root cofactor and even the marked group do not replace the full stationary mark in this version of the observer.
