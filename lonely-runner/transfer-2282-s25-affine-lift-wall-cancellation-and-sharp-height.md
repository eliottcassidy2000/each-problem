# Transfer 2282: exact all-height reversal of the bounded-sign warning, affine-ray wall cancellation and sharp moving-wall height

Source [codex June19 S25, HYP-2634/T882](https://github.com/eliottcassidy2000/math/commit/d75d603b73a681f2e5ba7021d1a8c4058e067d28), actual [S25 script](https://github.com/eliottcassidy2000/math/blob/d75d603b73a681f2e5ba7021d1a8c4058e067d28/04-computation/lrc14_two_large_lift_opposition_codex_s25.py), [stored output](https://github.com/eliottcassidy2000/math/blob/d75d603b73a681f2e5ba7021d1a8c4058e067d28/05-knowledge/results/lrc14_two_large_lift_opposition_codex_s25.out), [HYP-2634](https://github.com/eliottcassidy2000/math/blob/d75d603b73a681f2e5ba7021d1a8c4058e067d28/05-knowledge/hypotheses/HYP-2634-lrc14-two-large-lift-opposition-atlas.md), and [reflection](https://github.com/eliottcassidy2000/math/blob/d75d603b73a681f2e5ba7021d1a8c4058e067d28/07-reflections/lrc14-two-large-lift-opposition-codex-s25.md). Read actual S12 coefficient implementation and repository guardrails. S25 finds the exact bounded-height signed opposition at H=16 between a=2 and a=4 for b=(1,a,8,a+7,15,22), despite identical finite QR packet. The new results distinguish the full Fourier value from this bounded truncation, and give an exact moving-wall height conductor along simultaneous translations.

## 1. Every seed and every one of the twelve scanned ladder points is positive at full height

As in [transfer 2279](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), with q=7,d=9,s=6 define g_T(x)=|T|/7−1_{floor(7{x}) in T} for T⊂{1,...,6}, and w_T=(-1)^|T|(1−|T|/7)^3. The exact support value is

    C(b) = integral_0^1 sum_T w_T product_i g_T(b_i t) dt.

It is the limit of the literal symmetric box Fourier sum in S12/S25, not merely an Abel-regularized value: each step-function symmetric Fourier partial sum is uniformly bounded (finite combination of the uniformly bounded sums sum_{j<=H} sin(jx)/j, via splitting at j~1/||x/(2pi)|| and summation by parts), and converges except on finitely many walls of each b_i t. Dominated convergence therefore applies to the product of six partial sums. The Fourier coefficients for frequency n≠0 are precisely the source's chat(n,T), zero when 7|n; the zero-padding gives w_T.

Exact results for a=2,3,4,5,6:
|a|C(b)|common-shift Haar limit L|
|---:|---|---|
|2|1984291/543538380|1098599/642363540|
|3|710023/217415352|1451167/938839020|
|4|76459/181179460|12491/9058973|
|5|995151/362358920|1373521/660010890|
|6|13942961/4710665960|67779/32941720|

In particular a4's H16 value −.0001305137351 has full value +.00042200699..., so its sign must reverse again at larger height. The source's **bounded** sign observation is correct, but not an all-height opposition. For core_start c and pair_start p in its exact ladder scan, B consists of {1+7(c+j):j=0..3} and {a+7p,a+7(p+1)}. All 12 completed values are positive:

|c,p|a=2|a=4|
|---|---|---|
|0,0|1984291/543538380|76459/181179460|
|0,1|3494641/1630615140|465859/135884595|
|0,2|29934271/10001106192|3663281/1358845950|
|1,0|25975732/11821959765|18829653/10508408680|
|1,1|28938565/12610090416|8534777/2627102170|
|1,2|3718955129/1450160397840|147231212/59109798825|

The rational computation uses all sector endpoints j/(7b_i) and exact midpoint evaluation of the constant step function, with scaled integer payload sum_T (-1)^|T|(7−|T|)^3 product_i (|T|−7 1_{r_i in T}) divided by 7^9. No inference about unscanned ladder points.

## 2. General affine-ray exact wall formula, and an extra order when every clock moves

Let q≥2, h=d−s≥0, and b_i,a_i be integers with a_i>0 and b_i positive (it suffices that a_i M+b_i>0). The actual support speeds are a_i M+b_i. We allow repeated slopes but the affine rows (a_i,b_i) are distinct. Put

    F(t,y)=sum_T (-1)^|T| (1−|T|/q)^h product_i g_T(a_i y+b_i t),
    L=integral_0^1 integral_0^1 F(t,y)dy dt.

For fixed t, walls are y=(j/q−b_i t)/a_i modulo 1, with j=0,...,q a_i−1. Their circular order changes at finitely many rational collision times, unless two walls coincide identically; in that case aggregate them into a single wall, choosing one representative (identical walls have the same b_i/a_i and intercept mod1). Include the seam and endpoints in a rational partition. On each open slab I=(u,v) the signed jumps Δ_{i,j}(I) in positive y direction are constant. The centered step function has the exact representation

    F(t,y)−integral F(t,z)dz = −sum_{i,j} Δ_{i,j}(I) ({y+(b_i/a_i)t−j/(q a_i)}−1/2).

Choose aggregated jumps as above; the formula follows by checking all jumps and the zero average. Substituting y=Mt and integrating gives

    C(M)−L = −sum_{I,i,j} Δ_{i,j}(I)
       [B2({(M+b_i/a_i)v−j/(q a_i)})−B2({(M+b_i/a_i)u−j/(q a_i)})]
       / [2(M+b_i/a_i)].

Here B2(x)=x²−x+1/6 is taken periodically. In contrast to a fixed slow core, the **entire universal 1/M term cancels**: at an internal endpoint t0, only coincident walls may exchange jumps, and the total jump of each group is conserved because the values immediately before and after that group vary continuously as constant labels off the walls. The B2 argument at t0 is identical modulo1 for all walls in the group. Seam crossings likewise preserve the periodic B2 value. At t=0 and 1 the sets of walls and jumps agree up to permutation inside each i (b_i integral); integer M gives the same endpoint arguments, so their contributions cancel. Therefore the denominators may be replaced everywhere by

    1/(M+b_i/a_i)−1/M = −(b_i/a_i)/(M(M+b_i/a_i)).

Thus for M>0, b_i>0,

    |C(M)−L| ≤ (sum_{I,i,j} (b_i/a_i)|Δ_{i,j}(I)|)/(8M²).

The range of periodic B2 is 1/4. This is an exact affine-ray law, including the full simultaneous six-clock translation a_i=1 and M=7k. The coefficients of its rational correction are periodic in integral M, with period any common denominator of the slab endpoints. L is an exact rational polygon integration: on each slab the vertical interval widths are affine in t and labels fixed, so midpoint evaluation is exact. For the translation case, subtracting the first b_i from all b_i by y↦y+b_min t leaves L unchanged. Thus the t cuts need only collision times (b_i−b_j)t∈(1/q)Z, with optional seam subdivisions. The table in §1 gives all five L, computed independently twice, showing eventual positivity along all five simultaneous-translation rays.

The O(M^-2) term does not require any uncontrolled infinite Fourier cancellation. It is a wall-jump conservation identity. It does not apply unchanged when some a_i=0: a fixed core jump can change the entire vertical jump pattern without a collision.

## 3. Sharp finite-height conductor for nonstationary relations in the same family

For seed b=(1,a,8,a+7,15,22), a=2,...,6, shift every site by 7k, k≥0. Let H be the literal max-norm Fourier cutoff, and h the largest integer ≤H not divisible by7. Consider admissible relation vectors n with all coordinates nonzero mod7, |n_i|≤h, and

    b·n + 7k sum_i n_i = 0.

Each vector with sum_i n_i=0 is either a relation at every k (b·n=0) or at none. Each other vector occurs at at most one k. Reflect n if necessary to make s=sum_i n_i≥1. With c=a+7 a median of b, sum_i |b_i−c|=35 for every a. Hence (7k+c)s≤35h. A simple cutoff is k≤5h−2. The sharp cutoff is:
for h≥3, the greatest k supporting ANY nonstationary relation is exactly

    K_a(h)=5h−J(a,h mod7),

with J columns r=1,...,6:
|a|r1|r2|r3|r4|r5|r6|
|---:|---:|---:|---:|---:|---:|---:|
|2|2|2|2|2|3|3|
|3|2|3|3|2|2|2|
|4|4|3|2|2|2|2|
|5|4|4|4|5|5|4|
|6|4|4|5|5|4|4|

Proof. For s≥2, k≤(35h/2−c)/7, strictly below 5h−5 for h≥3. Thus only s=1 can maximize. Write the first three coordinates as h−d_i and last three as −h+e_i. All deviations lie in [0,2h], avoid r=h mod7, and e4=1+d1+d2+d3−e5−e6. Then

    b·n=−35h+c+P,
    P=(c−1)d1+(c−a)d2+(c−8)d3+(15−c)e5+(22−c)e6.

All five costs positive. We minimize P with c+P divisible by7, each deviation (including e4) nonnegative and not congruent to r mod7. The table is the exact finite minimization. All listed P≤23. A witness at each minimum has every deviation ≤7, so feasible for h≥4; for h=3 (r=3) each listed row has a minimum with max deviation≤6, as checked below. All cheaper candidates have weighted sum≤23 and necessarily lie in a fixed finite search, independent of h. The following literal replay verifies the table without enumerating any Fourier denominator:

```python
from itertools import product
J = []
for a in range(2,7):
    c=a+7
    W=[c-1,c-a,c-8,15-c,22-c]
    row=[]
    for r in range(1,7):
        bank=[]
        for d1,d2,d3,e5,e6 in product(*(range(23//w+1) for w in W)):
            v=(d1,d2,d3,e5,e6)
            P=sum(w*x for w,x in zip(W,v))
            e4=1+d1+d2+d3-e5-e6
            z=(d1,d2,d3,e4,e5,e6)
            if P<=23 and e4>=0 and all(x%7!=r for x in z) and (c+P)%7==0:
                bank.append((P,z))
        p=min(x[0] for x in bank)
        assert any(P==p and max(z)<=(6 if r==3 else 7) for P,z in bank)
        row.append((c+p)//7)
    J.append(row)
assert J==[[2,2,2,2,3,3],[2,3,3,2,2,2],[4,3,2,2,2,2],
           [4,4,4,5,5,4],[4,4,5,5,4,4]]
```

The cutoff describes the relation register, not necessarily the last *nonzero* signed coefficient (some residue coefficients vanish). For k>K_a(h) the actual entire H-truncated sum is exactly the stationary truncated Haar sum using b·n=Σn=0. This is a sharper finite-height isolation than a character packet or arbitrary cutoff: it is an exact simultaneous-lift conductor with slope five and residue-dependent tariff 2,3,4,5. It complements the source's individually named defects 2a−8 and 7a−28. It is not an unrestricted LRC proof.

## 4. Connections and audit

The exact support integral and the fixed-two-clock wall law in [2279](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), the [two-clock rational direction register](https://github.com/eliottcassidy2000/each-problem/commit/c273d98e6de7dd1fb48d595d2d1cc862d2f3f36b), and [full reciprocal pair-line read](https://github.com/eliottcassidy2000/each-problem/commit/ede34c96a767ffe32e39d0b6032e2d790daabfbe) distinguish full physical sums from finite truncation. The new result adds arbitrary positive affine speeds, exact first-order cancellation, and a sharp finite-height stabilization cutoff. For the mathematical observable choose wall coincidences and lattice defect vectors, not runner vertices or scalar residue classes; the quotient retains the signed support and the named relation inclusion test, but not witness times for the full runner problem. No meaningful binary tournament comparison is needed for this proof. The two separate exact rational implementations agree for all five seeds, 12 ladder cards and five Haar averages; finite tariff table independently checked. A warning analogous to graph overlap reconstruction: equality at a fixed truncated degree does not identify an infinite or full-height observer.
