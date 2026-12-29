# S60: one interval certifies a linear number of arbitrary outliers

Source: [S60 multifamily conjecture](https://github.com/eliottcassidy2000/math/commit/93986a085ee29f08ee76c5ab4afb7c38bf2c4d77). This advances [S59's two-outlier component theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbfb0725a222e4e4151773d3eeb577cf0a2e6367) to a linear number of arbitrary high speeds without assuming a covering system or finite speed cap.

## The single-interval measure lemma

For h in (0,1/2), length L>0 and speed v>0, put x=vL, j=floor(x), f=x-j. The largest possible intersection measure of an interval of length L and the open v-danger set {t: ||vt||<h} is

    (2hj+min(2h,f))/v.

Proof: j full periods have fixed mass 2hj/v; the remainder is a circular interval of size f and can overlap the one bad circular interval in at most min(2h,f). Align the remainder to attain the maximum.

If x<1, the measure is at most 2h/v. If x>=1, the fraction of the interval covered is at most 4h/(1+2h). Indeed on j<=x<=j+2h the fraction is (2hj+x-j)/x, increasing in x, and on j+2h<=x<j+1 it is 2h(j+1)/x, decreasing. The peak 2h(j+1)/(j+2h) decreases in j>=1. Thus for any speed v>=V,

    bad measure <= max(2h/V, 4hL/(1+2h)).

The envelope keeps the full-period and short-tail routes separate, as Weil's [parity-separated main terms](https://github.com/eliottcassidy2000/each-problem/commit/f18dceb3571339b3bb71a2c41dfacce2d1da59a9) keep their two distinct shifts.

## Arbitrary contiguous core

Let integers 2<=k<=m, and r>=1 distinct outliers all greater than m. Then

    M({k,k+1,...,m} union outliers) >= H(k,m,r)

where

    H(k,m,r) = min(1/(4r-2), 1/[1+m/k+2rm/(m+1)]).

Proof: For 0<h<H the closed interval I=[h/k,(1-h)/m] is safe for the core. Its length L=(1-h)/m-h/k is strictly larger than 2rh/(m+1), while 4rh/(1+2h)<1. Apply the measure lemma to each outlier, V=m+1. Their union has measure at most r max(2h/(m+1),4hL/(1+2h))<L. Thus a safe point exists, with positive measure even before taking the limit h→H. Continuity of M, or just taking the supremum, gives the claimed non-strict inequality at H.

The bound is constructive and its sufficient conditions are independent of all outlier heights, residues, pairwise gcds and cardinality of a CRT modulus bank.

## Quarter-outlier theorem

For n>=9, 1<=r<=floor(n/4), m=n-r, k=2, the above bound is at least 1/(n-1), strictly larger than n/(n²-n+1). The number of runners is m-1+r=n-1, so this excludes all such sets from the low-height regime.

First 4r-2<=n-2<n-1. Second 1+m/2+2rm/(m+1)<=n-1 is equivalent to

    (n-3r-4)m+n+r-4 >= 0.

For n>=16 the first factor is nonnegative. For n=9..15 it is nonnegative except (9,2) and (12,3), where the expression is respectively 0 and 2. This proves the assertion without any asymptotic assumption.

At n=14, r=3, m=11, H=1/12, strictly above 14/183. This is a genuine enlargement over the two-high-outlier theorem in S59. At n=40, r=10, the bound is 1/38 (the first term; the second denominator is 16+600/31<38). In fact for r=floor(n/4) as n→∞, H~1/n, with a strictly positive guaranteed finite-n margin over the construction threshold. No claim for arbitrary sparse cores or arbitrary missing speed.

## Why the archived multi-family counting cannot by itself prove the bound

For every finite bank of rational phases, arbitrary high w can be taken as a multiple of all their denominators. This kills the entire bank at every h>0, even with a retained primitive core containing 2 and 3. The S60 fixed-residue window calculation is only one branch: writing w=nq+s, at a/(na+1) the exact preimage of a bad interval is

    |(s-jn)a - (q+j)| < h(na+1)

for some integer j. The number of possible j is not bounded independently of w. At fixed modulus a speed indeed covers only a bounded number of unit rotations, but that count cannot be added across unrelated moduli as if choices were independent. The continuous interval supplies the missing scale constraint instead.

## Exact replay

35,790 rational safe-point checks over k=2..6, m=max(k,5)..50, r=2..min(12,m), and 15 deterministic pseudo-random distinct outlier sets per case. Tested the endpoints of I and the boundary points (j±h)/v of every outlier danger interval inside I. For h=p/q and t=a/b use q min(va mod b,b-va mod b)>=pb. The theorem itself has no speed cap; the checks only validate the exact witness implementation.

## Additional archive lenses

* [S51 primitive prime unit chart](https://github.com/eliottcassidy2000/math/commit/d6834d6eb68899db908a420772826866aca54424): finite rotation coverage is a valid single-modulus fact, but this theorem is in real phase.
* [S55 unbounded construction ties](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18): missing other speeds can behave differently, so the contiguous core assumption matters.
* [S60 multi-family witness](https://github.com/eliottcassidy2000/math/commit/93986a085ee29f08ee76c5ab4afb7c38bf2c4d77): replace arbitrary finite family accumulation with explicit local measure.

The full lowness lemma and unrestricted Lonely Runner remain open.
