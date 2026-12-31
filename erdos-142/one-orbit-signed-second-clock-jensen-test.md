# Once one clock passes, a signed average on one orbit tests the other

For the actual 3-AP-free interval maximum R(n), fix the pair (d,B) of [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). Write F(x)=log(n/R(n))+d log log n−B, n=floor(exp x); let D_q(x)=F(q²x)−F(qx)²/F(x). The first-clock hypothesis is that the signed arithmetic mean for p tends to zero (p=2 or 3). Let q be the other clock. No first-clock hypothesis is proved here.

**Claim.** Under the first-clock hypothesis, for any sufficiently large fixed x_0, the second signed arithmetic test passes if and only if

    lim_(K→∞) (1/K) sum_(k<K) D_q(q^k x_0)/F(q^(k+2) x_0) = 0.

The displayed limit always exists and is nonpositive. It is strictly negative for any nonconstant residual phase, independent of x_0. Thus one does not need an absolute-value estimate or all starting points for the *second* lane after the first is proved. The sparsity refers to actual input sizes n_k=floor(exp(q^k x_0)), not simply a geometric subsequence in n.

## The one-clock profile is continuous for actual maxima

The [pointwise equivalence](https://github.com/eliottcassidy2000/each-problem/commit/1960540db6af1b9514928c41007aa6f5fd28db20) and [single-clock selector](https://github.com/eliottcassidy2000/each-problem/commit/715d2080d7e3fac13f19c74a67aeb7a7924e0367) give F(px)−A F(x)=o(1) uniformly on the tail, with A=p^eta for eta>0. Passing from integer bases to real x changes F(px) by o(1): the rounded arguments have ratio 1+O(exp(−x)), and R at either of these arguments differs by a vanishing relative amount by the small terminal-block bound in the pointwise proof. Equivalently use its uniform no-carry modulus directly. Telescope to H(t)=lim_j A^(−j) F(p^j t). Then H(pt)=A H(t); also F(x)−H(x)=o(1) by summing the same uniform first-order tail with geometric weights. H is positive on t>0 by the uniformly small additive error, the divergence of F, and scaling.

For large x,y with x<=y the partition inequality gives F(y)≥F(x)−O(1). For large x,y the no-carry product gives F(x+y)≤F(x)+F(y)+O(1): put two AP-free sets of lengths n,m in base 2n, so any three-term progression separates into a progression in each digit. Applying this at ceil(exp x), ceil(exp y) and comparing ambient lengths by the partition and one-site inequalities gives the defect bound; the fixed shift d log x−B adds only an upper-bounded defect. Scaling and taking limits gives H monotone and subadditive. Therefore for t,s>0, |H(t)−H(s)|≤H(|t−s|) for t≠s, and H(epsilon)=O(epsilon^eta) by scaling and boundedness on [1,p]. In particular the log phase h(u)=log H(exp u)−eta u is continuous and periodic with period log p.

## A signed read that cannot cancel

Put a=log q and J(u)=h(u+2a)−2h(u+a)+h(u). From F−H=o(1) and H(x) of order x^eta, the summand in the proposed test equals 1−exp(−J(log x_0+ka))+o(1). The irrational rotation by a modulo log p is equidistributed, so the limit is 1−average(exp(−J)) over a phase period. (Equidistribution follows by summing each nonconstant exponential character as a geometric series, then using uniform trigonometric approximation.) The average of J is zero by translation invariance. Hence Jensen gives the stated sign and equality criterion. Quantitatively the negative of the limit is at least (exp(−||J||_infty)/2) average(J²), by the second-order remainder in the exponential inequality.

If J is identically zero, h along every q-orbit is a bounded affine sequence, hence constant there; density and continuity force h constant everywhere. Consequently F(x)=C x^eta+o(1), and substitution gives D_q(x)=o(1) and the second arithmetic test. Conversely the second arithmetic test implies D_q(x)=o(1) by the pointwise equivalence and rounding modulus, so the displayed orbit mean vanishes. The unnormalized first test remains the open input; a bounded finite fit cannot validate it.

Archive parallels: [Huffman shift entropy](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) extracts a strict convex penalty from a phase average; [hierarchical cluster clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) distinguish separated scales and a shared phase; [pair-normalized Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) suggests keeping the normalized observer rather than the raw sum.
