# Transfer 2278: exact all-order AP one-drop safe intervals, minimal clocks, and the totient-copy quotient's missing physical fiber

Source [codex June19 S21, HYP-2629/T877](https://github.com/eliottcassidy2000/math/commit/ae62315443bbc67bc936ce14576edeadceff9c98), actual [Euler-copy script](https://github.com/eliottcassidy2000/math/blob/ae62315443bbc67bc936ce14576edeadceff9c98/04-computation/lrc14_euler_copy_squarefree_profile_codex_s21.py), [HYP-2629](https://github.com/eliottcassidy2000/math/blob/ae62315443bbc67bc936ce14576edeadceff9c98/05-knowledge/hypotheses/HYP-2629-lrc14-euler-copy-squarefree-profile.md), [reflection](https://github.com/eliottcassidy2000/math/blob/ae62315443bbc67bc936ce14576edeadceff9c98/07-reflections/lrc14-euler-copy-squarefree-profile-codex-s21.md), and companion [HYP-2628 actual exact-period script](https://github.com/eliottcassidy2000/math/blob/ae62315443bbc67bc936ce14576edeadceff9c98/04-computation/lrc14_totient_copy_operator_codex_s21.py) read. The archived totient-copy identity and prime-mask masses are sound; its final inference that the divided grid315 has insufficient room to see the whole AP one-drop row is false in all-period mode. We give full all-order geometry for this row, exact smallest common grids and an eventual cutoff, and the precise quotient information lost even after keeping the period. This does not address arbitrary cores or general Lonely Runner.

## 1. Exact all-order Farey safe intervals after one AP deletion

Let n≥2, θ=1/(n+1), A_j={1,...,n} without j, and
    G_j={t mod1: ||v t||>θ for all v∈A_j}.
We characterize every point of G_j, not just sufficient neighborhoods.

For any t the circle containing the n+1 points 0,t,...,nt has some adjacent gap ≤θ, implying a speed 1≤v≤n with ||v t||≤θ. Thus when t∈G_j the UNIQUE violating speed is j. It has |jt−a|≤θ for some integer a, and gcd(a,j)=1: otherwise the proper divisor j/gcd(a,j) would have clearance at most θ/gcd(a,j), violating strict safety. Therefore t lies within δ≤θ/j of a reduced center a/j.

Take the right Farey neighbor c/e of a/j in order n (use the translated interval at the circle seam if j=1). We have cj−ae=1, j+e>n, hence e≥n+1−j and e≤n. For t=a/j+δ within the candidate neighborhood, t is in this gap because its full length 1/(je)>θ/j. We claim the exact minimum clearance over the remaining speeds is
    min{ c−e t, 2jδ if 2j≤n },
where the second candidate is absent when 2j>n.

Proof: write any pair (integer h, speed v) as the integer linear combination (h,v)=u(a,j)+w(c,e), possible since the Farey determinant has magnitude1. The coefficients cannot both be positive because v≤n<j+e, nor both negative. If w=0 then v=uj, u≥2 since j is deleted, and |vt−h|≥2jδ; this case is absent when 2j>n. If w≠0, the signs of a nonzero u and w are opposite, and
    vt−h=u jδ−w(c−e t)
has magnitude at least c−e t. Both lower candidates are attained by chosen integer pairs: (c,e) and (2a,2j) when present. The neighbor e differs from j for n≥2. Taking the minimum over all integer h proves the exact formula (even if the named integer is not always the closest representative, the minimum over candidates is exact).

It follows that the exact right half of G_j at the center is:

* If 2j≤n,
    θ/(2j) < δ < (n+1−j)/[j e(n+1)].
* If 2j>n,
    0 ≤ δ < (n+1−j)/[j e(n+1)].

The identical left formula uses denominator d of the left Farey neighbor. The upper limit is ≤θ/j because e≥n+1−j, so no extraneous neighborhood is being counted. For 2j≤n the positive width follows from e≤n<2(n+1−j). For 2j>n, the center itself is strict-safe for every remaining speed, and the two half-intervals join into one open interval about it (count the center only once). Different reduced centers a/j have disjoint collars, because their spacing is at least1/j and θ<1/2. This completes the characterization on the circle.

The denominators d,e can be obtained directly: d is the largest positive ≤n satisfying ad≡1 mod j, e the largest positive ≤n satisfying ae≡−1 mod j. At j=1 use d=e=n. These identify the Farey neighbors by determinant1 and maximal denominator.

## 2. Exact counts, grid minima and sharp eventual threshold for n=13

For an open interval (L,U), the Q-grid hits are precisely
    max(0, ceil(Q U)−floor(Q L)−1).
Sum over the disjoint intervals in section1, splitting at the circle seam if needed. Let C_j(Q) count all strict-safe Q-grid points. Let U_j(Q) be the count of those with reduced denominator exactly Q. Since C_j(Q)=Σ_{d|Q} U_j(d), the primitive count is also given by Möbius inversion
    U_j(Q)=Σ_{d|Q} μ(Q/d) C_j(d).
This is the source's Euler-copy identity applied to the **actual marked safe measure**, not unmarked totient mass.

A uniform all-order mesh suffices: each j has a safe interval of width at least 2/[n²(n+1)]. Indeed for 2j≤n the half width is [2(n+1−j)−e]/[2j e(n+1)]≥2/[n²(n+1)] using j≤n/2,e≤n; for 2j>n the joined collar width is at least 2(n+1−j)/[j n(n+1)]≥2/[n²(n+1)]. Thus Q>n²(n+1)/2 always hits every AP one-drop safe set (all periods, not necessarily exact units). This is only a sufficient all-order bound, with a much sharper n13 threshold below.

For n13 the maximum interval width for each deletion, computed exactly from the formula (single half for j≤6, joined collar for j≥7), is:

|j|1|2|3|4|5|6|7|8|9|10|11|12|13|
|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
|width|1/28|11/728|1/84|9/1232|1/140|5/1848|3/208|2/147|1/91|4/637|1/112|1/245|1/168|

Every Q≥370 therefore hits each interval (grid spacing strictly less than the smallest width5/1848). Exact integer scan Q=1..369 certifies:
* Smallest Q for which all thirteen deletions have a safe grid point, all periods: **94**.
* Smallest Q for which all thirteen have a safe **unit** grid point (exact period Q): **97**.
* Last failure in the all-period grid before universal eventual coverage is Q=365 (drop6). Every Q≥366 works.
* Among divisors of1260, all-period successes are252,315,420,630,1260, first252. Only630 succeeds in exact units.
* Among positive multiples of210, first all-period success is420 and first exact-unit success is630. These minima precede1260.

The direct exact scans can be reproduced without rational floating point:
    for Q in 1..369 (or the stated finite divisor and multiple banks):
      C=[0]*14; U=[0]*14
      for a in 0..Q−1:
        bad=[v for v in 1..13 if 14*min((v*a)%Q,Q−(v*a)%Q)<=Q]
        if len(bad)==1:
          j=bad[0]; C[j]+=1
          if gcd(a,Q)==1: U[j]+=1
      all_hit=all(C[j]>0 for j in 1..13)
      unit_hit=all(U[j]>0 for j in 1..13)

The independent implementation and Farey proof confirm all minima and the entire interval bound. At Q94 the exact-unit grid misses5,10; Q97 is prime and all deletions have exact-unit witnesses. The eventual threshold is specifically for ALL PERIODS: Q366 still misses6,12 in the unit-only version.

In particular the archive's final statement about the divided grid315 is incorrect if read as all-period existence. On 315 the thirteen counts are
    22,8,14,6,10,2,26,14,18,8,18,4,12,
all positive. Its unit-only counts miss exactly6. On raw1260 the unit-only count ALSO misses6, despite every deletion having an all-period witness. Thus even the raw-grid success is not a top-period result.

The hard drops show exactly why. For drop6 the two collars about1/6 are
    (29/182,9/56) and (29/168,27/154),
and their reflected copies about5/6. None contains a multiple of1/210; the second contains55/315=11/63, as does its reflected counterpart. At Q1260 the ten drop6 witnesses have orders63 (2),420 (4),630 (4): no order1260. Drop12 on Q1260 has orders12,315,630,1260, four each. These are actual physical packets, not the full unmarked totient inventory. The raw-product association at1260 is not minimal even within its divisors.

## 3. A literal period-transport matrix between grids

For integers M|N, put L=N/M. The natural surjective quotient from the N-grid to the M-grid sends t→Lt mod1, i.e. numerator a mod N to a mod M. If t has reduced denominator d|N, the child has reduced denominator
    e=d/gcd(d,L).
For every child of order e, the number of parent points of prescribed order d is zero unless that relation holds; if it does, it is exactly φ(d)/φ(e). Proof: write t=u/d with u a unit; multiply by L, cancel the gcd, and observe that U_d→U_e is surjective (CRT) with equal-size fibers, then multiplication by L/gcd(d,L) permutes U_e. Thus the transition matrix between exact-order packets is completely explicit, and tensorizes primewise. This maps the unmarked copy masses correctly but is not the inclusion of the smaller grid at the same physical time.

For quotient1260→315 the four over each child have a uniform dyadic fiber. The child full odd-prime mask mass is (3²−1)(5−1)(7−1)=192; three of its four lifts have positive dyadic denominator power, hence 576 full tracked-mask parents. This is a literal quotient proof of the archive's 576, without any physical safety assumption.

Unfortunately even recording the child and the full parent order does not recover actual safe geometry. Over child numerator201 of 315 (reduced order105) the four parent numerators on1260 are:

|parent numerator|exact parent order|bad speeds in AP13 at level1/14|
|---:|---:|---|
|201|420|{6}|
|516|105|{5}|
|831|420|{3,6,9}|
|1146|210|{11}|

Thus 201 and831 have the SAME parent reduced denominator, and the SAME marked quotient point, but only one is safe for the drop6 core. All rows are checked by the literal inequality14*min(residue,1260−residue)≤1260. This explicitly locates the missing datum in the dyadic fiber rather than the squarefree mask or denominator. No unmarked Euler-copy mass can serve as an exact substitute for this physical predicate.

## 4. Classify the numerical 576 resonance exactly for the four-prime support

For Q=2^a 3^b 5^c 7^d, a,b,c,d≥1, full tracked mask mass is ∏(p^{e_p}−1). The archive noticed equality with φ(2Q) at Q1260. In fact there are EXACTLY TWO such Q with precisely this prime support:
    Q=1260 (a,b,c,d)=(2,2,1,1); Q=5880 (3,1,1,2).
Proof: φ(2Q)=2φ(Q), so the equation is
    product_p (1+p^{-1}+...+p^{-(e_p−1)})=2.
Each factor strictly increases in its positive integer exponent, bounded above by p/(p−1).

If a≥3, the dyadic factor≥7/4; a repeat of3 or5 makes the product>2. If 7 repeats, the minimum (7/4)(8/7)=2, with equality only a=3,d=2,b=c=1. If no odd prime repeats, the dyadic factor stays below2.

If a=2, the required odd-prime factor is4/3. Repeating3 twice gives equality with others1; higher b or another repeat exceeds it. If b=1, a single other repeat stays below4/3, while both 5 and7 repeating give at least48/35>4/3.

If a=1, all three odd primes must repeat because any two have product upper bound<2. With b=2 the upper bound is35/18<2; b≥4 the lower bound is128/63>2. For b=3,c=d=2 the product is208/105<2, whereas c≥3 gives at least3224/1575>2, and d≥3 gives at least4446/2205>2. Hence there is no solution at a=1. This completes the integer monotonicity case split, independently checked. The second equality is full mass2688=φ(11760); the first is576=φ(2520). The second Q5880 is not a Hill factor product (between P_19=5184 and P_20=6480, and the positive sequence strictly increases beyond5). Thus Q1260 is the unique Hill row having precisely this prime support and the stated resonance, not a universal equality on the four-prime lattice.

Archive connections: [exact physical denominator tariff](https://github.com/eliottcassidy2000/each-problem/commit/51939c29d8bda86ca78850b261dddcfc5eb6f577), [marked modular joint obstructions](https://github.com/eliottcassidy2000/each-problem/commit/6a5c03111e3426a5077aa5b72af5129e89f10942), [raw Hill gate and crossing-quotient separation](https://github.com/eliottcassidy2000/each-problem/commit/9113b66fa76fa08bda678bc6ce8a138a030fb123), [full marked geometric wall universe](https://github.com/eliottcassidy2000/each-problem/commit/f4bfd7e9943f21b0316a2cf90bdebc0526e26443). The next meaningful question is a marked-grid transfer with sufficient information to guarantee fast-trajectory placement, not an identification of totient mass with strict safety. No unrestricted Lonely Runner or crossing-number theorem is claimed.
