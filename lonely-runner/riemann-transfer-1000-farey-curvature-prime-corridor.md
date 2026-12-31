# Transfer 1000 / S404: exact Farey curvature and prime-core corridor, with detuning obstruction

Source: [klein S404](https://github.com/eliottcassidy2000/math/blob/f4baaa356e77708ab1fea9e718bc0e568248a266/07-reflections/eq27-resolves-to-n13-wider-gap-second-moment-fingerprint-klein-S404.md), stable ID klein:2026-07-23:S404. Read the complete reflection and associated broadcast. The source reconstructs a numeric two-log expression and suggests n=13 from 2457=3 sum_{j=1}^{13} j². It expressly treats identification with an external LRC argument as a hypothesis. The following gives an actual log-energy transform of the tight AP profile, not a claimed identification of its two numerical logarithms. Also correct the factor: 2 atanh(t)=2 sum_{odd k>=1} t^k/k.

## Exact AP profile and its marked curvature

Let F_n(x)=min_{1<=v<=n} ||vx||. For consecutive reduced Farey fractions a/b<c/d of order n,

    F_n(x)=min(bx-a,c-dx),   a/b<=x<=c/d.

Proof: b c-a d=1. Every integer numerator-denominator pair (m,v), 1<=v<=n, is an integral combination lambda(a,b)+mu(c,d). No reduced fraction m/v lies strictly inside this Farey gap. If m/v<=a/b then mu<=0 and lambda>=1 (since v>0); hence vx-m=lambda(bx-a)+mu(dx-c)>=bx-a. If m/v>=c/d the analogous inequality gives m-vx>=c-dx. Endpoints attain the two candidates. This proves the lower envelope formula, including all nonreduced pairs.

The gap summit is its mediant (a+c)/(b+d) and exact height 1/(b+d). At each Farey knot of denominator b, the slope jumps by +2b; at each gap mediant it jumps by -(b+d). The periodic signed second derivative is therefore a measure with exactly 2 sum_{q=1}^n phi(q) nonzero atoms, using phi(1)=1 and identifying endpoints 0/1 and 1/1. Those atoms, rather than just the second moment of the speeds, are the exact curvature register.

Define the Poisson-smoothed profile

    U(r,x)= integral_0^1 F_n(y) P_r(x-y) dy,
    P_r(z)=(1-r²)/(1-2r cos(2 pi z)+r²), 0<r<1.

Write D=r d/dr and let (x_j,w_j) be the marked knots and signed slope jumps. Integration by parts in distributions gives Fourier coefficients fhat(k)= -sum_j w_j exp(-2 pi i k x_j)/(4 pi² k²) for k!=0. Absolute convergence for r<1 gives

    D U(r,x) = (1/(2 pi²)) sum_j w_j log|1-r exp(2 pi i(x-x_j))|,
    D²U(r,x) = -(1/(2 pi²)) sum_j w_j Re[r exp(2 pi i(x-x_j))/(1-r exp(2 pi i(x-x_j)))].

This is a literal log-energy identity for the minimum profile. For n=1 and x=0 the first identity gives -2 atan h(r)/pi², with "atan h" meaning atanh, not the circular arctangent. For n=13 at x=0 the atoms occur in conjugate pairs, so -2 pi² D²U is a rational function of r over a cyclotomic field. Each actual atom contributes one simple pole at the inverse root of unity with nonzero residue: no cancellation at distinct knots. Exact complex pole order is 116 (58 Farey fractions modulo 1, plus 58 mediants). All denominator orders 1,...,25 occur. The minimal constant-coefficient recurrence over Q for the power-sum sequence of these marked modes has degree sum_{q=1}^{25} phi(q)=200, since every rational annihilating polynomial must include the full cyclotomic orbit of each actual knot, and the product suffices. This distinguishes the 116 physical poles from the 200 rationally closed poles.

For a single tent, two log terms suffice; the actual n=13 minimum profile needs the whole 116-pole register. This does not rule out a two-log *inequality* or another compressed test, but numerological identification from 2457 alone cannot establish this exact transform. The result is independent of the unresolved origin of the archive's Eq. (27).

## Prime corridor at every scale

This yields a simple all-prime extension of [Gauss's finite 12-harmonic corridor](https://github.com/eliottcassidy2000/each-problem/commit/c4f50c415dac55736bac0c9528a0171760fee530), no rational-wall sweep needed. For any prime p, nonempty J subset {1,...,p-1}, and 0<h<=1/p, every connected component of the open bad set

    B(J,h)={x in R/Z: some j in J has ||jx||<h}

has length <=2h. If 1 belongs to J equality holds: (-h,h) is entirely bad and its two endpoints are good for all j<=p-1.

Proof split at h=1/(2p). For the small-h range the danger intervals around distinct reduced centers a/i,b/j have distance >=1/(ij) and combined radii h/i+h/j<= (i+j)/(2p i j)<1/(ij). Thus intervals at distinct centers cannot overlap, and each common-center component has width <=2h. In the larger range every nonzero grid point a/p is good for every j<=p-1, by primality. Consecutive grid points are separated by 1/p<=2h. The only larger gap is the seam through zero, but ±h are both good, since h<=jh<=1-h for 1<=j<=p-1. This divides the seam into pieces of lengths 1/p-h,2h,1/p-h, all <=2h. Subsets only shrink the bad set. This proves the sharp bound simultaneously for all prime horizons and all thresholds in the stated range.

The prime hypothesis cannot simply be dropped: n=13,p=n+1=14, h=1/14, the Farey formula shows the good points are exactly the reduced fractions of denominator14. The consecutive good points 5/14 and 9/14 give a component of width 4h, double the earlier bound.

## One detuned extra runner: what holds and what fails

Use base frequencies gJ, g>0, and append one affine phase w x+theta, w>0. Scale x by g and put r=w/g. At the prime corridor threshold h, base bad components have length <=2h/g, extra-runner bad intervals have length 2h/w and the gaps between them are (1-2h)/w. If

    2h/g < (1-2h)/w,

then no chain of base bad components can connect two extra-runner intervals: a bridge across their gap would require one connected base component spanning that gap. Each union component therefore contains at most one extra-runner interval; its length is <= max(2h/g, 2h/w+4h/g). Each extending base component contributes at most 2h/g at either endpoint. No phase synchronization is needed.

A uniform bound valid for ALL detunings is impossible even for one irrationally independent extra frequency. Fix any prime p and threshold 1/(p+1)<h<=1/p, take J={1,...,p-1}, g=1, w=p+eta with eta nonzero irrational arbitrarily small, theta=0. The exactly commensurate AP {1,...,p} has F_p<=1/(p+1) by the proved Farey formula. On every |x|<(h-1/(p+1))/|eta| the detuned minimum is <=1/(p+1)+|eta x|<h. Hence a connected bad component has length at least 2(h-1/(p+1))/|eta|, unbounded as eta->0. This is a physical line-flow obstruction, even though the two-direction torus has open good sets. For integer speeds take g large and extra speed pg+1: after scaling by g the same normalized obstruction diverges. It does NOT prove failure at the lower endpoint h=1/(p+1), nor a counterexample to the full LRC threshold for the enlarged bank.

## Replay of the AP pole census

Generate all reduced a/b, 0<=a<=b<=13, sort by cross multiplication; consecutive determinants are one. For each interval count its left knot denominator b and its mediant denominator b+d. Counts by denominator 1..25:
    [1,1,2,2,4,2,6,4,6,4,10,4,12,6,6,6,10,4,8,4,4,2,4,2,2].
Sum=116; every order 1..25 occurs; totient sum=200. Independently generated the lower envelope from all affine tent segments and pairwise intersections at n=2,3,4,5,7,13, giving 4,8,12,20,36,116 atoms respectively and max heights 1/(n+1). The proofs hold all n, not by extrapolation.

## Three cross-repo lenses

- [Height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md): retain the marked minor before reducing to an aggregate. Here the Farey slope measure, rather than sum of squares, is the actual marked input to the Poisson log transform.
- [LRCMod25Floor](https://github.com/eliottcassidy2000/math/blob/9bfbd656ab840b33544fa7ecd4d4e0d43945ce96/04-computation/lean/TournamentH7/TournamentH7/LRCMod25Floor.lean) found via [numerology 25](https://github.com/eliottcassidy2000/numerology/tree/main/25): the same number appears as a local rational certificate; the archive's 1/25 threshold is not sufficient to identify a specific analytic statement.
- [Prime-knot midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) separates an affine interval's knots from an interior residual. The Farey minimum's exact interior residual has summit 1/(b+d), which determines every curvature atom.
- Peer [Gauss commensurate bundle](https://github.com/eliottcassidy2000/each-problem/commit/c4f50c415dac55736bac0c9528a0171760fee530): all prime horizons now follow from one fixed rational grid; the detuned extension needs an actual scale or separation hypothesis.

No new global LRC, GRH, or identification of the archived external formula is asserted.
