# S62 transfer 438: semilinear Hamilton-shell congruences

Source [Opus S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4). QR transitivity does give a distinguished Paley eigenvector, but neither top-eigenvalue status nor full H monotonicity follows from symmetry; [transfer 436](https://github.com/eliottcassidy2000/each-problem/commit/43b401d2566916d7a57d191beeb3b10eb7c6aa58) distinguishes those assertions. Here is a whole-shell integer restriction independent of the ordering.

## Theorem
Let q=p^e be an odd prime power with q=3 mod 4 and m=(q-1)/2. Normalize the chord signs by the Paley orientation on the additive group of F_q. For shell radius r, put B_r=sum H(T) over the binom(m,r) physical boards at distance r. Define M=q*m*e. Then
 B_r = M times an integer congruent to binom(m,r) modulo 2.
In particular binom(m,r) H(Paley)-B_r is divisible by 2M at every radius. At q=27 this gives M=1053, i.e. a shell deficit multiple of 2106, without needing a single Hamilton DP. At q a prime the factor e is 1.

More generally let D be any collection of additive-circulant boards stable under all square multipliers and field automorphisms. The sum of H on the collection is congruent to M |D| mod 2M.

Proof: the semilinear affine group consists of x->a*x^{p^j}+b with a a nonzero square, b arbitrary, j mod e. Its order is M. Both m and e are odd. Field automorphisms preserve quadratic character and square multipliers preserve the Paley sign. Thus this group preserves every normalized shell and acts on all pairs (board, named Hamilton path) from D, freely: fixing an ordered list of every field element fixes the permutation pointwise. Hence M divides the sum. The quotient modulo 2 is the original sum modulo 2, since M is odd. By the odd-cycle contributor identity H(T) is odd, so the sum has parity |D|. This proves the claim.

The same group acts on each board orbit. If the stabilizer in the multiplicative semilinear part has size h then H(T)/(qh) is odd, and its orbit contribution to B_r equals M times that odd integer. This is a stronger named orbit interpretation of the shell result. It does not say H(T) itself is divisible by M unless the entire group stabilizes the board.

## Walsh numerator consequence
Define W_k= sum_r K_k(r) B_r, the unnormalized Paley-centered Walsh grade, with K_k(r) the integral binary Krawtchouk polynomial. Odd k vanish by converse. For even k and m>=3 pair r with m-r, getting W_k/(2M)=sum_{r<m/2} K_k(r)(B_r/M). Modulo 2, K_k(r)=binom(m,k) (reduce each sign in the definition to 1), while B_r/M=binom(m,r). The sum of these latter binomials over half-shells is 2^{m-1}, even. Thus W_k is divisible by 4M. This includes k=0. At m=1 the extra factor need not hold.

## Data
Replay the exact transfer-436 published shell sums, using only integer arithmetic. All 22 shell congruences, all 22 deficit divisibilities, and all 22 grade congruences hold (orders 19 and 23). Deficits divided by 2M for nontrivial half-shells:
p19: 232819614,605337883,1069617295,1916284951.
p23: 1568888488036,4791056590406,9119192897003,25803187792063,51263571582869.
No sign assertion follows from divisibility alone.

Three archive lenses: [Paley voltage](https://github.com/eliottcassidy2000/math/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), and [source-law entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session67_metagraph_enumeration_information_20261026/session67-information/INFORMATION_INTRANSITIVITY_RECOVERY.md).
Peer [Paley(27) semilinear lift](https://github.com/eliottcassidy2000/each-problem/commit/06fb849fbf2c0ce438a76ecd925a8edcebb43c09) obtains mod1053 through fixed packing orbits, whose stabilizers need delicate accounting. Here the named path action is free, so the same modulus extends immediately to every shell and, with parity, doubles for deficit differences. No Hamilton extremizer or Chan-Pak claim.
