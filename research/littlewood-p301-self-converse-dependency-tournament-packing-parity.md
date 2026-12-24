# Self-converse odd-cycle packing parity descends to a tournament on half as many sites

Pass 301/5413, actual37 raw38, [KPS S18c](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d). The archived SC mechanism asserted reflected cycle orbits create more disjoint packs. [Pass299](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf) refutes the resulting extremality claim. There is, however, an exact all-order recursive symmetry theorem about the packing polynomial modulo 2.

## Even order 2m

Fix a converse involution σ, necessarily fixed-point-free at even order. Label its pairs i+,i−=σ(i+). Put S_{uv}=+1 if u→v and −1 otherwise. The 2×2 sign block between distinct pairs i,j is
  [[a,b],[-b,-a]].
If a=b, the directed edge condition is determined solely by the source pair's chosen sign. If a=−b, it is determined solely by the target pair's sign. Define the **dependency tournament D** on m pair names by i→j precisely when a=b for the ordered pair (i,j): the edge from i to j is source-controlled. The opposite ordered pair has the other control type by skew symmetry. Changing either pair representative preserves this equality/inequality, so D is defined by the actual pairs, not arbitrary sign choices.

Write I_T(x) for the full odd-cycle packing polynomial, including distinct directed cycles on identical supports. Then
  **I_T(x) ≡ I_D(x²) (mod 2).**
The same holds triangle-only if both sides use triangles. In particular every odd-index packing coefficient is even, hence H(T)=I_T(2)≡1 mod4.

Proof. Converse acts on cycles by applying σ and reversing their cyclic order. Any invariant odd cycle would have a fixed site, impossible at even order. A fixed packing consists of pairs {C,σ(C)} with disjoint supports. Each such pair projects injectively onto its used pair names (if a cycle contained both endpoints of a converse pair, C and σ(C) would intersect). For a fixed unoriented cyclic ordering on k distinct pair names (odd k≥3), choose one of its two traversal directions. The actual lift chooses one sign per name. Each of the k edges pins one sign at either the source or the target, according to D. If two pins on one name disagree there is no lift; otherwise there are 2^u lifts with u unpinned names. This is an exact count of reflected cycle pairs: reversing and complementing is the unique alternative traversal, so fixing one direction avoids double counting.

The count is odd iff every name is pinned exactly once. Along a cycle this occurs iff all edges pin sources or all pin targets (a switch would give one unpinned and one doubly pinned name). That is precisely one directed cycle of D on the unoriented cyclic order; whenever it occurs, the pins are automatically jointly consistent and give one lift. Thus the parity of the number of reflected cycle pairs on each named support is the number of directed odd cycles on that support in D. Disjoint pair-orbits must use disjoint pair names. Multiply their parity counts and sum over the pair-name packings; each adds two actual cycles, giving x² per quotient cycle. Non-fixed packings occur in σ-orbits of size two and vanish modulo 2. The proof counts triangle-only pairs if k=3 throughout.

## Odd order 2m+1: one marked pivot register

Now σ fixes exactly one vertex r. There can be at most one invariant odd cycle in a packing, and it must contain r. Such a cycle has the unique directed form
  r,v1,...,vk,σ(vk),...,σ(v1),r
for k≥1 (length 2k+1), using k distinct pair names. The first edge r→v1 and last half-edge vk→σ(vk) each pin a selected sign. The intervening path edges impose source/target pins via the same D. For any ordered list of distinct pair names, count the lift signs as 0 if pins disagree, else 2^u where u names are unpinned. No further constraints: the reverse half is automatic by converse.

Let f(U) be parity of the fixed odd cycles using r and exactly the nonempty set U of pair names, counted by these ordered lists. Then the complete formula is
  I_T(x) ≡ I_D(x²) + x Σ_{∅≠U⊆[m]} f(U) I_{D−U}(x²) (mod 2).
For triangle-only restrict to |U|=1. This is a literal single-pivot register, not an unmarked cycle count.

A useful compact test for each ordered list: write L when an edge pins its left endpoint and R for its right endpoint. The first and last signs are separately pinned. To leave no name unpinned, no consecutive internal edges can have pattern L,R (the intervening vertex then has neither pin). Therefore the edge word must be R*L*: exactly one doubly pinned site (possibly first or last) and all others singly pinned. The parity is one precisely when the two pins at that pivot agree. This is an O(k) sign check on the named dependency path, and it explains why in odd order D alone no longer suffices. Replacing parity by the exact 0-or-2^u weights gives the actual σ-fixed packing polynomial in both cases.

## Verification and interpretation

For each fixed converse involution i↔n−1−i, compare the recursion to direct enumeration of every signed directed odd simple cycle, followed by subset packing DP modulo 2. All marked boards through n7, plus deterministic samples n8 and9:
* n=3: 2 free bits, 4 checks
* n=4: 4 free bits, 16 checks
* n=5: 6 free bits, 64 checks
* n=6: 9 free bits, 512 checks
* n=7: 12 free bits, 4096 checks
* n=8: 16 free bits, 2048 checks
* n=9: 20 free bits, 1024 checks
The sign constraints were evaluated independently for every possible ordered list of pair names; the 2^u count was reduced modulo2 after testing consistency. The total 7764 exact checks agree. The argument is all-order and does not require the census.

Three archive lenses: [S18c anti-orbits](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d), [Paley27 fixed-packing voltage quotient](https://github.com/eliottcassidy2000/each-problem/commit/39c05d8dc9e403c98f56c84db5c96751c689182b), [reflected path parity fold](https://github.com/eliottcassidy2000/each-problem/commit/138b8682f7a2a4f9b1d55ba7cf518ed60b0896da). The [two-port fixed carry](https://github.com/eliottcassidy2000/each-problem/commit/c25474383932d47c78ddd7cedf1b725224fbe7fd) similarly retains the actual endpoint constraints, and the [marked order-nine symmetric-score counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf) show that this parity theorem does not imply Hamilton extremality. The new quotient reduces order by half but does not recover exact numeric coefficients without the fixed-orbit count and nonfixed contribution.
