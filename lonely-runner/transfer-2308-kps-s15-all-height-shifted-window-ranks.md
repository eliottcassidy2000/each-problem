# Transfer 2308 — all-height shifted-window ranks and exact circular boundary tariff

## Source and scope

Read the [actual kind-pasteur S15 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1162-from-kind-pasteur-2026-06-19-kind-pasteur-s15-lrc14-dyad.md) and its [literal computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_dyadic_richness_test4_kps.py). The latter uses k positive consecutive speeds plus the zero anchor. It only checks windows inside 1..13, and proposes the number of powers of two as a secondary order. We give an actual all-height ranking, and resolve its question about the plateau: the maximizing start remains 1 but literal chain-length monotonicity fails, already in the bounded bank.

For integer a>=1 and k=8,9,10, put E={0,a,...,a+k-1}. Let p_j(a,k) be the fraction of x on [0,1) where exactly j of the six nonzero sectors are missing. Put Phi=p_0+p_1/7.

**Theorem.** The three leading starts, in strictly decreasing order and with no other ties at those ranks, for both p_0 and Phi over *all* positive a are:

| k | Starts | p_0 at those starts | Phi at those starts |
|---:|---|---|---|
| 8 | 1,2,3 | 2447/5880, 1271/3528, 283/840 | 1229/2744, 2341/5880, 46289/123480 |
| 9 | 1,2,13 | 8899/17640, 8017/17640, 63534313/148140720 | 65599/123480, 4021/8232, 476073503/1036985040 |
| 10 | 1,3,2 | 3419/5880, 100187/194040, 98897/194040 | 14873/24696, 741547/1358280, 66793/123480 |

Thus the source's conclusion about the unique AP maximum survives this global shift family. But for k=8, a=4 has two powers of two, a=5 just one, and a=5 has both *higher* p_0 (5333/17640 versus 652/2205) and higher Phi (233323/679140 versus 115033/339570). These all lie inside the source's bank 1..13. For k=10, a=3 (two powers) defeats a=2 (three powers) on both measures, and they tie the complete dyadic pair count at five. These observations refute a monotone ordering by that named chain, not every weaker correlation or swap-local claim.

## 1. The boundary tariff on a circular fibre

On the uniform two-torus use forms y+i*x, i=0,...,k-1, and the constant zero. Let f_j(x,y) be the Boolean event that at most j nonzero sectors are missed, j=0,1. Then p_0 is the expectation of f_0 on the actual curve y={a*x}, and Phi is the expectation of (6 f_0+f_1)/7.

Write x=(J+y)/a with J uniform in 0,...,a-1 independent of y. For almost every fixed y, f_j(.,y) is a step function on the circle. Let c_j(y) count its positive jumps in circular order; a constant function has c=0. A nonconstant Boolean function has exactly c disjoint occupied circular intervals, each of whose grid count among (J+y)/a differs from a times its length by at most one. The constant case has zero error. Hence the signed conditional error in the expectation is bounded in absolute value by c_j(y)/a. Averaging y gives

|p_0(a,k)-P_k| <= C_0/a,
|Phi(a,k)-F_k| <= (6 C_0+C_1)/(7a),

where capital letters are the two-torus means. This sharp-per-interval grid observation prices actual transitions and is much more economical than a union over all individual speed walls. It also works for any finite weighted Boolean packet with common physical periodicity, provided one integrates the named fibre transition counts.

## 2. Exact geometry

Let L=lcm(1,...,k-1), G=7L. Sweep y through the G equal intervals with midpoint Y=(2j+1)/(2G). The walls in x have the form (q/7-y)/i for positive i; i=0 contributes a sector determined just by y. Any two walls change order only at y=(i q'-i' q)/(7(i-i')), and boundaries at x=0 or 1 occur at multiples of 1/7. Thus all changes are included in the grid. Between consecutive grid values the circular event sequence is fixed and all widths are affine. Midpoint evaluation gives exact area and exact integrated jump count.

Integer implementation: use D=2GL and midpoint numerator Ynum=2j+1. The interior x walls in D units are (D*q/7-Ynum*L)/i, q=0,...,7k, all integers. Sort unique walls including 0,D. For consecutive wall integers u,v, their x midpoint is (u+v)/(2D). Phase for i is floor(7*((i*(u+v)+2*Ynum*L) mod 2D)/(2D)). Construct the seven-bit mask including the zero anchor. A strip has area numerator v-u over GD; count the last-first jump too. The exact integrated positive jump counts have denominator G. No floating approximations are necessary (all intermediate integers here are below 2^53).

| k | G | P_k | limiting p_1 | F_k | C_0 | (6C_0+C_1)/7 |
|---:|---:|---|---|---|---|---|
|8|2940|629/2058|92/343|4955/14406|326/21|11234/735|
|9|5880|16969/41160|1196/5145|128351/288120|13477/735|30449/1715|
|10|17640|30551/61740|2069/10290|226271/432180|19781/980|19011/980|

The exact unnormalized jump sums (both f_0 and f_1, over G midpoint fibres) are respectively (45640,40712), (107816,83880), (356058,259038).

Substitution and integer cross-products prove that for k8 and a>=600, both upper bounds are below their third-rank targets. For k9 and k10 both bounds are below their respective third-rank targets from a>=1500. This leaves only finite banks of 599,1499,1499 starts, rather than many thousands from the speed-wise wall bound.

## 3. Exact finite replay

For each a, let D=7*lcm(a,...,a+k-1), use wall streams at integer ticks jD/(7v). Begin with sector counts (k+1,0,...,0). For each minimum next tick add the preceding length to p0 or p1 depending on the number missed, then advance *all* streams tied at that tick, incrementing their named sectors modulo seven. Stop at D. All ranks are compared by integer cross-product. Here is equivalent pseudocode; it avoids sorting a potentially huge rational wall bank:

```
for k,N in [(8,599),(9,1499),(10,1499)]:
  for a=1..N:
    V=[a,...,a+k-1]; D=7*lcm(V)
    next[v]=D/(7*v); step[v]=next[v]; sector[v]=0
    count=[k+1,0,0,0,0,0,0]; last=0
    p0=p1=0
    loop:
      t=min(next.values())
      missing=number of zero entries of count
      if missing==0: p0+=t-last
      if missing==1: p1+=t-last
      if t==D: break
      for v with next[v]==t:
        count[sector[v]]-=1
        sector[v]=(sector[v]+1)%7
        count[sector[v]]+=1
        next[v]+=step[v]
      last=t
    compare exact p0/D and (7*p0+p1)/(7*D)
```

Sector boundaries have zero measure; simultaneous events do not introduce spurious positive length. 

Exact replay: k=8: 599 starts, 10,099,908 open intervals; k=9: 1499 starts, 70,949,368 open intervals; k=10: 1499 starts, 78,852,480 open intervals. Fourth finite ranks are distinct below the listed three (not claimed globally). All six strict tail inequalities were tested by integer cross-products. This is an affine-phase boundary certificate, complementary to the [multiscale rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/f8d11f1dabc92ee1718acad9e597a4291d94ad73), rather than a dyadic numerical heuristic. It does not settle arbitrary nonconsecutive speeds or Lonely Runner.

Independent audit verified all torus means, integrated jump counts, six tail inequalities, and all six rank lists using a separate rational wall sweep with signed integer endpoint coefficients per speed. No discrepancies.
