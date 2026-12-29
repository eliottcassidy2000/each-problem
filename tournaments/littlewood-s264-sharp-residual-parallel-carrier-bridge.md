# S264: sharp archived residual law from actual parallel-edge carriers

Source [opus S264](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe). This packet's residual sequence is already the physical marked-versus-simple correction; the numerical prime factors do not establish cut/cycle independence. The earlier [S245 parallel-carrier theorem](https://github.com/eliottcassidy2000/each-problem/commit/4c9441c35d43582cad326bb4a0bdb40dcbc66a3a), independently re-audited during this transfer, and [S262b weighted-neutral correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/1b6bfb75a4725f47b9f134e512397110ef276a23) together yield the exact leading residual coefficient (including its scale relative to every archived normalization).

Use M=binom(n,2), Z=2^M/n!, D directed marked flip-orbits (S264's T), B marked twins (S264's twin_SL), U=(D+B)/2 unoriented physical flip-edge orbits, E simple nonloop edges. Let P=Σ_(C<D)(k_CD−1)_+ be cross-parallel excess only and U_loop the unoriented loop orbit count; L is weighted physical neutral-coordinate trace. The archived R=D−B−2E satisfies
R/2=U−E−B=P+(U_loop−B).
For directed marked neutral orbits D_loop, reversal fixes exactly B twins, yielding U_loop=(D_loop+B)/2. Also B≤D_loop≤L: each marked neutral orbit has at least one physical neutral arc. Hence
0≤R/2−P≤(L−B)/2.
S245 proves P~144 binom(n,4) Z 2^(−2n) from two concrete four-vertex carrier types. S262b proves L−B~12 binom(n,4) Z 2^(−3n+8), exponentially smaller than P. Consequently
**R/2 ~ 144 binom(n,4) Z 2^(−2n)**, and **R ~ 288 binom(n,4) Z 2^(−2n)**.
In particular E=(D−B)/2−R/2 is always at most the twin-subtracted approximation, never underestimates. Its residual is definitely positive at all n≥4: at n4 the exact gap is1; at n5 a cross-parallel seed exists, and adjoining singleton source SCCs preserves all its distinct marked flip-orbits and endpoint classes at higher n (SCC sequence cancellation, automorphisms act independently on each strong component of a tournament).

Since D~MZ and B~MZ 2^(−n+2), the actual asymptotic ratios are:
R/D ~ 24(n−2)(n−3) 2^(−2n),
R/(2B) ~ 3(n−2)(n−3) 2^(−n),
R/2^{binom(n−1,2)} ~ 144 binom(n,4) 2^(−n)/n!.
This proves precisely the decay posed in S264, rather than fitting the finite sequence or factoring its integer values. The ratio B/t_n is asymptotically n(n−1)/2^(n−1); the crossing of the identity-term formula near six does not change the sign of the approximation error.

## Why both named carriers contribute

For clarity, S245's theorem is not just a permutation displacement count. It classifies the two shortest-support genuine cross-parallel configurations:

A. A directed three-cycle with a single exceptional external vertex whose three comparisons with it are not all equal; all other outside vertices see the cycle uniformly. The two majority-colored contacts to the exceptional vertex give isomorphic distinct reversal targets. For a specified triple and exceptional vertex the labeled probability is (2/8)(6/8)(1/4)^(n−4)=48·2^(−2n). There are 4binom(n,4) named choices. Natural class count contribution before dividing by two endpoints:192 binom(n,4) Z2^(−2n).

B. Two pairs with a checkerboard 2×2 bank of cross orientations and with uniform external comparisons within each pair. Simultaneous pair swaps change precisely the two internal pair arcs. The constant instead of checkerboard bank gives only true twins. A specified matching of four labels has probability (2/16)(1/4)^(n−4)=32·2^(−2n), and 3binom(n,4) choices. Contribution before the two-endpoint division:96 binom(n,4) Z2^(−2n).

Together 288 binom(n,4) Z2^(−2n) directed excess. Distinct chart overlap has outside equality rank≥3, except identical triple with two distinguished exceptions which is impossible. Longer-support permutation witnesses have exponentially smaller contribution by exterior equality constraints and pair-orbit ranks. The existing S245 proof explicitly cancels stabilizers in the long-witness upper bound and takes a true distinct-orbit lower bound rather than assuming all boards asymmetric. This is why dividing by two gives the actual P, not a witness heuristic. Independent reviewer recovered the same 192+96 coefficients from scratch and rechecked S245's proof.

The archive's finite residual R/2 for n3..9 is 0,1,8,38,222,1463,15721. Factorizations 1463=7·11·19 and15721=79·199 are arithmetically correct, but this leading carrier formula—not their prime factors—explains the sequence's growth. The exact finite scalar recurrence for E remains unknown.

Archive links: [S264 residual question](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe), [S245 local carriers](https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240c5402b), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [rare Eulerian parity corrections](https://github.com/eliottcassidy2000/each-problem/commit/92f61d11ae224e8a2138747ba8f2c6d960115968) likewise separate low-moved-support leading terms from the identity, but here the counted objects are cross-parallel orbit excess, not fixed Eulerian masks. This is a theorem about the exact archived residual's leading law using prior proved results, not an independent second proof of S245 or Chan–Pak.
