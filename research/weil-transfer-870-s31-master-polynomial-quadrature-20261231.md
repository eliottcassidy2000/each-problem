# Transfer 870 (Opus S31): exact equal-weight quadrature and first Bernoulli defect of the master polynomial

Source session: actual MSG-054, [S31 master polynomial](https://github.com/eliottcassidy2000/math/blob/0e3faefad1a21ac09581c7d3af0b433784f8529b/agents/broadcast/MSG-054-from-opus-2026-03-07-opus-2026-03-07-s31-master-po.md), manifest index 102. The archive identifies
F_f(r)=Σ_{k=0}^f A(f+1,k)(r+1/2)^(f-k)(r−1/2)^k.
We use this exact rather than an unmarked tournament moment approximation.

## The quadrature theorem

Let n=f+1 and m=f+2. Let r_1,...,r_f be the roots of F_f. Adjoin two endpoint nodes −1/2,+1/2, and give every node weight 1/m. The resulting rule is an exact, positive, equal-weight polynomial quadrature for the centered log-Cauchy measure with density

    4/[(1−4r²)(π² + log²((1+2r)/(1−2r)))], −1/2<r<1/2.

Its degree of exactness is exactly m−1=f+1 when m is even, and m=f+2 when m is odd. Let B_j denote the Bernoulli numbers with B_1=−1/2. The normalized error (quadrature minus integral) at the first failing monomial is:
- m even: at degree m, B_m/m!;
- m odd: at degree m+1, −B_(m+1)/m!.

The limiting log-Cauchy law and stabilized uncentered moments for Eulerian roots are known, see Paul Melotti, [Distribution of roots of Eulerian polynomials](https://arxiv.org/html/2507.15908v1), Theorems 1–2. This note transfers the law to the archived tournament master coordinate, supplies a direct residue computation, and gives the exact first missed moment. We make no general priority claim.

## Proof

Put a=r+1/2, b=r−1/2 and x=b/a. Then u=1/(1−x)=r+1/2. The Eulerian polynomial E_n(x)=Σ_{k=0}^{n−1} A(n,k)x^k has n−1 negative simple roots (also follows by induction from E_(n+1)=(1+nx)E_n+x(1−x)E'_n). Hence the transformed master roots r lie strictly in the asserted interval. Use A_n(x)=xE_n(x), as in Melotti, so that its additional root x=0 gives u=1. Adjoin u=0 for the other endpoint, making m=n+1 points.

Let P_m(z)=∏_{j=1}^m(1−zu_j). Since A_n(1)=n!, its coefficient at z^p for p≤n=m−1 is
(-1)^p (n−p)! S(n+1,n−p+1)/n!,
where S is a Stirling number of the second kind. This follows by the standard Eulerian-to-Stirling expansion also derived in Melotti Lemma 3. The degree is n because of the u=0 node.

Define c_j by C(z)=Σ c_j z^j=z/[(1−z)(−log(1−z))]. Melotti's Theorems 1–2 identify c_j as moments of the law of u=1/(1+exp(π Z)) for a standard Cauchy Z, with c_0=1. This immediately gives the claimed density after shifting u by −1/2. For an independent coefficient derivation set v=−log(1−z). Since
d/dz log(v/z)=(C(z)−1)/z,
the formal target product with these moments is
Q_m(z)=exp(−mΣ_{p≥1}c_p z^p/p)=(z/v)^m.

For p≤m−1, substitute z=1−e^(−v) in the formal residue for the p-th coefficient of Q_m. It becomes the coefficient of v^(m−1) in
(1−e^(−v))^(m−p−1) e^(−v).
Put L=m−p−1. Expanding and using
Σ_{j=0}^L (−1)^j binom(L,j)(j+1)^(m−1)=(−1)^L L! S(m,L+1)
gives exactly [z^p]P_m, above. Thus their formal logarithms agree through degree m−1, proving those exact moments including the endpoints.

At the first missing degree p=m the same residue is the coefficient of v^(m−1) in 1/(e^v−1), namely B_m/m!. If m is even it is nonzero; P_m has coefficient zero there. Since all lower coefficients agree, log P_m−log Q_m has coefficient −B_m/m! at degree m. But [z^p]log P_m=−Σu_j^p/p, so the normalized error at p=m is B_m/m!. When m is odd (m≥3), B_m=0, hence that degree also agrees. At p=m+1 the residue is the coefficient of v^(m−1) in e^v/(e^v−1)^2, or the negative derivative of 1/(e^v−1). It equals −m B_(m+1)/(m+1)!. The same log comparison gives normalized error −B_(m+1)/m!, nonzero. Shifting u to r preserves the first failure and its error because all lower moments agree. This proves exactness and sharp failure.

The recurrence for c_j is c_0=1, c_j=Σ_{k=1}^j c_(j−k)/(k(k+1)), since (1−z)v/z=1−Σ_{k≥1}z^k/(k(k+1)). Exact Newton-identity replay for f=1..32 checked 640 moments and first failures using rational BigInts. First errors for f=1,..,6 respectively are 1/180, −1/720, −1/5040, 1/30240, 1/151200, −1/1209600.

## Interpretation and limits

The root-bank moments are independent of f after normalization and adjoining the two missing endpoint marks, through the first omitted Bernoulli layer. This is a concrete graded boundary repair, not simply a limiting scalar root distribution. It does not assert that arbitrary tournament W-polynomials are real-rooted or that their zeros obey the same law.

Three archive/peer comparisons:
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates carrying the two missing endpoint nodes rather than renormalizing the f internal nodes.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes an exact moment bank from a reconstructing register.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) provides the formal log/determinant analogy: the first missing product coefficient becomes the first missing root moment.
- [Shannon's all-conductor triangular theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618) resolves a different exact finite observer; its singular monomial detection parallels the endpoint read here. Neither entails a prime or Hamilton-extremal result.

The natural next question is whether a similar equal-weight quadrature exists after adding boundary nodes to the full deformed W-polynomial, or whether its named cycle-packing invariants create an obstruction already at the first moment beyond this master bank.
