# S5996: exact adaptive carry-envelope clock and frequency of near-quarter target bands

Source [complementary carry selector, section 4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_free_seam_second_move_20261117/arithmetic/SELECTOR.md) proves genuine two-sided approximation by a physical +2 family with error O(sqrt(m(delta+1))+L+m/L), L a dyadic low-sum-bit length, M=ceil(sqrt(N/64)), m=M+delta least integer ≥M congruent −1 mod L. Its universal exponent is 1/3 in N; some bands achieve 1/4. We determine the exact feasibility and frequency of the **proved adaptive cost envelope**, not of the unknown true nearest physical count.

## Exact one-rung test

Define delta_L = (−1−M) mod L in [0,L−1]. For dyadic L>=2 use the equivalent max envelope

    E_M(L)=max{sqrt(M(delta_L+1)), L, M/L}.
    E(M)=min_(dyadic L>=2) E_M(L).

For the relevant L<=M, M<=m<2M so replacing m by M changes the source error bound by an absolute factor only. Also max and sum differ by at most factor3. For every T>0 put L_*=max(2,2^ceil(log₂(M/T))). Then exactly

    E(M)<=T  iff  L_*<=T AND delta_(L_*)+1<=T²/M.

Proof: M/L<=T requires L>=L_*. As L doubles, delta_L is nondecreasing (the old residue is either retained or increased by L), and L itself is increasing. Thus among eligible larger L, both other conditions are cheapest at L_*. This proves equivalence, including the carry boundary. The optimum can also be obtained by finding the first power L at which max{sqrt(M(delta+1)),L}>=M/L and comparing it with the preceding allowed power; a monotone binary search on exponents needs O(loglog M) comparisons. For integer T all tests can be squared and use only integer arithmetic. The actual bracketing from the source remains sign-based, not a monotonicity assumption on F.

Exhaustively compared this one-rung test against all dyadic choices for M=2..1024 and integer T=1..128 (130,944 comparisons); all agreed. Each decision is certified by squaring the square-root threshold. The proof does not rely on the finite checks.

## Sharp exceptional-band exponent

Fix gamma in [1/2,2/3] and a sufficiently large fixed constant C (for example C=8). For M uniformly counted in [X,2X], the number of scales for which E(M)<=C X^gamma is

    Theta_C(X^(3gamma−1)).

Constants may be chosen for each fixed gamma; at gamma=2/3 the estimate says Theta(X) scales and is compatible with the universal bound. At gamma=1/2 it says only Theta(sqrt X) scales. For gamma<1/2 there are no such scales for all sufficiently large X because E>=sqrt M, from L and M/L. This is a sharp counting theorem for the envelope.

Upper bound: for M in this interval, T=C X^gamma and L_* lies between X/T and 4X/T for large X. It takes at most two consecutive dyadic values (plus an endpoint case). The exact test requires delta_(L_*)<=(T²/X)−1. In each period L_* the number of qualifying residues is at most min(L_*,floor(T²/X)); the full interval gives at most O((X/L_*+1)·T²/X)=O_C(X^(3gamma−1)). A partial period can only reduce count up to this error.

Lower bound: fix ONE dyadic L with 2X/T<=L<4X/T (>=2 for large X). For C>=2, L<=T on this gamma interval. Require delta_L+1<=T²/(2X), which ensures E_M(L)<=T for every M in [X,2X] in those residue classes. Every complete L-period contributes min(L,floor(T²/(2X))) such M. Since gamma>=1/2 and C>=8 this is bounded below by a positive constant times min(L,X^(2gamma−1)), and since gamma<=2/3 the resulting total is Omega_C(X^(3gamma−1)). QED.

Translating to actual target heights N in the source bands 64(M−1)²<N<=64M², each scale receives Theta(X) consecutive N when M~X. Let beta=gamma/2 and Y~X² be the large N scale. The proportion of these targets for which this envelope certifies error O(Y^beta) is Theta(Y^(3beta−1)) for 1/4<=beta<=1/3. In particular the quarter-exponent certificate occurs on a Y^(−1/4) fraction, while the one-third bound is universal. For eligible L satisfying the envelope, L=O(M^(2/3)) and delta+1=O(M^(1/3)), and the sign bracket has positive addresses at large M by the source calculation. All qualifying N therefore have a physical two-sided +2 approximation with the stated bound. The upper count is an upper bound on *certification by this proxy*, not on actual closer witnesses (the actual F carries or a different source may perform better).

## Mechanism and transfer

An apparent O(log M) scan over possible binary precision is really a meeting of one nondecreasing cost and one decreasing cost; the next higher bit cannot decrease the least carry deficit. This provides a concrete first-hit geometry for the exact proof envelope, but not exact target selection. Three archival roots: radix-8 four-state balanced collar bank, paired-digit mixed curvature with sign −D_A D_C, and fixed h5,P256 center displacement33(u+w+1). Shannon S134 logarithmic affected-core bound and Littlewood S179 first-slope crossing necklace pricing suggest related distinctions between a certificate's rarity and the population of actual events. No universal Chan–Pak or Collatz claim.
