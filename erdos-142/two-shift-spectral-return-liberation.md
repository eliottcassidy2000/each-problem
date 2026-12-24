# Actual-bin cheap-cover test via two shifts and a weighted spectral return

Follow-up to [mesoscopic blocker isolation](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012), [fixed-budget exchange](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514), and [named deletion response](https://github.com/eliottcassidy2000/each-problem/commit/3ce0f20a651035e6eb370318f0f42c3c1adf007e). The first moment of blocker mass is large, so we seek an actual fresh lower tail through a return of the completed-pair correlation rather than assuming a small mean.

## 1. Two-shift freshness: no overlap assumption needed

Let A be AP-free, with exterior B=A\I and shielded candidate interval J inside I. Let C be any nonempty subset of A intersect J with a buffer of 2H at its right end, so C+t and C+2t lie inside J for any integer 1<=t<=H. Since A is AP-free, for every c in C and t>0 it is impossible that BOTH c+t and c+2t belong to A. Thus one of these two translated copies contains at least |C|/2 genuinely new candidate sites outside A.

Let e_B(x) be the number of literal exterior blocker pairs. If for some t both shifted completion sums obey
sum_(c in C) e_B(c+t) <= Gamma |C|,
sum_(c in C) e_B(c+2t) <= Gamma |C|,
then at least |C|/4 distinct genuinely new sites in J have e_B(x)<=4Gamma and hence cover size tau_x<=4Gamma. Indeed choose the fresher shift and discard its entries with e>4Gamma by Markov. The retained candidate pool is itself AP-free because it is contained in a translate of C.

This is a lower bound on the actual fresh cheap-cover population, not an occupancy observation or an artificial sparse lift. The missing premise is the two small shifted correlation sums; the next lemma makes that premise a finite weighted spectral return test on the actual bin.

## 2. Exact Fourier certificate for both correlations

Embed the ambient integer interval [0,N) in Z/P, with P odd and P>3N; phases will be evaluated only at candidates in the original interval, so any three-term congruence here involving three such sites is an ordinary integer relation (the residual in absolute value is at most 2N). Let c,b denote indicators of C,B and delta_C=|C|/P, beta=|B|/P. Fourier transform normalized by 1/P.

Define raw completion F(x) as half the number of ordered pairs y,z in B with y+z=2x, plus the number of ordered pairs y,z in B with 2y-z=x. For x in J this is exactly e_B(x): no diagonal pairs occur since J is disjoint from B. It is zero on C since A is AP-free.

The exact coefficient of F/P at frequency k is
G(k)=(1/2) b_hat(k/2)^2 + b_hat(2k)b_hat(-k),
where k/2 is the unique field-of-residues inverse of 2 mod P (P need not be prime). Thus the shifted correlation is
T(t):=sum_(x in C) F(x+t)=P² sum_k c_hat(-k) G(k) exp(2pi i k t/P).
Both identities follow by expanding the literal linear completion equations and applying orthogonality of the P characters. Since T(0)=0, only the differences of phases from 1 matter.

Put w_k=|c_hat(-k)|[(1/2)|b_hat(k/2)|²+|b_hat(2k)b_hat(-k)|]. By Parseval and Cauchy, sum_k w_k <=(3/2) delta_C beta. Choose any finite bank K of frequencies; denote W_K=sum_{k in K} w_k and V_K=sum_{k not in K}w_k. If t satisfies |exp(2pi i k t/P)-1|<=rho for every k in K, the same difference for 2t is at most 2rho. Hence both shifted sums satisfy
T(t),T(2t) <= P² (2rho W_K+2 V_K).
The two-shift theorem therefore supplies at least |C|/4 fresh sites with
tau_x<=e_B(x)<= (8 P²/|C|)(rho W_K+V_K).

In particular for target cover budget K0, it suffices that V_K<=K0|C|/(16P²), and rho W_K<=K0|C|/(16P²). No assumption that the small shifts have little overlap with A is required; the two-shift freshness argument supplies that automatically.

A sufficient existence condition for a suitable nonzero t<=H is H>=ceil(2pi/rho)^|K|: partition the |K|-torus into cubes of side <=rho/(2pi), put the H+1 consecutive multiple vectors into these cubes, and subtract two sharing one. This is a possible (conservative) return test, not a practical guarantee of a small bank for every dense AP-free set. The exact weighted tail V_K and available buffer H are the two quantities to measure in actual good-shell bins. For a relative cover bound theta beta²P, the required phase accuracy is on the scale theta beta and the tail threshold on the scale theta delta_C beta². For a truly small K0 they are correspondingly tighter. This is the unresolved quantitative burden.

Since the fresh pool is a subset of an AP-free translate and lies in a shielded window, any common exterior deletion set covering all selected blocker graphs makes the pool jointly admissible with the surviving exterior; no further internal thinning of that pool is needed. This provides a focused shared-cover search input rather than merely a list of low-cover vertices. It does not assert there is a cheap shared cover.

## 3. What the existing physical-bin energy controls directly

On the same good shells as the blocker mean theorem, split B into O(N/L) bins of length L. For a candidate interval J, each completion type (midpoint, left/right endpoint) connects a fixed owner bin to O(1) partner bins. For such a pair of bins A_i,A_j, the l² norm of the sum/difference convolution is bounded by (E(A_i)E(A_j))^(1/4) by Cauchy on Fourier or difference counts; integer dilation leaves energy unchanged, and the midpoint restriction can only decrease the l² norm. The number of involved pairs is O(N/L). With M=O(dL) and E_i<=xi M³, xi=d^(1/4-o(1)), Cauchy across bins gives
(1/L) sum_{x in J} e_x² = O(xi d³ N²).
Together with the actual mean mu asymptotic to (1/2+min(alpha,1-alpha))d² N, the normalized second moment is O(xi/d)=O(d^(-3/4-o(1))). Paley-Zygmund forces a fraction Omega(d^(3/4+o(1))) of sites at a fixed positive fraction of the mean blocker count (and tau has the same lower-tail-of-high-count guarantee since e/2<=tau<=e). This is a *high-cover* statement, not the sought cheap-cover lower bound.

For cheap-cover CDFs the path/square identity tau=(e+o)/2 and wedge bound give, for any T>=0, s>0,
Pr(e<=T) <= Pr(tau<=T) <= min(Pr(e<=2T), Pr(e<=T+s)+E[W_x]/s),
where W_x counts adjacent edge pairs and e-tau<=W_x (check componentwise). Thus normalized e,tau distributions transfer at mean scale, but this controls no fixed small-count tail when mu diverges. The weighted spectral return is a genuinely different proposed lower-tail certificate. Neither the spectral tail condition nor a shared deletion-cover bound has been proved for all actual near-extremizers. Neither signed mean follows.

## Checks

For small AP-free subsets of [0,9) and translated interior subsets, replayed 1,431 literal two-shift freshness checks and their 1,431 Markov low-cover implications; 300 Fourier correlation comparisons at P=37 had maximum numerical error 1.1e-15. The identities themselves are exact by orthogonality and the AP-free property; no approximate Fourier test is used as a proof of a general small-bank bound.

Three archive lenses: [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477) retains frequency weights, [nested deadline phase](https://github.com/eliottcassidy2000/math/commit/1203dc7d8f11df97b2cecafb87d178f3ad9cc545) isolates a common return window, [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes an actual exit from a return. Here the two-shift AP-free exclusion is the freshness mechanism.
