# S326 joint matched-clock grid: exact occupancy and multiplicity

Source [S326 matched-Q switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SAME_Q_SWITCHES.md) gives literal same-Q pairs (H,Q)=(5,256),(19,256), and (79,1184),(91,1184), with the S325 physical 99 odd-digit alphabet. We combine both matched clocks and determine the exact collision law inside a fixed two-dimensional row, extending the archived adjacent-switch formula.

Fix d,e≥0 with d+e≥1. Ordinally concatenate d copies selected from the first pair, e copies from the second. Each (i,j), 0≤i≤d,0≤j≤e, gives
```
H_ij=5^(d−i)19^i 79^(e−j)91^j,
Q=256^d 1184^e.
```
Distinct (i,j) give different H by unique prime factorization. For a common phase k≥4 (the largest phase of the full S325 digit bank), add the appropriate number of singleton SCCs to match each physical chart, giving strong outputs
```
N_ijc=99 Q·2^k+c H_ij,   c∈{1,3,...,197}.
```
Each parameter triple is a labelled input to the chart; different parameter triples need not imply different unrooted tournaments.

## Exact distinct-output theorem

All absolute values in a fixed (d,e,k) grid have multiplicity either one or two among these triples. There are exactly
```
B=5d(e+1)+(d+1)e      double-output values,
D=99(d+1)(e+1)−B     distinct output values.
```
Thus removing collisions causes a limiting loss of exactly 6/99=2/33 of the represented menu when both grid axes grow. This is the occupancy of the physical *explicit input grid*, not the fraction of all odd integers (its absolute range is much wider).

Proof: equality of two outputs is exactly cH_ij=c'H_i'j'. After canceling the gcd, the ratio of the two source counts has numerator and denominator composed of disjoint prime supports from 5,19 and 79,91=7·13. Both sides of the reduced ratio must be at most197 to be repaired by permitted digits. If |i−i'|≥2, one side contains 19²>197; if |j−j'|≥2, one side contains 79²>197. If both coordinates differ, each reduced side contains a factor from each pair, and even the smallest product is 5·79=395>197. Consequently distinct inputs can collide only at successive positions along one axis.

For i→i+1, the required digits are (19t,5t), t positive odd, with 19t≤197. Exactly five t=1,3,5,7,9 work. For j→j+1, digits (91t,79t) require 91t≤197 and odd t; only t=1 works. Each collision is counted exactly once according to its edge and t. No equality class has size three: three distinct positions with pairwise equality would require a triangle in the axis-adjacency grid graph, which is bipartite; at a fixed position c is uniquely determined by the output. Therefore every collision class is precisely a doubleton. There are d(e+1) first-axis edges, (d+1)e second-axis edges and hence B doubletons. Removing one duplicate per doubleton gives D.

## Exact controls
```python
from collections import Counter
for d in range(6):
  for e in range(6):
    if not d+e:continue
    vals=Counter(c*5**(d-i)*19**i*79**(e-j)*91**j
          for i in range(d+1) for j in range(e+1)
          for c in range(1,198,2))
    B=5*d*(e+1)+(d+1)*e
    assert set(vals.values()) <= {1,2}
    assert sum(v==2 for v in vals.values())==B
    assert len(vals)==99*(d+1)*(e+1)-B
```
At d=e=1, 396 inputs, B=12, D=384; at d=e=5,3564 inputs, B=180,D=3384. Phase k contributes a common additive term and cannot change any of these equalities. The counts do not compare distinct row sizes (d,e,k); cross-row collisions remain a separate exact inverse problem. Nor do the five first-axis multiples prove prime occurrence along those rails.

Three archive roots: S325 full digit alphabet, S317 fixed-terminal representation-versus-occupancy, S315 binary marked invariant. KPS's earlier S243 inter-family collision and the newly published Cantor exact support law motivated proving the entire multiplicity distribution instead of only an upper bound. No unrestricted Chan–Pak claim.

Literal finite replay: 43560 input triples across all 35 nonempty grids through d,e≤5, all identities verified.
