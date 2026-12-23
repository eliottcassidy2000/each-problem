# S314: primitive beat kernel; a replacement bound with uniform finite error

Archive record 3796 (pass 85), [Opus S314 THM-864 checkpoint](https://github.com/eliottcassidy2000/math/commit/11065889fa9e09829f2107bee4afca2bf3a15362). The original result decomposes overlap windows into near-rational suborbits. Its statement allows nonprimitive relations, and its tooth-profile flattening argument is not valid in general. Here is a direct conditional integral that avoids both problems.

## Theorem
For coprime positive A<B, any integer radius R≥3, primitive positive p,q (gcd(p,q)=1), qB−pA=σy, σ=±1, y≥1, and E a union of κ disjoint intervals in [0,1], let f=1[||t||<1/R], ρ=∫f(At)f(Bt)dt. Then
```
|∫_E f(At) f(Bt) dt − |E|ρ|
≤ 2κ ζ(3)/(π³ p q y) + (8y+2κq)/A + 1/(4AB).
```
More precise: define H(u)=∫₀¹ f(qs) f(ps+u/q) ds. Then
```
|∫_E f(At) f(Bt)dt − ∫_E H(σyt)dt| ≤ (8y+2κq)/A.
H(u)=4/R²+2Σ_{n≥1} c_{pn}c_{qn}cos(2πnu),
c_j=sin(2πj/R)/(πj).
```
Thus H, not a uniformly flattened tooth, is the true limiting marked profile for fixed p,q,y and growing A. The constant 2ζ(3)/π³≈0.077536 is absolute. The finite error is larger than some archived conjectural dust terms but needs no size hypothesis.

## Proof
Partition the line into cells [t₀,t₀+q/A], t₀=j q/A. On a complete cell write t=t₀+qs/A, 0≤s≤1. Then At=j q+qs, Bt=j p+ps+σyt₀/q+σys/A. Omitting the final term changes the B indicator only if ps+σyt₀/q crosses an endpoint of f within distance y/A. As p is a positive integer, the fraction of such s is at most 4y/A (or 1 if larger). In the frozen integral the remaining value is exactly H(σyt₀). Similarly changing H(σyt₀) to H(σyt) costs at most 4y/A: in its defining s integral translate the second phase by at most y/A. Complete cells have total length ≤1; the at most 2κ partial cells have total length ≤2κq/A, and their two integrands are bounded in [0,1]. This proves the first comparison.

Fourier integration in s retains only kq+lp=0, namely k=pn,l=−qn. The resulting absolutely convergent series gives H above (first use L² convergence in s). Its mean is 4/R²; its oscillatory primitive in t has sup norm ≤ζ(3)/(π³ p q y) by absolute convergence, giving the interval summation bound. Finally the exact Bernoulli formula from S313 implies |ρ−4/R²|≤1/(4AB). QED.

## Refutation of unqualified archived claim
Take R=13, A=100000, B=100001, E=[0,1/26], p=q=y=10. These satisfy the archived standing hypothesis A≥26qy and gcd(A,B)=1, but the relation is nonprimitive. Exact endpoint merging on the integer grid yields ρ=3076953848/130001300000 and ∫_E f(At)f(Bt)=17501450018/3380033800000. Error is 0.00426755974156..., exceeding the archived clean bound 13ρ/(10·19)+(8+100+8)/(13B)=0.00170866307628.... The archived first, weaker main-net formula is not refuted by this example (|J|≈0.3076 gives roughly 0.0155 before dust). The clean claim fails specifically because common factors cannot create new net teeth; they must first be removed. Primitive minimal-relation versions are not refuted by this example. Moreover E3a's flattening of an entire tooth cannot in general cost O(y/B): a fixed nonconstant profile persists in the limit. The new theorem replaces rather than relies on that step.

At p=q=y=1 the profile is H(u)=(2/R−||u||)_+ (R≥4); e.g. E=[0,1/26] at R=13. In the limit the error is strictly positive, underlining why artificial scaling of the same relation cannot improve the bound. For primitive general p,q, exact vanishing of every Fourier term occurs whenever R divides p or q; this gives a particularly clean finite correction on those marked rails.

## Replay
9,961 integer-endpoint intersection controls, q=1..5, p=q..10, y=1..15, A=500..509, positive sign, coprime A,B and p,q; intervals [1/d,2/d], d=3..9. Max ratio observed error to new bound 0.203662. The counterexample above used integer scaled endpoints, not sampling.

## Connections
S313 first/second overlap floors, S112 Ramanujan grid and S10 two-clock gcd-merger distinguish a physical beat from its rescaled address. Shannon's S161 primitive projector losses likewise show why multiplicities cannot be counted as independent phases. The result is usable for uniform nonresonance estimates when y/A→0 and pqy large; it does not certify the historical radius-seven finite sweeps or the full lonely runner conjecture.
