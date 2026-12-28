# The first two Burnside shells separate Eulerian from Royle-even

Let E_n count unlabelled graphs all of whose degrees are even, let T_n count unlabelled tournaments, and M=binom(n,2). Write b_j=binom(n,j). The [reviewed fixed-mask formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/6bc50b061ba1b4751bae85d6b0e78bdb835116ce) gives
```
n! E_n / 2^(M−n+1)
 = 1 + b₂·2^(3−n) + 2b₃·2^(6−2n) + 3b₄·2^(8−2n)
   + O(n^6 2^(−3n)),
n! T_n / 2^M
 = 1 + 2b₃·2^(4−2n) + O(n^6 2^(−3n)).
```
Thus the Eulerian/Royle-even ratio, divided by 2^(1−n), has the transposition correction b₂·2^(3−n), the three-cycle correction 96b₃·2^(−2n), and the double-transposition correction 768b₄·2^(−2n), with remainder O(n^6 2^(−3n)). The Royle-even count is T_n; this does not identify Eulerian graphs with Royle-even graphs.

**Proof.** For a permutation of support size m let s be its number of nonsingleton cycles, c its number of unordered pair orbits, k=n−m+s the number of vertex cycles, and o the number of odd cycles. Relative to the identity, the base-2 Eulerian deficit is
```
D=M−c−(m−s)+1[o=0].
```
The edges between moved and fixed points lose (m−s)(n−m) pair orbits; inside the moved set, the only fixed unordered pairs are transposition pairs, at most m/2. Thus
```
D ≥ (m−s)(n−m−1),  and  D ≥ m(2n−m−6)/4.
```
For n≥5 direct counting gives D=n−3 for one transposition, 2n−6 for a three-cycle, 2n−8 for two transpositions, and 3n−11 for a four-cycle. For example two transpositions lose 2(n−4) cross orbits and two internal orbits; the parity rank returns two of those losses. The multiplicities of the first three types are b₂, 2b₃, 3b₄. For m=5,6 the first bound gives factor O(2^(−3n)) per permutation and O(n^6) permutations total; for 7≤m≤12 it gives O(2^(−4n)) per permutation. For m≥13 the second bound and at most n^m permutations give a geometric tail O((n·2^(−(n−6)/4))^13), negligible at the stated scale. Burnside now proves the E_n expansion.

A permutation can preserve a tournament only if all vertex cycles are odd: an even vertex cycle reverses an antipodal pair at its half turn. Conversely all pair orbits for odd-order permutations have a free consistent orientation choice, so the fixed count is 2^c. Its normalized deficit is M−c ≥ D (in the permitted case). The only nontrivial support below five is the three-cycle with M−c=2n−4. The same tail bound applies. Divide the expansions; the cross-term from the two leading corrections is O(n^5 2^(−3n)).

Archive parallels: [classwise residue-window bounds](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23449-L23457) suggest retaining the moved classes before estimating the tail; [duodecimal cut payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45599-L45607) separates the observer from its edge sectors; [multi-prime rank certification](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66511-L66519) motivates keeping the fixed parity rank rather than conflating two graph meanings of “even.”
