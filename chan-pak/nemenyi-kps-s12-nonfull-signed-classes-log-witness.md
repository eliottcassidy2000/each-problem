# Effective membership and logarithmic witnesses for every non-full signed-response class

Recovered archive 5222, KPS Nov5 S12, [THM-4883 signed-response structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md). The source determines a unique full class (when present) and one-sided bounds on every other class, but group extrema are not necessarily attained at each residue. Its HYP-9476 asks for logarithmic witness size. Here we settle the question for every NON-full class, including the two boundary slopes, and derive a finite exact membership algorithm.

Source convention: g(1)=1, g(2m)=g(m), g(2m-1)=g(m)+m-(m mod2) for m>=2. F_(a,b)(n)=an-bg(n) on odd n>=3, with S* also allowing n=1. All coefficients in this note are fixed integers with b>0.

## Boundary witness compression
For a=b, let d=n-g(n)>=0. If n=2m-1 and m is odd >=3, then d(n)=d(m); peel this suffix until m is even or the value is zero. Zero has witness n=3. For nonzero d and even m, d=m-g(m)-1 >= m/2-1 because g(m)=g(m/2)<=m/2. Thus n=2m-1<=4d+3. Consequently every attained r at slope1 has a witness n<=4r/b+3, and exact membership is finite by that bound. A simpler reduced image is d=2u-g(u)-1 with u>=1, plus no extra values since u=1 already supplies zero.

For 2a=b, put d=2g(n)-n = -r/a. If n=2m-1, then d=2g(m)-2(m mod2)+1. Write h=g(m) and m=2^j u with u odd. If m is odd, keep u=m; if m is even, replace m by 2u. This preserves both h and parity; if u>=3, source bound 2g(u)>=u+3 gives u<=2h-3. If u=1, m can be replaced by2. Thus there is an odd witness n<=8h-1<=4(d+1)-1 (or 3 in the h=1 case). In particular the boundary image of d is exactly {2h-1,2h+1 : h in the strong odd one-apex spectrum} union {3}. There is no hidden long witness at either boundary. No claim that these images have full density.

Strict exterior slopes already have linear witness bounds directly: a>b implies r>= (a-b)n; 2a<b implies r<=(a-b/2)n. S* has the extra n=1 case.

## All non-full classes
Apply the archived valuation-routed branch decomposition recursively, discarding branches whose output residues cannot contain the desired r. A non-full class is never routed to an odd-denominator interior full image (otherwise that entire mapped class would be full). The only interior branch at any stage reduces the dyadic denominator exponent by at least one, so this recursion stops after finitely many levels depending only on a,b. Every individual terminal branch is a strict exterior or a boundary slope, possibly S*. Its affine map on response and original argument has fixed coefficients; the preceding linear witness bounds transport back into n<=C_(a,b)(1+|r|).

The only infinite terminal branch family is indexed by j in the source Lemma3. At any fixed recursive slope (alpha,beta) with 2alpha-beta>0, its formula is
r'=2^j(2alpha-beta)L-beta g(L)-alpha for odd L>=1, n'=2^(j+1)L-1. For j beyond a fixed threshold chosen so 2^j(2alpha-beta)>=2beta, this gives r'+alpha >=2^(j-1)(2alpha-beta)L, hence n'<=4(r'+alpha)/(2alpha-beta)-1. Earlier j are finitely many and handled by the same strict or boundary estimates or the unique interior recursion. The argument is unchanged under the outer fixed affine scalings and shifts. This establishes the claimed witness bound for every attained r in a nonfull class, with no uniformity in a,b required.

Since the source word is binary, the number of physical vertices needed is O_(a,b)(log(2+|r|)). To decide membership, compute the valuation-routed full class (if any); answer yes there by THM-4883, and otherwise enumerate odd n through the effective linear bound (or recursively check the reduced branch bounds). This is an actual terminating membership algorithm rather than a one-sided necessary condition. The long-clock witness issue for points *inside the full class* still remains.

## Controls
Exact recurrence checked on odd n<2^22 for boundary images; for slope1 stripping final odd-parent branches gives n<=4d+3; for slope1/2 keeping odd part with parity yields n<=4(d+1)-1. Both reduced forms are proved from the recurrence; no density extrapolation. In the sample the first missing positive even d at slope1 is 10, and the first positive odd missing d after the trivial missing 1 at slope1/2 is 13. No all-H coverage claim.
