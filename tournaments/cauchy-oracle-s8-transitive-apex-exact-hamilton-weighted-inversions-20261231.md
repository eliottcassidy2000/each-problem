# Exact Hamilton count for a named transitive base and one apex

Source [oracle S8](https://github.com/eliottcassidy2000/math/commit/91ddac65b4917c8132b5146787b13325e30310f5) verifies small transitive H by decidability and leaves the all-order calculation axiomatized. The all-order transitive case is trivial by unique decreasing order, as established constructively in [corrected S7](https://github.com/eliottcassidy2000/each-problem/commit/d6956226b28df1efc6ca1c36499e7a1536c917f0). Here is the full nearby one-apex family and its sharp extremum with apex degree fixed.

Let p1->...->pm be the total order of a transitive base, and add v with b_i=1 if v->p_i, 0 otherwise. Let I be all inversions j<i with b_j=1,b_i=0. Then
```
H(T) = 1 + sum_{(j,i) in I} max(2,2^(i-j-1)).
```
In particular this count is computable in O(m) arithmetic operations by scanning weights (exact integers of O(m) bits). Maintain S_i=sum_{j<i} b_j 2^(i-j-1), so S_(i+1)=2 S_i+b_i, add S_i whenever b_i=0, and add one extra for each adjacent 10. The initial term is one.

## Direct proof, including the missing-shortcut register
Every Hamilton path has a prefix A of base points before v and suffix B after v. Each must appear in its inherited increasing order. If one side is empty there is the respective valid conventional endpoint insertion. Otherwise let i be the last prefix index and j the first suffix index; the required arcs give b_i=0,b_j=1.
- When i<j one must have j=i+1 (otherwise an intermediate index belongs to neither side). This is an ordinary 01 insertion into the base path.
- When j<i, all indices below j belong to A, all above i belong to B, and each of the i-j-1 intermediate indices independently belongs to either side. These are exactly 2^(i-j-1) distinct Hamilton paths, and deletion of v leaves the forbidden shortcut p_i->p_j. No other constraints arise, since each side is transitive and the only boundary edges are those at v.

Thus the conventional insertion contribution is 1+#adjacent10 by the S7 insertion identity, and the missing-shortcut contribution is the weighted sum of inversions. Combining yields the formula: distance one contributes 1+1=2, distances two or more contribute 2^(i-j-1). This proof includes all Hamilton paths and does not appeal to the odd-cycle formula (which gives the same weights since all cycles contain v).

## Sharp fixed apex degree and single-flip shell
For d=sum_i b_i with 0<d<m, the maximum over all such words is attained uniquely by 1^d 0^(m-d), and equals
```
(2^d-1)(2^(m-d)-1)+2.
```
The minimum is 1, uniquely at 0^(m-d)1^d. An adjacent swap 01->10 increases the new inversion's weight by 2; every other affected inversion persists with a greater or equal distance, and w(k)=max(2,2^(k-1)) is nondecreasing. Hence the maximum is the sorted reverse word, with strict increase until reached. At that word the weighted geometric sum is (2^d-1)(2^(m-d)-1), plus one baseline and one adjacent correction. For d=0 or m the tournament is transitive.

For a transitive tournament of order n whose single reversed arc spans k positions in its original order, k=1 simply changes the order and leaves H=1; k>=2 creates the unique nontrivial SCC on that interval, with H=1+2^(k-1) by the formula. There are n-k named reversals of span k. If both endpoints survive a deletion bank, replace k-1 by the number of surviving internal sites, except when that number is zero the result is again transitive. If either endpoint disappears the whole remaining board is transitive. This is an explicit marked deletion signature for the first transitive flip shell.

## Exact replay
For m=0..7 enumerate all 255 sign words, compute all Hamilton paths by literal DFS, compare the weighted inversion formula and the 36 fixed-degree maxima to the observed values. Every comparison agrees. Proof is independent of the finite bank.

## Crosswalk
- [Corrected S7 insertion/forbidden shortcut](https://github.com/eliottcassidy2000/each-problem/commit/d6956226b28df1efc6ca1c36499e7a1536c917f0): the new formula reads precisely the term missed by ordinary insertion.
- [Archive one-flip metagraph support](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) now receives an explicit exponential span tariff for the transitive first shell.
- [Root-star signed reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158): binary signs on a named star are the full apex register here, not only its total degree.
- [Weil's local physical OCF scan](https://github.com/eliottcassidy2000/each-problem/commit/809a49d372dc1e4934856cc5510d999dfc7dd93d) uses a different reversible grammar. In this family, the pair (j,i) and the middle subset give a direct path count before using any OCF identity.

Status: exact all-order one-apex Hamilton count, extremum and marked first shell. No independent Lean replay or unrestricted Chan-Pak theorem.
