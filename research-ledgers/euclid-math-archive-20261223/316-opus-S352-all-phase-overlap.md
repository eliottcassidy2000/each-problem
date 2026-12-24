# Rotation 316 — exact all-phase pair nesting law

Source [Opus S352 THM-1012](https://github.com/eliottcassidy2000/math/commit/80742576a7cd143c9e7c5ed8ec0fc017861e4089): nesting floor ρ²−ρ a/b with ρ=2λ. Its written proof's crude whole-period step obtains the weaker ρ²−2ρ a/b, and the sharper per-arc assertion needs boundary bookkeeping. Here an exact formula for arbitrary relative phase supplies the claimed floor and stronger ones without relying on that step.

Let D_a={t:||at||<ρ/2}, 0<ρ<1. Let b>=a positive integers, g=gcd(a,b), A=a/g,B=b/g, ℓ=lcm(a,b). For a shift s of the second comb, define
    u={ρ A}, v={ρ B},
    y=ℓ s + (floor(ρ A)+floor(ρ B))/2 mod1,
and J_(u,v)(y) = intersection length of two centered circle intervals of widths u,v, at relative center y. Then
    μ(D_a ∩ (s+D_b)) = ρ² + [J_(u,v)(y) − uv]/(AB).

Proof: centered comb indicator has Fourier coefficients sin(πρ k)/(π k), nonzero modes at multiples of speed. Pair modes match at nℓ, giving
    ρ² + 2/(π² AB) Σ_(n>=1) sin(πρ A n) sin(πρ B n) cos(2π nℓ s)/n².
Write each product sine as residual sine times (−1)^(n floor(ρ A)) or the B analog; their combined sign shifts the argument by half the sum of floors. The remaining series is exactly the intersection length of two residual circle arcs minus uv, with absolutely summable coefficients. This proves the formula at all real phases, including endpoints by continuity.

## Sharp phase floor and ceiling

As y ranges over the circle,
    lo=max(0,u+v−1), hi=min(u,v)
are the exact min and max residual intersection lengths. Therefore
    μ_min = ρ² − min(uv,(1−u)(1−v))/(AB),
    μ_max = ρ² + [min(u,v)−uv]/(AB).
Each is attained, not only a lower bound on the worst phase. At ρ=1/7 the defect min(uv,(1−u)(1−v))<=12/49, sharp when residual numerators are 3,4 or 4,3. If 7 divides either reduced speed, dependence on phase vanishes exactly and the overlap is 1/49.

For general ρ, the phase floor implies μ_min>=ρ²−1/(4AB). Independently, the exact single-interval minimum formula for one D_a tooth is [ρ floor(ρ b/a)+max(0,{ρ b/a}+ρ−1)]/b (fit complete b periods and place the fractional remainder to minimize its overlap). Its defect from ρ²/a is at most ρ(1−ρ)/b; sum the a disjoint teeth to get
    μ_min >= ρ² − ρ(1−ρ) a/b.
This proves the source target ρ²−ρ a/b with a smaller ratio coefficient, rigorously. Both inequalities can be used by taking the larger right-hand side; the exact residual floor can be better than both.

## Entire phase distribution

For uniform s, y is uniform. If u or v is zero then J=0 deterministically. Otherwise the J law has atoms of masses |1−u−v| at lo and |u−v| at hi and density exactly 2 on (lo,hi). Proof for u+v<=1: after orienting u<=v, the smaller arc stays entirely inside the other on a central plateau of length v−u, misses it for total phase length 1−v−u, and the two ramps have slopes ±1. For u+v>1 apply the same geometry to the complementary arcs and add u+v−1. Thus we retain exact quantiles as well as the extremal floor; the overlap's continuous density is 2AB on the interval between μ_min and μ_max. The mean is ρ², as expected; this quantile law is for one relative pair phase, not independent pair phases in a seven-block.

## Exact controls

3510 exact rational cases, a,b=1..12 with a<=b, phases k/q, 1<=q<=9, 0<=k<q, ρ=1/7. Circle arrangement events were sorted, exact midpoint indicators integrated, and compared with the reduced-arc formula using exact integer fractions. Equivalent Python:
~~~python
from fractions import Fraction as Q
from math import gcd,lcm
def intersections(arcs):
    P={Q(0),Q(1)}
    for w,r,c in arcs:
        for j in range(w):
            for sg in (-1,1):P.add((c+Q(j,w)+sg*r/(2*w))%1)
    def yes(w,r,c,x):
        z=(w*(x-c))%1
        return min(z,1-z)<r/2
    P=sorted(P)
    return sum(y-x for x,y in zip(P,P[1:]) if all(yes(w,r,c,(x+y)/2) for w,r,c in arcs))
rho=Q(1,7);n=0
for a in range(1,13):
    for b in range(a,13):
        g=gcd(a,b);A,B=a//g,b//g
        u,v=(rho*A)%1,(rho*B)%1
        for q in range(1,10):
            for k in range(q):
                s=Q(k,q); y=lcm(a,b)*s+Q((rho*A)//1+(rho*B)//1,2)
                z=intersections(((1,u,0),(1,v,y)))
                assert intersections(((a,rho,0),(b,rho,s)))==rho*rho+(z-u*v)/(A*B)
                n+=1
assert n==3510
~~~

Archive lenses:
- [Fixed gap signed window overlap](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd) reads the unshifted correction; residue arc phase is the new coordinate.
- [Common phase fold and boundary ledger](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) motivates separating named supports.
- [Phase dependence of independently varying cancellation](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) motivates not replacing relative phase by the mean.
- [Klein's variance-peel counterexample](https://github.com/eliottcassidy2000/each-problem/commit/b56e8f02bdd09541182d354cbacb9acc741bb1cc) distinguishes an actual all-phase positivity claim from failure of a second-moment certificate.

This is an exact two-comb nesting/phase result, not the actual predecessor-window statement or full LRC. No assertion of a completed Lean proof.
