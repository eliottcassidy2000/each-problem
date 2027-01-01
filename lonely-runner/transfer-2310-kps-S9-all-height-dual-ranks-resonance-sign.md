# Transfer 2310 — all-height g8 dual ranks and the actual seven-residue resonance sign

## Source and scope

The reconciled manifest separately names kps S9 and the kind-pasteur s9 broadcast; both identify the [original S9 commit](https://github.com/eliottcassidy2000/math/commit/be8f5ad52935fed6a80db68a5ecb1c6e8310d7db). [Transfer 2301](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) treated its finite relation-cube and exact independence criterion. This distinct named packet receives a different extension, addressing the signed extremal functional and the source's proposed resonance dips. We do not re-count the earlier result as novel work.

For eight sites including zero, the archived g8 dual is G/10 with G=(10,0,0,1,0,0,10), indexed by the number j of missing nonzero sectors. Write L(E)=E[G_j]/10 for uniform physical clock. Source AP value is 2633/7350, cap8=2243/5880. We prove an all-height extremum on a bounded-normalized-base family, not for arbitrary eight-site sets.

**Theorem 1.** Let S be any primitive six-element subset of [1,16]. For arbitrary positive integers d,w with w>d max S put E={0} union dS union {w}. Up to an overall dilation, the three largest L(E) values are distinct and uniquely attained:

| reduced E | L(E) |
|---|---|
|0,1,2,3,4,5,6,7|2633/7350|
|0,2,3,4,5,6,7,8|297/980|
|0,2,4,6,7,8,10,12|16399/58800|

Consequently all these sets satisfy the strict cap. The first value is the archived AP value; the new content is height- and dilation-free certification and the lower ranks. This holds even when the final apex has a nonintegral ratio to the core dilation.

**Theorem 2.** For the pure sub-AP E_a={0,1,2,3,4,5,6,a}, a>=7, write Q=1567/7350. Then C(a)=a(L(E_a)−Q) is exactly 420-periodic. Among the sixty residue classes divisible by seven, 50 have positive C, nine negative, one zero; mean C=35999/84000. For example C(49)=3673/4200, and indeed every positive a≡49 mod420 has this same positive correction. Thus vanishing of individual sector Fourier coefficients at multiples of seven does *not* imply universal sign suppression of the whole physical resonance. The source's sample small values can remain below the AP maximum while lying above the correct sub-AP limit.

## 1. Marked folded-sheet formula for a signed observer

Reduce (d,w) by their gcd to (q,a): gcd(a,q)=1, a>q max S. Overall dilation preserves Haar measure. Set y={q x}, J=floor(q x). On a cell where the core misses j nonzero sectors, the apex changes j to j−1 exactly when its phase enters one of the missing sectors. The scaled cost is

  G_j + (G_(j−1)−G_j) * 1_{apex in missing sectors}.

For j=0 the cost is G_0. When j>3 use the complement: baseline G_(j−1) and opposite signed weight on each present sector (including zero). For j<=3 use baseline G_j and the difference weight on each missing sector. This reduces the number of arcs and retains their signs. For example j=6 yields sole positive weight 10 on the zero sector, baseline zero. On each core cell all coefficients are constant. For every sector separately merge adjacent equal-weight intervals.

Take D=7*lcm(S) as the exact core clock, write B for the sum of baseline times cell ticks, U for positive weighted tick lengths and V for absolute negative weighted tick lengths. Write C for the sum of absolute weights over the merged sector intervals (not their lengths). The independent-apex plateau is

  Q = (7B+U−V)/(70D).

For q=7h+r, r in {0,...,6}, the conditional sheet probability for any given sector s is (h+1_J({a y}))/q where J is the circular arc with start {q*s/7}, length r/7. The q sheets are equiprobable and permuted by a because gcd(a,q)=1. In particular when 7 divides q, Q is exact for every admissible numerator a. This is an exact **denominator** statement, different from a multiple of seven in the physical numerator.

On each signed interval the resulting absolute integral discrepancy from its plateau is bounded by osc of the centered primitive, r(7−r)/49, divided by a and q. Include the scaling of G/10. In a positive weighted interval the upper conditional excess is at most (7−r)/(7q); in a negative one it is at most r/(7q) times the weight magnitude. Summing gives

  L(E)−Q <= ((7−r)U+rV)/(70qD),
  |L(E)−Q| <= r(7−r)C/(490qa).

These are signed-packet bounds, not just the single-missing-sector estimate of [transfer 2306](https://github.com/eliottcassidy2000/each-problem/commit/86279bd84fc9a5e8f729259df03b823e81a37a27).

Given target T>Q, put delta=T−Q. It suffices to enumerate q<=floor(6(U+V)/(70D delta)), 7 not dividing q, satisfying the sharper residue inequality, and a from q max S+1 through floor(r(7−r)C/(490q delta)), gcd(a,q)=1. Omitted pairs are strictly below T. Notice that the weight C is counted after merging equal adjacent sector intervals, not by summing nominal walls.

## 2. Exact finite ranking

With H=D/7, take the integer primitive

    P_s(z)=floor(z/D)*H+clamp((z mod D)−sH,0,H).

For a sector-s merged interval [l,u] in core ticks, its excess-sheet integral numerator is the sum of P_t(a u)−P_t(a l) for the r labels t=q*s,...,q*s+r−1 modulo 7. Multiply each difference by its signed interval weight, sum to Z. Then the exact L is

  (q a B + a h(U−V) + Z)/(10 q a D).

Evaluate core cells from the sorted distinct kD/(7v) and integer midpoints. The mark mask always contains zero. The finite compiler above gives:

| target T | primitive S | q nodes | actual (q,a) tests | maximum q bound admitted | maximum a bound |
|---|---:|---:|---:|---:|---:|
|2633/7350|7980|230|2801|1|64|
|27/100|7980|2146|47155|3|98|

The largest plateau is 1567/7350, attained by the consecutive six positive core, and all plateaus are strictly below both targets. At the first target no strict excess and precisely the AP equality; at the second exactly the three listed rows strictly exceed T and there are no equalities. Hence their global ordering is certified. All bounds, cell integrals and comparison operations use integer arithmetic.

Replay outline: loop over six-subsets S of 1..16 with gcd1. Merge each sector coefficient separately as above and compute B,U,V,C. Enumerate q,a from the exact cutoff, compute Z with the primitive loop, compare fraction by cross product. The q-node count includes a permitted q even if its numerator range is empty.

## 3. Resonance census at the pure sub-AP

For S=1,...,6 the exact clock D=420, B=717,U=1540,V=291,C=288, giving Q=1567/7350. Set q=1. Subtract the mean H/D=1/7 from each primitive integrand; its antiderivative P_s(z)−z/7 is D-periodic. Since all l,u are integer wall ticks, the weighted endpoint differences at z=a u,a l depend only on a modulo D. Therefore a(L−Q) is D-periodic, without any limit or Fourier rearrangement.

Exact evaluation for a=7,...,426, one full period, gives the following sign census of C(a):

| a mod7 | positive | negative | zero | mean C within residue |
|---:|---:|---:|---:|---|
|0|50|9|1|35999/84000|
|1|40|20|0|85871/1764000|
|2|25|35|0|−18499/882000|
|3|32|28|0|56111/1764000|
|4|28|32|0|−134161/1764000|
|5|28|32|0|−151/49000|
|6|28|32|0|−11033/882000|

The positive coefficient at a≡175 mod420 is 227/210; the negative at a≡42 is −111/700. At a=49 the exact L is 47549/205800, larger than Q even though smaller than the AP value. The zero in the multiple-of-seven column occurs at a≡0 mod420. The point is not to deny literal 7-vanishing of an individual Fourier factor: named relation coefficients and the physical numerator are different marks. The sign is an aggregate endpoint property.

This extends the source's sub-AP persistence to a complete signed periodic law and the bounded-core maximum to arbitrary dilation and apex height. It does not prove that AP maximizes L globally, that general low-dimensional charts satisfy the cap, or unrestricted LRC.

Independent exact audit confirmed both complete threshold scans, all three ranks, all seven sign-class counts, the signed residual proof, and the marked positive multiple-of-seven examples and exact mean. No Lean replay.
