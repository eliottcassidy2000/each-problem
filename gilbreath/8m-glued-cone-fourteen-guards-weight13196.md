# Glued-cone witness raises the 8M row174 guard floor to 14 and 13,196

After [Cauchy's 13,167 weighted floor](https://github.com/eliottcassidy2000/each-problem/commit/b6d16c35dee3fe6792019618278dbaa6e648ad7e), independently replay his new 178-gap cone, endpoints 122161657 and 122165357, row174 maximum4 and apex2 at depth177. Its first 163 gaps coincide with the last 163 of his earlier 198-gap cone starting 122161057. Glue on the 15 newly read physical gaps: the exact 213-gap tape has endpoints 122161057 and 122165357. Verify every prime and every interior odd composite by trial division.

At zero-based position 197 of the glued tape, modify six gaps:
```
(16,2,15,4,18,17) -> (10,2,15,4,20,21).
```
Endpoint restoration, each parity and each dyadic bin hold; all displaced sites survive 3,5,7. The five displaced positions and their complete factorizations are
- 122165047 = 79 * 1546393
- 122165051 = 401 * 304651
- 122165081 = 29 * 4212589
- 122165089 = 239 * 511151
- 122165129 = 109 * 1120781.

All ten listed factors are prime. Literal row174 in the glued cone is
```
[1,0,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,1,1,1,0,1,1,0,0,0,0,1,0,0,1,1,2,1,4]
```
and therefore not binary. Every eligible factor is DISJOINT from all prior fourteen clause banks, including the earlier old third group and updated {2683,45533} pair. Thus any guard bank killing every row174 obstruction in the full 8M tape requires at least one further prime, of size ≥29. Minimum count ≥14, weighted sum ≥13,196. This restoration jumps into the newly read suffix past the old 198-gap endpoint: the previous scan could not see this edit.

Exact local replay: 866 baseline-admissible variants in a contiguous balanced window of length 2..12 in the glued tape, 35 row174 failures. Adding all these to the previous 12 + 92 + 1 clauses gives reduced family of 32 inclusion-minimal clauses. The exact finite-family count optimum is 14 and weight optimum is 13,196. Explicit minimizing banks:
- count: 11, 13, 29, 37, 43, 71, 131, 199, 277, 337, 569, 1319, 2683, 7757
- weight: 11, 13, 17, 29, 37, 43, 53, 71, 107, 131, 157, 199, 569, 1319, 2683, 7757.

To reproduce, use [the six-cone solver](https://github.com/eliottcassidy2000/each-problem/commit/6a84f3380e8cdcd8e17c0437f64884b18543701a), retain its original clauses, append {2683,45533}, then run the same enumeration on the following merged tape at window lengths 2..12. Assert counts (866,35), append the resulting failure clauses, and solve. Here is the tape verbatim:
```python
start=122161057
x=[6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,111,6,23,16,2,15,4,18,17,3,6,22,5,9,13,2,4,27,2]
y=x[:]
y[197:203]=[10,2,15,4,20,21]
assert sum(x)==sum(y)
```
Finite lower bound for the whole tape; the optimizing banks only certify the finite local witness family. Not an infinite Gilbreath proof.