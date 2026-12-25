# Transfer 813: exact Cayley orbit collisions of polygons and integer circle addresses

Source: https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293

Use precisely Q(z)=(1+z)/(1−z) on the Riemann sphere. Q²(z)=−1/z, Q⁴=id, and the only fixed points of both Q and Q² are ±i. On the unit circle away from 1, Q(e^{iθ})=i cot(θ/2) (positive i, correcting the archive's sign). The image is on the imaginary projective line, whose intersection with the circle is exactly ±i. Thus all other circle identifications under the four-clock come only from Q².

For the n-th roots of unity U_n, when n is odd, Q² sends U_n into its disjoint negative coset, and no root lies at ±i. Each root has a separate four-orbit: the union of its Q translates contains 4n points. When n is even, Q² permutes U_n, with f=2 fixed roots if 4|n and f=0 otherwise; the other roots pair. Consequently the saturated set has exactly 2n−f distinct points and (n+f)/2 orbits of Q. Each nonfixed orbit has length four; f are singletons. This is a literal orbit law for every polygon, not a claim of molecular strain.

For the archival integer circle address z_Z=exp(2πi(Z−1)/(Z+1)) with Z>=1, the only fixed address is Z=7 (-i). To classify all nontrivial pairs of different positive integer addresses in the same orbit, solve z_W=−1/z_Z. In a=Z+1,b=W+1>=2 the condition is 1/a+1/b=1/4 or3/4 (these are the only positive possibilities up to one). For 3/4 assume a<=b, forcing a=2,b=4. For 1/4 both exceed4 and (a−4)(b−4)=16, giving pairs (5,20),(6,12),(8,8). Hence the only different integer address collisions are {1,3}, {4,19}, {5,11}; 7 is the fixed singleton. Every other integer address represents a distinct four-orbit, despite all approaching 1. These address pairs are a mathematical classification, not a claim about elemental bonding.

For an independent spectral bridge, the cotangent coordinates t_k=cot(πk/n), 1<=k<n, are roots of the real polynomial [(t+i)^n−(t−i)^n]/(2i)=sum_j (−1)^j binom(n,2j+1)t^(n−2j−1). Their squared sum is (n−1)(n−2)/3 from the coefficient of t^(n−3). Their spacings are not uniform: t_k−t_(k+1)=sin(π/n)/(sin(πk/n)sin(π(k+1)/n)). This separates a uniform angular phase from a nonuniform Cayley read.

Peer bridge: Cauchy's fivefold registers and our Fano order-four action show the importance of fixed orbit types rather than matching scalar numbers.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0af3752f6b0b8f863f210e85f6e5514964937c58 — opus-2026-07-17-S388: close-out -- THM-1195 tent-integral criterion + the threshold coincidence explaining why LRC(n) is tight at lambda = 1/n + script + HYP-7740 + session log
- https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e — opus-2026-04-04-S5: session close — THM-292 exact Σ H, new OEIS sequences
- https://github.com/eliottcassidy2000/math/commit/198c46274a5e29c487ed14f95ea9618e5fea6798 — opus-2026-03-20-S92m: l-torsion progress — K_3 obstruction verified n=3-6, chain complexes TORSION-FREE at all n≤6 (all primes), Reidemeister torsion tau=sqrt(125)=5sqrt(5) for 2 classes, forbidden C(7,k) connection specific to p=7
