# Hamilton-path mixed Hessian: exact all-order support and energy

Source [opus S699i](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1007-from-opus-2026-06-06-opus-s699i-the-h-delta-field.md) asks whether the Hessian interaction support stays complete for larger n and how the shared registered arc structure controls its magnitude. Distinguish interaction existing at some board, from a particular board's nonzero Hessian.

Let T be a labeled tournament. Write H(T) for directed Hamilton path count, and Hbar = 2^(n-1) H/n! (mean one under independent uniform arc orientations). Let F be an undirected set of arc positions. In its Walsh expansion, the coefficient vanishes unless F is a linear forest with every nontrivial path component having EVEN edge length. Indeed expand each Hamilton permutation's product of orientation indicators. If F contains a cycle or a vertex of degree>2 it cannot occur; otherwise each nontrivial component can be oriented in either direction inside the permutation. Reversing an odd-length component cancels the signed contributions; for even lengths they agree. Contracting k=|F| edges leaves (n-k)! ordered blocks and independently two orientations for each of the c nontrivial components. Thus the nonzero coefficient magnitude for Hbar is 2^c/(n)_k, where (n)_r denotes a falling factorial. This is the literal linear-forest expansion, not an unproved identification with arbitrary odd-cycle co-membership.

For any two distinct arc positions e,f, the mixed finite difference D_eD_f Hbar has nonzero Walsh terms precisely on those eligible forests containing both. Adjacent e,f themselves form an even two-edge path. Disjoint e,f can be joined into a four-edge path by using any fifth vertex. Therefore the global Hessian interaction support is complete at every n>=5 (adjacent positions already for n>=3; disjoint positions at n=4 cannot appear together). This is a statement about nonzero interaction at some tournament, not simultaneous total changes for every board.

**Exact energy**. At k even (k>=2), c>=1, k>=2c and k+c<=n, the number of eligible labeled forests of shape k,c is
(n)_(k+c) binom(k/2-1,c-1)/(2^c c!).
Choose an ordered composition of k/2 into c positive parts, then ordered disjoint vertex sequences for the paths, and divide by reversal of every component and permutation of the components. The total squared Walsh mass on that shape is
W_(k,c)=2^c (n)_(k+c) binom(k/2-1,c-1)/(c! (n)_k²).

The number of adjacent pairs of edge positions in the forest is k-c; the disjoint number is binom(k,2)-(k-c). Relabeling symmetry converts these counts into the exact probability that a fixed adjacent/disjoint pair lies in the forest. Parseval gives
[
 E[(D_eD_f Hbar)^2]=
 \begin{cases}
 \dfrac{16\sum_{k,c}(k-c)W_{k,c}}{n\binom{n-1}{2}} & e,f\text{ adjacent},\\
 \dfrac{16\sum_{k,c}(\binom{k}2-k+c)W_{k,c}}{3\binom n4} & e,f\text{ disjoint}.
 \end{cases}
]
For a single named e, its Hessian total squared energy against every other coordinate is the first value multiplied by 2(n-2), plus the second multiplied by binom(n-2,2). This is an exact finite shape compiler, not a claimed deterministic interaction count or a fixed-score-conditioned law. The normalizations require the respective edge pair to exist.

Independent literal replay at n=5 across all 1024 labeled tournaments (Hamilton paths counted by all 120 permutations): raw adjacent Hessian squared mean 21/2 and disjoint mean 3. Both equal the formula after multiplication by (n!/2^(n-1))². No asymptotic tail estimate is used. The restricted all-order interaction-support theorem and energy do not explain the forbidden Hamilton counts 7,21 or establish their exclusion for larger orders.
