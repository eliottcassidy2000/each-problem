# Arbitrarily delayed nonzero p-adic constant-term faces with fixed unit coefficients

Actual [S228 positive coefficient proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKPositive.lean) establishes real positivity if a balanced composition exists. The [one-read p-power limit criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798880497741299) asks how far the first certified nonzero digit can be delayed on a multi-charge lowest valuation face. Here is a sharp obstruction, even with a fixed positive unit coefficient bank and primitive charges.

Fix prime p. Take any integral g(X) with g(0) a p-unit, degree d of its reduction mod p positive and not divisible by p. Let F_(p^s) be a splitting field of the reduction, and choose r a positive multiple of s. Q=p^r. Put
    f_r(z)=z^(1-Q) g(z^Q).
All nonzero charges are congruent to 1 mod Q. If g has constant and linear terms both units then the charge gcd is 1; if g has at least three positive unit coefficients the whole support is a genuine multi-charge lowest face (all valuations zero).

**Theorem.** Every CT(f_r^n) is either zero or divisible by p^r. On the entire ray n=Q p^k, k>=0, its p-valuation is EXACTLY r, and CT(f_r^n)/p^r = g(0)d mod p. Thus every coefficient below digit r vanishes for every power and every p-adic ray, but on the indicated ray the first nonzero digit is r. In particular for fixed p choose g=1+X+X^(p+1). All three coefficients are units, degree p+1 is prime to p, and charge set {1-Q,1,1+pQ} has size three, gcd one and both signs. This gives infinite r with log-scale growth of first nonzero digit in the charge diameter (p+1)Q, without increasing the number of charges or coefficients.

Proof of the lower bound: a zero-sum charge word of length n must have Q|n. Under cyclic rotation each word has period d0|n; if it repeats a shorter block then the shorter block also has charge zero in the ordinary integer lattice, so Q|d0. Its orbit contributes d0 times one integer product of coefficients. All orbit sizes are multiples of Q. Alternatively for n=Q t, CT=[X^((Q-1)t)]g(X)^(Qt). The logarithmic derivative identity K[X^K]g^n=n[X^(K-1)]g^(n-1)g', with K=(Q-1)t, gives CT=Q/(Q-1)*[X^(K-1)]g^(n-1)g', proving divisibility by Q.

For the exact ray, n=Q p^k and K=(Q-1)p^k<n. In F_p[[X]], g^n=g(X^n), so for exponents below n, g^(n-1)g' is g(0)g'/g. Factor the reduction g=g(0) prod_i(1-lambda_i X) with nonzero lambda_i in F_(p^s), counted with multiplicity. Then [X^(K-1)]g'/g=-sum_i lambda_i^K=-d because s|r, so every lambda_i^(Q-1)=1. Dividing the derivative identity by Q gives CT/Q=(Q-1)^(-1)*(-g(0)d)=g(0)d mod p, nonzero. No separability or root choices matter.

In particular for p=2 choose g=1+X+X^3, irreducible cubic over F_2; every r divisible by 3 works with just three unit charges, diam 3*2^r. A binomial-power variant works at EVERY r: use g=(1+X)^2 at odd p, or (1+X)^3 at p=2. This has three or four all-unit coefficients. Direct exact Kummer/binomial identity yields the same valuation r (and g(0)d mod p). No uniform valuation-stability seed precision can be bounded in terms of p and number of charges alone even on these positive faces. This does not deny a support-diameter-dependent bound, and is not a complex DvdK theorem.

## Archive lenses
- [Rooted winding and diagonal boundary](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b): a literal word period enforces the marked divisibility independently of averaging.
- [Shifted prime factorial bank](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): derivative normalization isolates the prime-power loss.
- [Guarded Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): lowest nonzero coefficient can encode an actual geometric charge scale rather than mere support cardinality.

These concepts are indexed in [the marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md). Not a Lean replay.
