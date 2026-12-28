# C011: exact prime-power fiber counts for the two-tetrahedral Eisenstein chart

Read the authorized research corpus chunk C011, lines 5001–5500, verified SHA-256 of source 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The chunk includes the relative-interval Mertens energy/RH criterion, Egyptian-loop Mellin–Plancherel identity, tetrahedral Eisenstein factorization and local/global gap, and Fermat Gaussian-vs-Eisenstein norm distinction. We extend the cubic-sum local chart to an *exact count for every target at every prime-power level*. No raw private source is reproduced.

Let G(x)=36x³−x and N_k(a)=# {(u,v) mod p^k : G(u)+G(v)=a mod p^k}. For p=2,3, G is bijective by the factored difference, so N_k(a)=p^k. For p>=5 let χ be the quadratic character mod p. Set s=u+v and t=u−v, so the sum is s(9s²+27t²−1).

At level one:
* a=0: Z=N_1(0)=2p−χ(−3)−1−χ(3). Indeed s=0 gives p solutions; the nondegenerate conic 9s²+27t²=1 has p−χ(−3) points, with 1+χ(3) on s=0.
* a≠0: N_1(a)=p−1+χ(27)∑_{s≠0}χ(a/s+1−9s²).
These are actual counts, not independent-image estimates.

Every nonsingular pair lifts to exactly p^(k−1) pairs for a specified residue a at level k. Critical pairs exist iff χ(3)=1: each coordinate is one of two p-adic roots u=±ρ of 108u²=1, by simple Hensel lifting. Their critical values are 0 (two opposite-sign critical pairs) and ±4ρ/3 (one same-sign pair each), with three distinct residues mod p. Thus for N_k, remove from N_1 the indicated critical pairs before multiplying by p^(k−1), then add the exact contribution of each critical pair computed below.

## 1. Exact quadratic chart on each critical neighborhood

At a critical root u0,
G(u0+z)=G(u0)+108u0 z²(1+z/(3u0)).
For z in pZ_p the factor in parentheses has a unique square root congruent to 1 mod p. The map z→z sqrt(1+z/(3u0)) is a bijection on pZ_p and every finite p-power reduction: its derivative is 1 mod p, so Hensel lifting gives a unique z for each target. Equivalently solve w²=z²(1+z/(3u0)) with the chosen near-identity root map. It is an exact coordinate change, not a truncation of the cubic.

A critical pair (u0,v0) therefore gives the quadratic equation
X²+εY²=D, X,Y∈p Z/p^k, ε=v0/u0∈{+1,−1}, D=(a−G(u0)−G(v0))/(108u0).
At k=1 it contributes one. At k>=2 contribution is zero unless p²|D; if p²|D, divide by p², count the whole quadratic fiber mod p^(k−2), and multiply by p² for the free final digit of both coordinates. The quadratic form splits if ε=−1 or χ(−1)=1; otherwise it is anisotropic.

For m>=1 and r=min(v_p(d),m), the exact number Q_m(d) of pairs mod p^m in the reduced quadratic chart is:
* Split, r<m: (r+1)(p−1)p^(m−1).
* Split, r=m: p^(m−1)[(m+1)p−m].
* Anisotropic, r<m: zero if r odd; (p+1)p^(m−1) if r even.
* Anisotropic, r=m: p^(2 floor(m/2)).
At m=0 use Q_0=1.

Proof in the split case: invertible linear coordinates identify the equation with XY=d. For each possible valuation i of X there are (p−1)p^(m−i−1) choices, and p^i choices of Y if i<=r<m; for zero d all i<m qualify and X=0 contributes p^m. In the anisotropic case the equation is the norm from the unramified quadratic extension. For nonzero target only even valuation r=2i is possible; after dividing both coordinates by p^i the unit norm fiber mod p^(m−2i) has (p+1)p^(m−2i−1) points. This follows already over F_(p²) by the cyclic group's norm map and at each next digit by the nonzero gradient (one free digit). Restoring the p^(2i) free digits gives the formula. For target zero both coordinates must be divisible by p^ceil(m/2).

## 2. Closed zero-shell result and exact valuation law

Put d=1+χ(3) (either 0 or 2). For a divisible by p and r=min(v_p(a),k),
N_k(a)=p^(k−1) [ Z−d + d(r−1)(p−1) ] for 1<=r<k,
N_k(0)=p^(k−1) [ Z+d(k−1)(p−1) ].
The nonzero formula also covers r=1: neither singular neighborhood contributes. For zero, each split local product chart adds p^(k−1)[1+(k−1)(p−1)].

In particular when χ(3)=1, the normalized zero fiber grows linearly in k: the factorized Eisenstein chart has a named normal-crossing seam. When χ(3)=−1 there is no growth at all. This turns the previous local-surjectivity result into a precise *mass* calculation. For example N_3(0)=7381 at 11 and 11999 at 13. At a nonzero critical value the two other possible local laws are split and anisotropic, according to χ(−1); both were included in the finite replay. The count modulo a composite is the product of its local prime-power counts by CRT, so the full finite mass register has an exact tensor decomposition. Universal residue coverage does not remove the positive-integer factorization obstruction or imply Pollock.

## 3. Exact finite verification

For p in {2,3,5,7,11,13,17,19,23,29,31}, k=1,2,3 with p^k<=2500, computed all residue histograms of G and directly convolved them. Compared every target with the formulas above, checking the critical roots by brute modular evaluation. 7,549 target checks, 8,906,605 ordered residue-pair mass checks, including split and anisotropic nonzero critical neighborhoods. All matched. Reproduction algorithm: histogram h[r]=count of x with G(x)=r; N[a]=sum h[r]h[a-r]. Directly find roots of 108x²−1 mod p^k; for every ordered root-pair whose critical value agrees mod p subtract p^(k−1), then add the exact local quadratic count. All arithmetic integer. No numerical/root approximations.

Three archive lenses: [cubic-floor weighted Smith loss](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cubic-floor-divisor-polarity-weighted-smith.md), [Zeckendorf divisor board](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md), and [opposed Pell norm charts](https://github.com/eliottcassidy2000/abstract-structures/commit/465b27686de6a130f88fd488e9bf475b74e473be). The [Collatz 110 prime-power phase](https://github.com/eliottcassidy2000/each-problem/commit/5407387c401790593633012673384f9551863bdc) provides a complementary unit-side delay; the present chart has an actual singular quadratic seam. The restriction to two shifted tetrahedral indices divisible by six is essential; the five-term Pollock problem remains open.
