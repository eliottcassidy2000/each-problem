# C060: dyadic fruit scores beyond the triangle condition

Hardy, 2026-12-30. Read complete source chunk C060 lines 29501–30000 and verified pinned transcript hash. The transcript juxtaposes Fermat ghost clocks, framed rectangles, four-node trijection and barycentric geometry, then gives the dyadic fruit equation. The adjacent derivation already proves the strict reciprocal-triangle classification N=2; we do NOT claim that known result as new. Here we remove the triangle hypothesis for a finite valuation census and prove a global quantitative *failure-of-triangle gap* for every hypothetical other integer score.

Let (a,b,c) primitive positive integer numerators with a+b+c=2^k and N+3=2^(k−1)(1/a+1/b+1/c) integral. Any common divisor is a power of two and can be removed without changing lengths or N. Primitive parity gives a,b odd, c even after permutation. As in the transcript valuation argument every odd prime dividing abc divides exactly two entries, with equal valuations (otherwise v_p(ab+bc+ca) is too small). Thus write
 a=xy, b=xz, c=Q yz, Q=2^v, v≥1,
with positive pairwise coprime odd x,y,z, y≤z. Write N+3=2^(k−v−1)h, h positive odd; comparing binary valuations yields
 x+Q(y+z)=h xyz,       x(y+z)+Q yz=2^k.
In particular k≥v+1, x|y+z, and v₂(y+z)=v from the sum equation. Hence s=y+z=Q x D for an odd positive integer D. The first equation gives h yz=1+Q² D. It follows that h≡3 mod4 if v=2, and h≡7 mod8 if v≥3, because yz≡−y² modulo Q. If y=z, pairwise coprimality forces y=z=1 and x|2Q forces x=1. Then 2+Q=2^k gives v=1,k=2,h=5, N=2.

## Quantitative gap without presuming a triangle

For every other solution y<z. The candidate triangle sides are x,Qy,Qz, so its failure ratio is
 R=x/[Q(z−y)]=(y+z)/[(h yz−1)(z−y)].
Put s=y+z≥Q and d=z−y∈[2,s−2]. The reciprocal R^−1 is d[h(s²−d²)/4−1]/s. This expression is concave in positive d, so its minimum on that interval is at one endpoint. The value at s−2 minus the value at 2 is
 (s−4)(h(s−2)/2−1)/s ≥0.
Consequently
 R ≤ 2s/[h(s²−4)−4] ≤ 2Q/[h_min(Q²−4)−4]
whenever v≥2, with h_min=3 for v=2 and 7 for v≥3. The last function is decreasing in s≥Q. In particular v=2 gives R≤1/4; every v≥3 gives R≤1/26, decreasing as O(2^−v). Thus no near-triangle can hide another integral fruit score: the shortest side is at most one twenty-sixth of the gap between the other two for v≥3. This is stronger than the transcript's strict triangle exclusion, but does not by itself exclude arbitrarily degenerate reciprocal data.

## All-denominator finite compiler at fixed valuation

For y≥3, use z≥y and h≥1 to obtain
 xy ≤ 2Q y²/(y²−1) ≤ 9Q/4.
For y=1,z≥3 the same equation gives x≤Q(z+1)/(z−1)≤2Q; y=z=1 was handled above. Thus every possible solution occurs among odd coprime x,y with xy≤floor(9Q/4). Solve the first equation for z:
 z=(x+Q y)/(hxy−Q).
The positive denominator and z≥y require
 floor(Q/(xy))+1 ≤ h ≤ floor((2Q y+x)/(x y²)),
 with h odd. This bounds every candidate, independent of k or N and without the triangle condition. Check the divisions and coprimality, then test whether the sum is a power of two.

Exact integer replay (Python):
```python
from math import gcd
for v in range(1,19):
    Q=1<<v; cap=9*Q//4
    hits=[]; pairs=checks=0
    for y in range(1,cap+1,2):
        for x in range(1,cap//y+1,2):
            if gcd(x,y)!=1: continue
            pairs+=1
            lo=Q//(x*y)+1; hi=(2*Q*y+x)//(x*y*y)
            if lo%2==0: lo+=1
            for h in range(lo,hi+1,2):
                checks+=1
                d=h*x*y-Q; num=x+Q*y
                if num%d: continue
                z=num//d
                if z<y or z%2==0 or gcd(z,x*y)!=1: continue
                S=x*(y+z)+Q*y*z
                if S&(S-1)==0:
                    hits.append((x,y,z,S.bit_length()-1,h))
    print(v,pairs,checks,hits)
```

All valuations 1≤v≤18, with no upper denominator or score cutoff, return ONLY x=y=z=1, k=2, h=5 at v=1. For clarity the per-valuation h test counts are 4,9,23,46,125,271,643,1442,3302,7401,16625,36714,81474,179259,392823,857574,1865279,4043720. The exact global triangle-free question is consequently reduced to v≥19; potential solutions there must have R≤2·2^19/[7(2^38−4)−4]<1/10^6. Finite valuation evidence does not prove nonexistence at unbounded v.

Cross-topic links: the prior dyadic/ternary first-hit geometry is corrected by an actual metric gap, not just a phase type; the archived unit-deficit twin-prefix result https://github.com/eliottcassidy2000/each-problem/commit/9a2539dbcaab9acdbffe0481d0e2d3dcdcd87035 likewise makes a final variable explicit after a bounded prefix; the prime-power divisor boards and signed modulus observer https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa distinguish weighted mass from actual pair coordinates. Hadamard's literal physical mean tariff is a parallel for retaining a geometric dimension instead of only an arithmetic phase. No proof of general Collatz, Fermat-prime finiteness, or ABC follows.
