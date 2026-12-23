# S146 — complete all-prime-power wheel run histogram and stride dichotomy

Status: exact local wheel theorem. No prime tuple or twin-prime infinitude claim.

Source [S146 two-prime +2 wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md) has p+q-3 nonempty runs and a complete two-prime histogram. Replace two prime holes by any finite bank, arbitrary powers, and a detuned stride.

## Theorem
Let M=2*prod_i p_i^e_i with distinct odd primes, e_i>=1. Vertices are units mod M, and arcs r->r+2a whenever both are units (a any integer). A prime is active if p_i does not divide a. Set
```
B = prod_i p_i^(e_i-1) * prod_(inactive i)(p_i-1),
A_L = B prod_(active i) max(0,p_i-L),    L>=1.
```
If at least one prime is active, the graph is a disjoint union of directed paths. The EXACT number of paths of length ell vertices is
```
N_ell = A_ell - 2 A_(ell+1) + A_(ell+2).
```
In particular there are A_1-A_2 paths, A_2 edges, and maximum length p_min(active)-1 with exactly B prod_(active i)(p_i-p_min+1) paths of that length. Every active period is represented physically; no residue count is mistaken for a path in the integers.

If no prime is active, all vertices lie on directed cycles of common length M/gcd(M,2a); their count is phi(M)gcd(M,2a)/M. The case stride zero means singleton loops.

### Proof
A length-L consecutive surviving word is specified by its initial odd residue. Under projection modulo p_i, the L forbidden residues of the initial point are -2aj for j=0,...,L-1. They have cardinality min(L,p_i) for active p_i, and exactly one for inactive p_i. Each allowed residue has p_i^(e_i-1) lifts, and CRT gives precisely A_L initial points. If active p exists, the full stride orbit visits every class modulo p, so no full orbit survives. Removing nonunits from stride cycles leaves disjoint paths. A path on h vertices contains h-L+1 length-L survivor words for h>=L and none otherwise. Therefore A_L=sum_(h>=L)(h-L+1)N_h; second finite differences give the formula. A_L>0 exactly for L<=p_min-1, proving the sharp maximum and final multiplicity. Subtract the first two A values for path count.
If no prime is active, unit status is constant along each stride orbit; every surviving orbit is a whole directed cycle of order M/gcd(M,2a).

### Rooted survival and marked start test
A randomly chosen unit has forward window of at least L vertices with probability
```
A_L/A_1 = prod_(active i)( (p_i-L)_+/(p_i-1) ).
```
A uniformly chosen maximal run start has length at least L with probability (A_L-A_(L+1))/(A_1-A_2). These are different laws: one samples all unit sites, one starts on actual boundaries. More generally any finite index set J (not necessarily consecutive) survives at exactly
```
prod_i p_i^(e_i-1) [ p_i - |{-2aj mod p_i : j in J}| ]
```
initial odd residues. A named pattern requiring some positions nonunit follows by inclusion-exclusion over those positions. Thus every finite Boolean observer on the stride word has a closed CRT count, not merely the number of consecutive survivors.

### Connections and checks
For M=290, a=1, A_L=(5-L)_+(29-L)_+ yields histogram 2,2,2,25 and 81 edges. For M=2*3^2*5*7 and a=3, only 5,7 are active and B=6: histogram 12,12,12,18 (sum 54), A_1=144 and A_2=90. Prime powers only replicate the bank, while changing the active stride can change its longest run. Links: S130 CRT sheet state, S135 first-hit PRIMEGAME densities, S145 common-port deletion and the exact difference between a random site and a cut boundary. The recent signed #142 carry-gate work similarly needs the complete marked pattern, not only an aggregate support count. All here is local coprimality, with no proof of consecutive-prime adjacency, Gilbreath, or twin-prime existence.
