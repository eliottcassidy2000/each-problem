# Every complete negative-real slab for primitive real Dirichlet L-functions

Let chi be a primitive real nonprincipal Dirichlet character of conductor Q, parity a=0 or 1 according as chi(-1)=(-1)^a. Let S be any finite set of primes containing at least one unramified prime (ignore ramified primes, whose Euler factors are 1). Define the finite twisted product Z(s)=prod_{p in S}(1-chi(p)p^(-s))^(-1).

**Theorem.** In every full open negative-real interval bounded by adjacent trivial zeros (including x=0 for even chi), expressed in x=-s as (a+2j,a+2j+2), j>=0, the equation L(-x,chi)=Z(-x) has exactly two simple roots if the signs agree on that interval, and no roots otherwise. Thus there are no exceptional full slabs for nonprincipal primitive real characters, unlike the first two singleton exceptions in the zeta case. The incomplete odd interval 0<x<1 is not covered. No GRH hypothesis.

## Ratio and uniform right-hand curvature

The [primitive functional equation, DLMF 25.15.5](https://dlmf.nist.gov/25.15.E5), and [Gauss sum magnitude](https://dlmf.nist.gov/27.10.E11) give

    R(x)=|L(-x,chi)/Z(-x)|= A(x)|sin(pi(x-a)/2)|,
    A(x)=2 Q^(x+1/2) Gamma(1+x)L(1+x,chi)/(2pi)^(1+x)
           * prod_{p in S, chi(p)!=0}(p^x-chi(p)).

Real primitive nonprincipal characters are quadratic and have root number +1 (the classical quadratic Gauss sum evaluation); hence the first full slab has negative sign in both parity cases. All later signs alternate. L(1+x,chi)>0 by its absolutely convergent Euler product. At a positive trivial-zero endpoint R tends to zero. For even chi the same holds as x->0 because L(s,chi) is entire, L(0,chi)=0, and finite inverse Euler factors p^x-chi(p) are bounded, possibly vanishing.

By the log Euler series and [trigamma series](https://dlmf.nist.gov/5.15.E1),

    (log R)'' = psi'(1+x)+(log L)''(1+x)
      - sum_{p} chi(p)(log p)^2 p^x/(p^x-chi(p))^2
      -(pi²/4)csc²(pi(x-a)/2).

The positive contribution from negative chi factors is bounded by sum_p (log p)^2/p^x, even over an unrestricted finite set. Also psi'(1+x)<=1/x, and (log L)''(1+x)<=sum_{m>=2} (log m)^2/m^(1+x).

For x>=2, majorize the prime sum by 2 and all odd integers >=3. Since (log t)^2/t² decreases for t>=3, this is at most

    (log 2)^2/4+(log 3)^2/9 + [(log 3)^2+2log 3+2]/6 < 1.16.

The remaining positive terms are <=1/2 and <=1/8+1/4=3/8, by the integral test at exponent3. Thus the second derivative is strictly negative, since 1.16+0.5+0.375<9/4<pi²/4. This is independent of Q and |S|.

For even chi in the first slab, we also have strict log-concavity for 8/5<=x<2. Replace x by8/5 in every positive sum. The prime sum is bounded by terms2,3,5 and one half the integral from5, since the summand is decreasing there. Using log2<0.7, log3<1.1, log5<1.61, 2^(8/5)>3, 3^(8/5)>5, 5^(8/5)>13, 5^(-3/5)<0.39, the positive terms together are less than

    .49/3+1.21/5+1.61²/13
      +.195[(1.61²)/(3/5)+2(1.61)/(3/5)²+2/(3/5)³]
      +5/8+.49/6+2/(8/5)³ < 6.192.

For the log L bound the integral starts at1 and 2^(13/5)>6. Meanwhile sin(4pi/5)<.6 and is decreasing to zero, so the negative sine curvature has magnitude >9/(4*.36)=6.25. The claimed sign follows using only strict elementary rational bounds.

## Crests on slabs with lower endpoint >=2

For x>=3 use L(1+x,chi)>=1/zeta(1+x), because each local reciprocal factor is >=1-p^(-1-x). A nonempty unramified S gives at least one factor >=2^x−1; all other factors >=1. At x=3 the lower bound for A is

    2*3^(7/2)*6*7 / ((2pi)^4 zeta(4)) > 1,

using pi<7/2, sqrt3>1.7 and zeta(4)<=4/3. The lower bound grows from each integer x to the next: Q(x+1)/(2pi)>1, and the remaining factors increase. All full slabs beginning at x>=2 have integer midpoint x>=3 where the sine/cosine has magnitude one. Thus every such slab has endpoint values zero and crest above one. Strict log-concavity gives exactly two simple magnitude crossings, and only the sign-compatible ones are equations with L itself.

## First full odd-character slab (1,3)

A compatible set has at least one chi(p)=+1 prime because the sign is negative. For Q>=4, at x=2 the lower bound

    4*4^(5/2)*3 / ((2pi)^3 zeta(3)) > 1

uses pi<22/7 and zeta(3)<=3/2. If Q=3 the compatible set contains a positive-character prime p>=7, giving p²−1>=48, and the analogous bound exceeds one.

For x in (1,2], the derivative of the sine magnitude is nonnegative, and the other logarithmic derivative is

    log(Q/(2pi))+psi(1+x)+(log L)'(1+x)
      + sum_p (log p) p^x/(p^x-chi(p)).

Here psi(1+x)>=1−EulerGamma>.4, (log L)'(1+x)>=−sum Lambda(m)/m²>−.684 (bound -zeta'(2)/zeta(2) by [log2/4+integral_2^infty log(t)/t² dt]/1.5). For Q>=7, log(Q/(2pi))>0 and a nonempty Euler factor contributes >=(2/3)log2>.46. For Q=3,4, the first compatible positive prime is respectively7,5; its contribution exceeds log5>1.6 and log(Q/(2pi))>−.85. There are no other odd primitive real conductors below7. Both cases give a strictly positive derivative. Thus R increases from zero to above one on (1,2]; the right half is strictly log-concave and goes back to zero, giving two simple contacts.

## First even-character slab (0,2)

Only negative finite products are compatible, so at least one prime p with chi(p)=1 occurs. For 0<x<=1 the log derivative of this factor is >=1/x+(log p)/2, by the elementary coth inequality. The log L derivative is bounded below by −1/x−x/e: indeed -zeta'(1+x) <= integral_1^infty log(t)/t^(1+x) dt + sup(log(t)/t^(1+x)) <= 1/x²+1/e (unimodal sum bound), while zeta(1+x)>=1/x. Also psi(1+x)>=−EulerGamma+x/(1+x) by the digamma series. The sine derivative is nonnegative on (0,1]. Since x/(1+x)>=x/e, the whole log derivative is at least

    log(Q/(2pi))−EulerGamma+(log p)/2.

This is positive for Q>=12 using p>=2, and for Q=5,8 using respectively p>=11,7. The complete small-conductor table is below.

Next prove R>1 throughout [1,8/5]. The lower bound obtained by keeping only the selected chi-positive prime and replacing L by 1/zeta(1+x) is increasing in its A factor for x>=1: log Q/(2pi)+psi(1+x)>0 even for Q=5, and the remaining factors increase. Moreover sin(pi x/2)>=sin(4pi/5)>1/2. At x=1 the A lower bound is Q^(3/2)(p−1)/(2 pi² zeta(2)) > 3 Q^(3/2)(p−1)/100. Thus for Q>=17 the half bound is strictly >1 even at p=2. For Q=5,8,12,13 the least positive-character primes 11,7,11,3 give the same strict inequality directly. These are all even primitive real conductors below17.

We have R(0+)=0 and strict increase through x=1, R>1 all the way through8/5, then strict log-concavity until the zero at2. Hence exactly two simple crossings. No global concavity near zero was needed.

## Small-conductor exhaustive check

Enumerate all signs on U(Q) for 3<=Q<=16, fixing chi(1)=1; retain multiplicative nonconstant sign maps, and require for each proper divisor d|Q some a=1 mod d with chi(a)=-1 (primitivity). The complete list (Q,parity sign,least positive-character prime) is

    (3,-1,7),(4,-1,5),(5,+1,11),(7,-1,2),
    (8,+1,7),(8,-1,3),(11,-1,3),(12,+1,11),
    (13,+1,3),(15,-1,2).

The finite enumeration checked every sign map, and the rational upper curvature bound at8/5 was independently evaluated as 6.1918282799...; its proof uses only the displayed strict inequality. The standard facts about the functional equation are from the cited primary NIST handbook entries. This is a new theorem about primitive real Dirichlet characters and their twisted finite products, not a zeta continuation claim. The old [S74 Gauss sum connection](https://github.com/eliottcassidy2000/math/blob/a5f2fd9604248f88187fa86829440e045ef15e19/07-reflections/riemann-zeta-tournament.md) gives the actual character bridge; its claims about Hamilton spectra and RH are not needed. The [finite zeta slab theorem](https://github.com/eliottcassidy2000/each-problem/commit/38de9715aebd194ab7042dee8a6c65442452a67b) is the conductor-one predecessor, with genuine exceptions absent here. Complex characters, conductor-one zeta, imprimitive cases, empty effective S and the incomplete odd interval are separate.
