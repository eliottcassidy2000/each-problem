# S30 — Exact three- and four-root gaps: the doublet cusp is special to small modulus

Transfer 327/5399, named index 2609. [Mac-mini S30](https://github.com/eliottcassidy2000/math/commit/679136cf8bdbf8f5dcd7bf4abdab3fb4d1d2f5d2) compares the finite Z7 Gram cusp with the H=3 tournament cusp. [Our S27](https://github.com/eliottcassidy2000/each-problem/commit/0ebaf0b9a4c77e6e20e33c5bfbd4e99255d8491e) already proved the complete Z7 landscape exactly by autocorrelation. This session determines the three- and four-site gaps at every odd modulus in primitive directions, including the first prime where the four-site gap beats the doublet. This is a statement about roots of unity, not a physical Lonely Runner proof.

Let n>=5 be odd, z=exp(2pi i/n), and M_j(n)=min{|sum_{x in S}z^x|²: |S|=j}. For arbitrary primitive Fourier directions, multiplication of labels permutes the subsets.

## Theorem 1: three roots

M_3(n)=(1+2cos(2pi r/n))² where r is the nearest integer to n/3. Equality holds precisely on triples with circular integer gaps differing by at most one.

Proof. Let positive angular gaps A,B,C sum to 2pi. The squared resultant is 3+2(cos A+cos B+cos C). If C>=pi, put s=A+B<=pi. Then cos A+cos B=2cos(s/2)cos((A-B)/2)>=2cos²(s/2)=1+cos s. Thus the resultant squared is at least 5+4cos s>=1. The balanced candidate has squared norm <1 for every n>=5. In any remaining configuration all gaps are <pi. Fix the third gap C. Then cos A+cos B=2cos((2pi-C)/2)cos((A-B)/2); the first cosine is strictly negative. Transferring one lattice unit from the larger of A,B to the smaller, when their difference is at least two units, strictly decreases the resultant squared, without leaving the all-gaps-<pi case. Hence every minimizer is balanced. For n=3m+1 its integer gaps are m,m,m+1; for n=3m+2 they are m+1,m+1,m; for 3|n all equal. Rotate the equally spaced pair of gaps to put their common vertex at zero, giving the formula.

For prime p>=5, every minimizing triple in a fixed primitive direction is one of p rotations of the balanced-gap set. Over all directions the minimizers are exactly the p(p-1)/2 three-term progressions (unique center and sign-pair step), each with two minimizing directions. At p=7 this recovers the S27 AP branch but not the flat Fano branch, which is a separate maximum. For primes tending to infinity M_3(p)~4pi²/(3p²).

## Theorem 2: four roots

M_4(n)=16 sin²(pi/(2n)) sin²(3pi/(2n)).
The minimizers in the fixed direction are precisely the rotations of the circular gap word (1,m,2,m), m=(n-3)/2. In particular there are n minimizing subsets.

Proof. Choose one of the two consecutive-pair matchings in circular order so that both inner pair gaps u,v lie in [1,(n-1)/2] (at most one of the four circular gaps can exceed n/2, so a matching avoids it). Each pair contributes a vector of positive length L(u)=2cos(pi u/n), L(v)=2cos(pi v/n) with direction its angular midpoint.

If u≠v, reverse the triangle inequality gives resultant length at least |L(u)-L(v)|. The adjacent decrement L(k)-L(k+1)=4 sin(pi(2k+1)/(2n)) sin(pi/(2n)) strictly increases for k=1,...,(n-3)/2. Hence the smallest possible difference is L(1)-L(2), exactly 4 sin(3pi/(2n)) sin(pi/(2n)). Equality requires {u,v}={1,2} and opposite pair midpoint directions. The two inter-pair gaps then both equal m.

If u=v, the two midpoints are separated by an integral number of lattice sites, so their angular separation differs from pi by at least pi/n. The resultant length is at least 4cos(pi u/n)sin(pi/(2n)). The remaining two gaps are positive, hence 2u<=n-2 and u<=(n-3)/2=m. The bound is therefore at least 4 sin(3pi/(2n)) sin(pi/(2n)). Equality requires u=v=m and the two remaining gaps to be 1,2; this is the same circular word. Conversely that gap word realizes equality by either calculation. Squaring proves the theorem.

A nontrivial rotation fixing the subset would give an orbit length dividing 4 and n; since n is odd, the rotation stabilizer is trivial. Thus the fixed-direction count is n.

## Exact affine decoder and threshold

For prime p>=7, multiplying the minimizing gap word by 2 and translating gives {0,1,3,4}, whose centered form is {-2,-1,1,2}. Hence the four-site cores that minimize the gap in *some* primitive direction are exactly {c±a,c±2a}, a≠0. The center is decoded uniquely as sum(S)/4. If u maps {±1,±2} to itself, u=±1 or ±2; the latter is impossible because ±4 is not in {±1,±2} modulo p>=7. Thus the slope is determined up to sign and the number of extremal cores is p(p-1)/2, each attaining the gap in exactly two Fourier directions. This is an exact marked-site decoder, not a statement about a general tournament's automorphism group.

For a doublet M_2(n)=4 sin²(pi/(2n)). Consequently
M_4(n)/M_2(n)=4 sin²(3pi/(2n)).
It exceeds one at n=5,7, equals one at n=9, and is less than one at every odd n>=11. At n=11 this is already a strict failure of the S30 doublet extrapolation; e.g. the balanced four-site mask has primitive gap about 0.0559223 rather than 0.0810141 for the doublet. As p grows M_4(p)~9pi^4/p^4. This is a genuinely different order of vanishing, from paired cancellations rather than a single close antipode. Complement carries the same nonzero-direction spectrum. The p=7 floor survives exactly because n=7 is on the small side of this threshold.

General upper-scale construction: for fixed h and odd n>sum_{j=0}^{h-1}3^j, take a_j=(n-3^j)/2 and the 2^h subset sums of the a_j modulo n. Distinctness follows after multiplying by 2: signed sums of the superincreasing powers 3^j cannot vanish modulo n or as integers. The root sum factors as product(1+z^{a_j}), so its squared modulus is product 4sin²(pi 3^j/(2n))=O_h(n^(-2h)). This is an upper construction only, not a matching lower bound or an unrestricted extremizer classification.

## Tournament cusp: its minimum is not a finite-order coincidence

Camion's Hamilton cycle theorem says a strong tournament with s>=3 vertices has a directed Hamilton cycle. Its s rotations are distinct Hamilton paths. Strong components of an arbitrary tournament have a unique total order, and their Hamilton-path counts multiply (all cross-arcs are forward). Thus H=1 exactly for transitive tournaments; H=3 exactly for an ordered chain of singletons containing one C3 component. There are n-2 such unlabelled classes on n>=3 sites (position of the component), and n!(n-2)/3 labeled boards. This is the all-order cusp already suggested by S30, consistent with the known component minima. Unlike that nontrivial tournament height, the cyclic mask floor is not stable across p. Therefore identifying the two minimal relation labels is not an all-modulus geometric equivalence.

Diagnostic: all 809,599 triples and quadruples for odd n=5..45 were independently evaluated in the fixed Fourier direction; no lower norm or incorrect extremizer count was found. The proof is the two elementary angular inequalities, not roundoff. Triple count n/3 when 3|n, n otherwise; quadruple count n throughout.

## Archive and peer links

- [Order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9): Paley also has exceptional deletion homology, distinct from the Fourier-flat Fano design. The n=7 finite feature must not be extrapolated without a uniform theorem.
- [(2,3,7) reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8): another discrete boundary determined by an exact angle deficit, not numerical similarity; here the discrete threshold is at 9, and the next prime 11 changes the carrier.
- [Spectral-to-Ω profile at finite p](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the finite spectral chart has an information-loss boundary when moving to larger p. Here the minimum itself loses the identity of the extremizer unless the direction or affine center is retained.
- Peer [two-floor factor decoder](https://github.com/eliottcassidy2000/each-problem/blob/26c15e56c7d43d86e8a8a5e5dbc372ad4c60a27d/arithmetic-structures/riemann-convo17-two-floor-factor-decoder.md) reconstructs named prime factors from an arithmetic read under a support promise. Our four-site minimum likewise has a structural support promise, a center-slope decoder, and an explicit sign ambiguity.
No general LRC result, four exponentials result, or physical cusp identification follows.
