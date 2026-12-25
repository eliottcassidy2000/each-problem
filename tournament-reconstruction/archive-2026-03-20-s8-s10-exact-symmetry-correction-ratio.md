# Graph versus tournament root deficits: the exact first shell and ratio

Historical transfer 644–646: March 20 [S8](https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427) proposes the minimum-cycle periodicity, [S9](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f) extrapolates it into a numerical cascade, and [S10](https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37) retracts the cascade and the constant deficit ratio. Extend the [ordered-root tournament count](https://github.com/eliottcassidy2000/each-problem/commit/ccffa235d456bd21b969bb127081205a139f2b10) and give the missing exact asymptotic ratio.

For undirected graphs G or tournaments T let N_X(n) count unrooted classes, P_X(n,k) count classes with k ordered distinct roots, and D_X(n,k)=(n)_k N_X(n)−P_X(n,k). Let λ have cycle parts l_i, support s=n−m_1, centralizer z_λ, and
```
e_λ=Σ_i floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j).
```
This is the unordered-pair orbit count: internal orbits are cyclic distances; between two cycles there are gcd many phases. An undirected graph has 2^e_λ fixed structures; tournaments have that same number if all parts are odd and zero otherwise (an even cycle swaps an antipodal pair). Therefore exactly
```
D_G(n,k)−D_T(n,k)=
Σ_(λ with an even part) [(n)_k−(n−s)_k] 2^e_λ / z_λ .
```
This is a difference in orbit inventories, not a product over primes.

Truncating each deficit to permutation types with at most d nontrivial cycles is exact through n=r(d+1)−1, with r=2 for graphs, 3 for tournaments. At n=r(d+1) only the type r^(d+1) is omitted. Its exact contribution for k≥1 is
```
(n)_k · 2^(d+1 + r binom(d+1,2)) / [r^(d+1) (d+1)!].
```
Thus the first discrepancy is completely accounted for, rather than inferring a universal numerical cascade from just the activation step.

## The exponential ratio has a polynomial divisor

For every fixed k≥1 the graph relative deficit is
```
D_G(n,k)/((n)_k N_G(n))
 = binom(n,2) [1−(n−2)_k/(n)_k] 2^(2−n) + O(n^4 2^(−2n))
 ~ k n · 2^(2−n).
```
A transposition loses n−2 pair-orbit coordinates. Supports three and four lose at least 2n−4 and 2n−6 and cost O(n^4 2^(−2n)) altogether. For s≥5, at most s/2 affected pairs are fixed two-sets; the other affected pairs travel in orbits of size ≥2. The loss is ≥s(2n−s−2)/4. For s=5 this is (5/2)n−O(1); for 6≤s≤n/2 it is ≥s(3n/8−1/2), giving a summable geometric tail after counting at most n^s permutations; the remaining loss is Ω(n²). The relative deficit weights are bounded by 1 throughout. Normalizing by the unrooted count changes the leading approximation by only O(n^4 2^(−2n)), by the same identity-dominated estimate. For tournaments the first layer is a 3-cycle, giving the [previous result](https://github.com/eliottcassidy2000/each-problem/commit/ccffa235d456bd21b969bb127081205a139f2b10) k n²·2^(4−2n). Both unrooted counts are asymptotic to 2^binom(n,2)/n!, hence **both the raw and relative deficit ratios are asymptotic to 2^(n−2)/n**. This explains why 19504/784 near 25 at n=8 is neither a limit nor an exact power-of-two law.

Direct enumeration of the partition inventories for one root through n=12 (graph and tournament deficits from n=8: (19504,784), (263400,7216), (6307920,117088), (282749368,3529824), (24730635744,196310848)) checks the normalization. Three independent lenses: [units-only witness set](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40080-L40091) keeps the permitted types separate from the ambient count; [marked-line binomial reciprocity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55152-L55162) distinguishes an exact layer weight from its activation point; [reparametrization-invariant crossing count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21720-L21734) distinguishes preserving a count from preserving its scale. In the [peer's full-converse schedule](https://github.com/eliottcassidy2000/each-problem/commit/d475116e285a5521286232309a9e1a88c42857a0) the labeled host must be retained for local witnesses; an unrooted symmetry tally alone cannot decide any chosen sequence of flips. The [edit-cube atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md) marks precisely the distinction.
