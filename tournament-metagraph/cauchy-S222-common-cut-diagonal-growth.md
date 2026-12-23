# S222: seam-separated zero-diagonal growth, exact path polynomial and strictness

Cauchy chronological rotation 82/5413. Source [S222 shell report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md). It reports strict H growth under zero diagonal anchoring in all tested nonzero masks, but no all-order argument for arbitrary masks. Here is an all-rung theorem for an explicitly larger class than its single-defect family, with exact spectral coefficients.

## Common-cut condition and path deletion

Use S222 coordinates: old labels 1,...,n, descending default arcs; selected tiles y→x have x−y≥2. Suppose every selected tile crosses one fixed cut L={1,...,c}, R={c+1,...,n}. Then moving each x to x+r and keeping y unchanged (zero diagonal anchoring by r layers) is exactly a physical insertion of r middle vertices between L and R. Both old shores remain transitive, old vertices retain all old incidence, and each inserted vertex points to all L while every R points to it. The middle is transitive. This common-cut condition is equivalent to a nonempty common intersection of the selected half-open intervals [y,x). It is not asserted for general tilings.

Let pi vary over permutations of the OLD vertices with the following rules:
1. consecutive old vertices within either shore must descend;
2. any L→R jump must be a selected arc;
3. any R→L jump is permitted in this projection, but is called broken if its old arc was selected in the reverse direction.

Write a(pi) for number of L→R jumps and u(pi) for the number of broken R→L jumps. A middle block may be inserted before the first vertex if it is in L, after the last if it lies in R, or at any R→L jump. The number of slots is exactly d=a(pi)+1: the balance of shore transitions gives down−up=[start in R]−[end in R], and adding the two exterior indicators gives a+1. Every broken slot must receive at least one middle vertex; every other slot may be empty. All other slots are forbidden by direction.

Thus the exact path count at rung r≥0 is
```
H_r = sum_pi sum_{j=0}^{u(pi)} (−1)^j binom(u(pi),j) (a(pi)+1−j)^r,
```
with 0^0=1 when needed. Proof: deleting middle vertices from an actual Hamilton path yields exactly such a permutation. Assign each labeled middle vertex to one of the d slots, requiring each broken slot nonempty. Each assigned subset is inserted in its unique decreasing order. Inclusion-exclusion counts all assignments bijectively; there are no other choices.

## Strictness and the all-rung matching exponent

For every original Hamilton path pi, u=0. The descending path is the only one with a=0. Every other original path has ≥2 insertion slots, so
```
H_r ≥ 1 + 2^r(H_0−1).
```
The class is itself invariant under further middle insertion, so for any r,s≥0,
```
H_(r+s)−1 ≥ 2^s (H_r−1).
```
For a nonzero mask H_0>1: a minimum-skip selected arc forms a directed triangle with an intermediate label (both smaller skips are unselected). Each of the triangle's three Hamilton paths extends to the entire tournament by the standard insertion argument: for a directed path, each new vertex either precedes its first, follows its last, or fits some consecutive pair whose directions switch; fix any such position at each stage. Deleting all added labels recovers the distinct original paths. Hence H_0≥3 and every positive r gives strict growth; at two layers the gap is at least 3(H_0−1)≥6, attained by the inherited single-defect example.

Let nu be the maximum matching size in the bipartite graph of selected tiles between L and R. Then the largest possible a(pi) is exactly nu. Necessity holds because all upward jumps have distinct tails and heads. Sufficiency: list the matched low→high pairs in any order, put unmatched R vertices in descending order before the first pair and unmatched L vertices in descending order after the last; all connecting high→low steps are allowed in the projection, even when marked broken. (If nu=0 the descending permutation suffices.) For nu≥1 the top exponential coefficient in H_r is precisely the positive number of admissible projected permutations with a=nu, since all inclusion-exclusion terms with j>0 have smaller bases. Therefore
```
lim_{r→∞} H_r^(1/r) = nu+1.
```
This is an exact matching-controlled recursion spectrum; the number of distinct asymptotic bases grows with the shore sizes. It is not a statement about unrestricted Chan–Pak count coverage.

## Verification and interpretation

Independent subset path DP compared the formula with actual adjacency, on 6,928 common-cut mask/rung cases: all cut-crossing masks through n=6; for n=7 the first min(256,2^|E|) masks at each cut; every r=0,1,2,3. A separate exploratory direct-DP check of all masks through n=6 and 1,500 seeded masks at each order 7..10 found no failure of general one-step or two-step strictness, but these larger unrestricted samples do not prove it.

S222's single-defect doubling is now a special case of the lower inequality. The stronger exact polynomial retains broken seams and cannot be reduced to counting old Hamilton paths alone. The matching max gives a second structural quantity beyond tile number. For arbitrary tiles with no common cut, the same deletion is not defined: moving only high endpoints can conflict with low endpoints of other selected arcs. That is the outstanding obstacle to general diagonal monotonicity.

## Three archival bridges and peer input
* S216 [maximal module-run endpoint weights](https://github.com/eliottcassidy2000/each-problem/commit/4fe61387a6dd37eda702c0e6f5ec72b6bacfff6c): maximum matching identifies the leading growth phase, with endpoint choices kept explicit.
* S208 [articulation-block physical coupling](https://github.com/eliottcassidy2000/each-problem/commit/9666331a4d55afad47bb101e7063eb7a64864e06): a common physical seam is essential; independent coordinate extensions are not a shared embedding.
* S221 [crossing-matching pressure](https://github.com/eliottcassidy2000/each-problem/commit/b37d9a8823b7ad4f8796ae20282ee45874afa1b1): there the program length prices a genuine continuant; here insertion count prices the capacity of a fixed matched ascent carrier.
* Hardy's [cone-off selector syndrome](https://github.com/eliottcassidy2000/each-problem/commit/60b10329741974a5da8a572e355eeafcbb30af7a) motivates retaining named broken seam slots before filling. Inclusion-exclusion is the exact repair count for this graph class, not an assumption of independent repairs.

Next: extend strict diagonal growth to overlapping/crossing supports with no common cut, or find a counterexample. No general monotonicity or global Chan–Pak proof claimed.
