# Finite cauldron clocks at four tight arithmetic corners

In the independent attack-only model, use [prefix matching](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf) and [the parity-sensitive lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798673096563069). The richer rules mean binary+ternary or all distinct finite arities. This forces the entire input/output bands at the four corners where that bound is integral with the right parity. It gives four exact base clocks, not an all-matching formula on any offset ray.

Let σ=-1 in the strict channel {1,2}, +1 in the handicap channel {2,3}; let ε=N mod 2. Let t count odd targets and O,E count odd and even ingredients. The index sums of the first O,E entries and last t,k-t entries give
```
kN >= (W^2+Z^2)/13+t^2+(k-t)^2+σ[ε(2t-k)+(3W+2Z)/26-t/2],
W=3O+2E >= 6k+t, Z=2O-3E.
```
The tariff is tight only for AA->B, ABB->A, BBB->B: check residues for two and three inputs; four or more cost at least eight. Raising W by one above 6k+t increases the objective by at least (12k-1/2)/13, more than 1/3. After substituting W=6k+t the objective is
```
k[98k+σ(16-13ε)]/27-c_ε
  +(27/13)(t-7k/27+σ(26ε-5)/54)^2
  +(Z+σ/2)^2/13,   c_0=1/27, c_1=1/3.
```
At the integral cutoff N=[98k+σ(16-13ε)]/27, W=6k+t. In each row below the distance from the real t-minimizer to the nearest integer is exactly 5/54 if ε=0 or 7/18 if ε=1. Every other integer overspends the budget. That distance and (Z+σ/2)^2>=1/4 exhaust it, and 3W+2Z=0 mod 13 selects Z=-σ.

| Channel | k | cutoff N | t | O | E | counts (binary, mixed, pure even) |
|---|---:|---:|---:|---:|---:|---:|
| strict | 27m+20 | 98m+72 | 7m+5 | 39m+29 | 26m+19 | (16m+12,7m+5,4m+3) |
| strict | 27m+24 | 98m+87 | 7m+7 | 39m+35 | 26m+23 | (16m+14,7m+7,4m+3) |
| handicap | 27m+3 | 98m+11 | 7m | 39m+4 | 26m+3 | (16m+2,7m,4m+1) |
| handicap | 27m+7 | 98m+26 | 7m+2 | 39m+10 | 26m+7 | (16m+4,7m+2,4m+1) |

Equality forces exactly the first O odd and E even sites as ingredients, and the last t odd and k-t even sites as targets. The matching has no freedom to select vertices at these cutoffs, only to partition named bands. Substitution in the lower bound excludes one fewer entry in each of the four base cases. The following disjoint witnesses attain the corresponding cutoffs (last entry is target); checked by adding actual entries, not merely index sums.

```json
[{"s":-1,"k":20,"e":0,"N":72,"t":5,"O":29,"E":19,"Z":1,"packing":[[1,85,86],[5,113,118],[13,109,122],[9,81,90],[21,105,126],[29,101,130],[17,77,94],[37,97,134],[45,93,138],[25,73,98],[53,89,142],[33,69,102],[2,30,74,106],[6,34,70,110],[10,38,66,114],[41,22,62,125],[49,42,46,137],[57,26,50,133],[61,14,54,129],[65,18,58,141]],"calls":22},{"s":-1,"k":24,"e":1,"N":87,"t":7,"O":35,"E":23,"Z":1,"packing":[[1,105,106],[5,137,142],[13,133,146],[9,101,110],[21,129,150],[29,125,154],[17,97,114],[37,121,158],[45,117,162],[25,93,118],[53,113,166],[61,109,170],[33,89,122],[41,85,126],[2,38,90,130],[6,42,86,134],[10,46,82,138],[49,22,78,149],[57,26,70,153],[81,14,62,157],[77,18,66,161],[73,34,58,165],[65,30,74,169],[69,50,54,173]],"calls":4776},{"s":1,"k":3,"e":1,"N":11,"t":0,"O":4,"E":3,"Z":-1,"packing":[[2,6,10,18],[3,11,14],[7,15,22]],"calls":3},{"s":1,"k":7,"e":0,"N":26,"t":2,"O":10,"E":7,"Z":-1,"packing":[[3,31,34],[7,39,46],[15,35,50],[11,27,38],[2,14,26,42],[19,6,22,47],[23,10,18,51]],"calls":7}]
```

The atlas [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) separates tight independent budgets from a compatible gluing. Unlike the [k=27m construction](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9), the four offset rays are not closed uniformly here.
