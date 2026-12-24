# Normalized fixed-core contexts: a divisor asymptotic and moving-word decoration law
2026-12-24 · Shannon pass 171, S231.

## Source and scope
[S231](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S231.md), [bare-coverage proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/bare_coverage/PROOF.md) gives a complete finite census and exact absorption of all moving-core placements into a fixed eight-site core C. New here is the asymptotic count of normalized physical context representations, their logarithmic shape and modular distributions, and the exact limiting multiplicity of moving-loop decompositions. This is representation counting, not the asymptotic number of distinct Hamilton values or all-target occupancy.

## 1. Product coordinate and elementary error
In the archive's notation C has (h,q,A,G,T,S,E)=(45,1440,878,577,332,25,14). Prefix P=0 or an integer written with no leading zero. Suffix R has length b and ends in 0, or is empty. Define U=2^b-rev_b(R), with empty suffix giving U=1. This is a bijection from normalized suffix words to positive integers: for b>=1, U ranges over (2^(b-1),2^b], all integers exactly once; b=ceil(log2 U). Thus P>=0, U>=1 are the exact physical normalized context coordinates, with one graph template per pair (not necessarily different isomorphism classes).

Write f(w) for the inherited selected-pair statistic. It satisfies f(P*2+bit)=f(P)+bit*(P+(P mod2)), hence 0<=f(P)<=P by induction (the same for the numerical suffix, since leading zeros have no effect). The archive count becomes
```
F(P,U)=1440PU+878U+45(R+1-f(R))
       -577P-45f(P)-332-25(P mod2)-14 c,
```
where c is the first suffix bit or 1 when empty; R given by the bijection. Since R<2^b<=2U, this yields |F-qPU|<=C(P+U+1) with an absolute fixed C, and F>=818PU+878U-326>=818PU+552. In particular P=0 contributes only O(X) at height cap X. The same argument works for any fixed physical core with q-G-h>0, A>0, but constants must track its own parameters.

## 2. Exact leading representation asymptotic
Let R_C(X) count normalized pairs (P,U) with F(P,U)<=X. Then
```
R_C(X) = (X/1440) log X + O(X).
```
All logarithms natural. Proof: choose an integer c0 sufficiently large that q c0>=C and q c0²>=C. For P,U>=2c0,
q(P-c0)(U-c0)-C-q c0² <= F(P,U) <= q(P+c0)(U+c0).
The lower test and upper test enclose the physical set between shifted hyperbola regions. Each shifted region has the same leading count (X/q)log X + O(X), by the elementary harmonic sum of floors for the divisor summatory function. The constant number of removed rows/columns has O(X) points, by the lower bound and P=0 estimate. More strongly the symmetric difference between the physical region and {P,U>=1: qPU<=X} has O(X) points, since both regions lie between the same two shifted regions up to O(X) boundary points.

This settles an actual asymptotic multiplicity fact: since there are at most X/2+1 distinct positive odd values, the mean representations per *occupied* target is at least (log X)/720-O(1), tending to infinity. In particular the proportion of distinct outputs among context representations tends to zero, despite the almost injective finite census at 10^8. It does not imply zero density of occupied targets.

## 3. Named logarithmic shape and modular distribution
For fixed 0<=a<b<=1 and 0<t<=1, number of positive contexts with X^a<=P<=X^b and F<=tX is
(tX/q)(b-a)log X + O_{a,b,t}(X).
This follows by summing floor(tX/(qP)), with O(X) domain difference. Consequently for a uniformly chosen normalized context under cap X, (log P/log X,F/X) tends jointly to two independent U[0,1] variables, ignoring the O(X) exceptional P=0. More generally imposing arbitrarily fixed residues P mod M, U mod N multiplies the leading count by 1/(MN); sum along an arithmetic progression, with O_{M,N}(X) error from floors and region replacement.

For this C, h=45 divides q, and G=577 is a unit mod45. The count mod45 depends on P via -577P-25(P mod2), an affine permutation on each parity over a full mod90 row. Fix U: every residue mod45 has exactly two P classes mod90, independently of R and c. Thus the physical representation count in each of the 45 odd residue classes mod90 is
```
(X/(1440*45)) log X + O(X).
```
Use the symmetric difference bound and floor count in each hyperbola row; sum O(1) errors over O(X) U. This is uniformity of input representation mass and not a statement about distinct occupied residues.

## 4. Exact decoration law of absorbed moving intervals
Let Xword=101000111000 (value2616) and Yword=111011100110 (value3814). For the normalized context around C, let J count the maximum number of complete Xword repetitions at the end of the prefix and K the maximum number of Yword repetitions at the beginning of the suffix. The absorption identity in the archived proof means every marked larger bare interval decomposition of that exact context corresponds to choosing j<=J and r<=K, with k=j+r. Conversely every such choice yields a legal normalized prior prefix/suffix: X starts1 and Y ends0. Thus there are exactly (J+1)(K+1) marked decompositions over the full all-k language of the source. This is a count of labels, not extra graphs. The largest designated interval index available from that context is J+K.

For fixed j,r, J>=j is a literal P congruence mod M=4096^j; K>=r is a literal U congruence mod N=4096^r, from reversing Yword^r at the suffix start. For j>0 the residue is >=M/2 because X starts1; for r>0 the U residue is >N/2 because reverse(Yword^r) starts0 and is not zero. These residues ensure the required bit length (the suffix uses b=ceil(log2 U) and U>N/2), so no extra length correction is hidden. For j,r zero there is no restriction. Excluding P=0 when j>0, the residue count law gives
```
Pr(J>=j, K>=r | F<=X) -> 4096^(-j-r).
```
Thus J,K converge jointly to independent geometric variables counting repetitions before failure, parameter success-tail p=1/4096. J+K has limiting law Pr(J+K=s)=(s+1)(1-p)^2 p^s.

The expectation of the actual decomposition multiplicity also converges:
```
sum_{contexts F<=X}(J+1)(K+1) / R_C(X) -> (1-p)^(-2)=(4096/4095)^2.
```
Proof of summable domination: on each named residue tail, P=(uM+a) >=M(u+1)/2 and U=(vN+b) >=N(v+1)/2 for nonnegative u,v; at modulus1 use positive coordinates. The product lower bound for F implies (u+1)(v+1)<=4X/(818MN). The divisor summatory estimate bounds their number by O(X log X/(MN)), uniformly in j,r, with zero if the upper product cap falls below1. P=0 permits only j=0 and contributes O(X/N) for each r by F>=878U-326. Sum across all j,r using geometric convergence. Divide by R_C(X) and use dominated convergence. This explains why the unbounded moving-core windows produce only a very small extra decoration frequency asymptotically while keeping the exact same fixed-core occupancy. No contradiction to THM-4960, whose intervals are real but their exponential baselines remain separated.

## 5. Finite replay
Directly enumerated 1,573,129 bounded context pairs, using F>=818PU+552 and P=0 bound. Cap and (total contexts,P=0) values:
10^4 (28,11); 10^5 (436,112); 10^6 (5970,1111);
10^7 (75690,11105); 10^8 (916809,111071).
At 10^8 the 45 residue-class counts range only from 20354 to 20389. The decoration ledger at caps 10^6,10^7,10^8 respectively:
```
R_C, sum J, sum K, sum JK, total marked decompositions
5970,      0,  0,0, 5970
75690,     5,  5,0, 75700
916809,   80, 80,0, 916969
```
The last count agrees with the archived 160 k=1 placements plus the 916809 k=0 witnesses. This is a finite control, not an extrapolation used to prove the limit.

## Three archive lenses and peer
- [Oracle S530b apex/outside-arc dictionary](https://github.com/eliottcassidy2000/math/commit/2aba6874eba6d78e369c8147e1f952c4fdf4f615) keeps the one boundary mark when converting a cycle to a path; U is exactly the suffix boundary coordinate after bit reversal and normalization.
- [KPS S53 coarse-scale reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1832-from-kind-pasteur-2026-07-06-kps-2026-07-06-s53-formalized.md) prices a physical perturbation against a large coarse scale; F-qPU here is bounded by the two marginal scales, giving an O(X) error instead of modifying the leading divisor mass.
- [Opus S403 Pisano and numerology triage](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3) distinguishes literal periodicity from coincidental equal numbers; mod90 uniformity here follows an actual affine period in the P register, independent of a coincidence.
- Peer's [one-sided padding rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5805b67a019025fcee32da78485c94ed6b10db0c) keeps the actual suffix. The current suffix bijection U and exact absorption decorations demonstrate the same need in a different count grammar, without asserting extra dyadic guards.
