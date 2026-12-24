# Rational free-word values: the denominator's multiplicative-order clock

## Source and scope

Read all of [Plasma word_values.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/word_values.tex), lines 1–1122 (returned 1122 lines, 1123+ empty, blob f6428d160a1226d56c80aa2cd656e0224519087e). This includes prefix denominator rigidity, value/sign asymptotics, two-lift classification, median component spectra and the repeated-block Lagarias counterexamples. The integer distinct-value theorem explicitly fails uniformly over rational inputs. We resolve the denominator dependence in two complementary regimes, using the source's common-bit bound, not a new claim of integer descent.

Write b=A/B in lowest terms, B>0, gcd(B,3)=1; L=ord_B(3), with L=1 for B=1. Let rho_n(b) be the fraction of distinct free-word values at length n, and K_n their sampled multiplicity. Define S_n(L) as the sum of the L largest binomial(n,j)/2^n atoms (cap L at n+1). Then

    rho_n(b) >= S_n(L),   P(K_n>1) <= min(1, 2(1-S_n(L))).

Indeed w(b)=(3^q A+B N(w))/(B 2^n); a collision forces B|3^q-3^q', hence q=q' mod L. Same-weight numerator injectivity is elementary (source lemma). The L largest atoms occur in a consecutive centered interval of weights. Every word in that interval has a distinct value, and each outside word can collide with at most one inside word. This proves both bounds. Exact injectivity for L>n. For L/sqrt(n)->lambda in (0,infinity), S_n(L)->2 Phi(lambda)-1 by the binomial CLT; for L/sqrt(n)->infinity, the union bound gives rho and unique fraction tending to 1 regardless of A. For L<=sqrt(n), S_n(L) >= c L/sqrt(n) by central local binomial estimates.

## Integer-track proof with denominator-safe stride

The subtle converse: for small rational starts with small order, the source's many-track upper bound actually carries over. Uniformly for n>=1, 1<=d<=n, l=n-d, let B_set be the final values represented by some word with G_l=|b|3^{J_l}/2^l<=1. Then

    2^-n |B_set| <= C min(1,L/sqrt(d)).

Choose M tracks X_i=b+3^(Li)(X-b), X uniform mod 2^n, 0<=i<M. These are integers because 3^L=1 mod B, and individually uniform since the slopes are odd. Their adjusted counts are p_i(t)=Li+J_t(X_i). Fix one representative of each value in B_set before sampling. Each representative occurs with probability 2^-n on each track; different representatives force different (p_i(n),T^n X_i) by the affine identity. For the same representative on different tracks these count marks differ by L(i-i'), so E Q>=M2^-n |B_set|.

Condition on low l bits, retain those with G_l<=1, and sort by adjusted count. For each adjacent retained pair, gap a>=0 and intercept I=y-3^a z integer exactly as in the source. |I|/(1+3^a)<=1+U_i+U_j because both homogeneous contributions at b are bounded by one. The remaining common quotient has odd slope, hence uniform mod 2^d. The source pair bound gives failure <=C(1+a+sqrt(log(3+U_i+U_j)))/sqrt(d). Summing adjacent comparisons, gaps telescope to <=L(M-1)+l, each offset enters at most twice, and E sqrt(U) is absolutely bounded. Hence E Q<=1+C(LM+l)/sqrt(d); take M->infty. No rational input is fed into the integer Collatz common-bit lemma; X_i and all iterates there are actual integers.

For |b|<=2^(gamma*n/4), gamma=1-log_2(3)/2, choose l=floor(n/2). Hoeffding gives P(G_l>1)<=C exp(-c n) (adjust absolute constants at small n). Values not represented by retained words are at most the number of nonretained words. Thus

    rho_n(b) = Theta(min(1,L/sqrt(n)))   uniformly in this small-input range,

with absolute constants. For general b, same source comparison with G_n>n^2 and G_n<=2^-d gives

    |rho_n(b)-Phi(z_n(b))| <= C min(1, L^(2/3)*n^(-1/6))

by d=ceil(L^(2/3)n^(1/3)) when L<=n^(1/4), and trivial otherwise. Here z_n is the source normal transition coordinate, and at b=0 take Phi=0. The large-G separation proof uses only offset bounds and same-weight injectivity, valid for arbitrary real inputs. The middle weight band is O((d+log n)/sqrt n). More generally the small-multiplicity discrepancy has upper bound C min(1,(rL)^(2/3)n^(-1/6)) with threshold r. The phase law survives fixed rational denominators coprime to 3 but is not uniform as the order grows. At the opposite extreme, even b near zero with L>>sqrt n yields almost all distinct words.

E.g. B=2^a, a>=3, L=2^(a-2), so denominator bit depth near (log_2 n)/2 +2 controls the small-input crossover. This follows from v_2(3^(2^j)-1)=j+2 for j>=1 (factor into 3^(2^(j-1))±1). The order, not denominator magnitude alone, is the count register.

## Finite audit / connections

Exact integer replay: for n=1..10, 1<=B<=40 coprime to 3, -3<=A<=3 coprime to B, recursively enumerate pairs (3^q,N), appending e=0 leaves N unchanged and e=1 sends N to 3N+2^i. Group by A*3^q+B*N. 1,350 parameter checks of residue order, both inequalities. First observed nontrivial L>=2 collision: n=3, b=-3/4, L=2, 7 distinct values, 2 nonunique words, central lower bound 6.

Three historical bridges: [rational three-cycle exact denominator four and order-six lift](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/01-canon/theorems/THM-4146-rational-three-cycle-order-six-lift-horizontal-divisor-fibre-firewall.md) (different dynamics; the precise denominator separates scalar orbit from linear lift); [rational two-shore edge and Stern–Brocot gauge, THM-4057](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/01-canon/theorems/THM-4057-stern-brocot-depth-pullback-and-rational-edge-tournament-gauge.md) (affine slope marks must survive rational gauge); and [central Gilbreath translation seam](https://github.com/eliottcassidy2000/math/commit/152f9363421c804ec39589adece076fa5edee763) (keeping actual residue label rather than shape). Lagrange's [cyclotomic first-residue window](https://github.com/eliottcassidy2000/math/blob/0fd060b2c712eab05f4df60cd1f8bbbc20a0d6ee/research/lagrange-cyclotomic-first-residue-window-and-apex-inversion-law.md) gives a complementary physical fiber law: weight/rotation exact uniformity, here count modulo L provides a rigorous *disjoint* center-strip bank. No conjectural identification of these clocks.

Open: close the uniform rational normal-transition gap between L=o(n^1/4) and L~sqrt(n), and extend to denominators divisible by 3 without losing early weights. Neither ordinary Collatz convergence nor counterexample powers follows from a free-word count.
