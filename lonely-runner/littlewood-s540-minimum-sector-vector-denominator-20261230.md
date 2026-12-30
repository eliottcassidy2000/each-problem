# Transfer 1743 (S540): exact minimum rational denominator for any sector-vector

Source [S540/HYP-2028](https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb) proved existential sector-vector realizability by backtracking over open residue pools. Here is a sharper solution: the *least possible rational denominator* is controlled exactly by the occupied sectors, not by their multiplicities. No backtracking or prime choice is needed.

Let n≥3 and c=(c_0,…,c_(n−1)) with nonnegative entries summing to n−1. Work in open sectors I_k=(k/n,(k+1)/n). For q≥2 put

`A_n(q)={floor(nr/q): 1≤r<q, n r/q not integral}.`

This is the set of sectors containing a nonboundary point of the q-grid. Define S={k:c_k>0}.

## 1. The exact minimum

The least denominator of a reduced rational time t=a/q on **some primitive set of distinct positive integer speeds** exhibiting c is exactly

`q_min(c)=min {q≥2: S ⊆ A_n(q)}.`

Necessity: an integer speed at rational time a/q occupies a q-grid point; the prescribed sectors are open, so boundary points cannot be used.

Sufficiency: take q minimal in the displayed condition. Choose one r_k in {1,…,q−1} with r_k/q inside I_k for each occupied sector k. Repeat r_k exactly c_k times in a list r_i. Let g=gcd(q,r_1,…,r_(n−1)). If g>1, the exact same rational grid points have denominator q/g, contradicting minimality. (Since r_i nonzero and <q, q/g≥2.) Thus gcd of q and the entire residue list is one.

To obtain a primitive set of distinct positive speeds in those residue classes, choose v_1=r_1. For every prime p dividing v_1 but not dividing q, choose v_2=r_2+qz not divisible by p, using CRT. One can choose z modulo the product of these primes, which is at most v_1 (omit any p dividing q). Make v_2 positive and distinct from v_1, if needed by adding one period. For any prime p dividing both v_1 and q, the gcd condition gives some residue r_i not divisible by p. All remaining speeds can be chosen distinct by adding nonnegative multiples of q; this preserves that nondivisibility. No prime can divide every chosen speed. At t=1/q they occupy the requested sectors with precisely the requested multiplicities. This proof also gives a crude maximum-speed bound <2q²+(n−1)q, with no factorization difficulty or search beyond finite CRT.

Thus any two compositions with the same support have exactly the same minimal time denominator, even though their minimum *speed* bounds may differ.

## 2. Sharp universal and good-face denominators

Every sector contains a point of the (n+1)-grid: r=k+1 gives k/n<(k+1)/(n+1)<(k+1)/n. Thus q_min≤n+1.

If either boundary sector 0 or n−1 is occupied, q must exceed n: any nonboundary grid point nearest to 0 from either side has distance at least 1/q, and the target sector requires strictly less than 1/n. Therefore **every bad composition has q_min=n+1** exactly. The apparent primitive issue at composite n+1 disappears automatically because the occupied endpoint residue is 1 or n, coprime to n+1.

If both boundary sectors are empty, every interior sector k=1,…,n−2 contains the (n−1)-grid point k/(n−1). Hence q_min≤n−1. This upper bound is attained by any composition occupying all n−2 interior sectors, since a good time with those many occupied sectors needs at least n−2 distinct nonzero q-grid points, so q−1≥n−2.

There is no composition with minimum denominator n. The good face and bad boundary have a literal denominator separation. The distinction concerns *existential realizability*, not a guarantee that a particular speed clock visits its good compositions by a small denominator.

## 3. Exact occupancy-support counting bank

For q≤n the nonzero grid points are separated by ≥1/n, so no two can lie in the same open sector. There are q−1 nonzero grid points and gcd(n,q)−1 of them are boundaries. Thus

`|A_n(q)|=q−gcd(n,q)qquad (2≤q≤n).`

For any set of q-values, the compositions realizable at at least one q are counted by inclusion–exclusion over the allowed supports A_n(q). Specifically for a nonempty intersection A, there are binom(n−2+|A|,|A|−1) compositions supported in A, by stars/bars (zero if A empty). Subtract successive cumulative counts to obtain the complete minimal-denominator distribution. This involves finite subsets of at most n−1 denominators, not all assignments of actual integer speeds.

An independent finite brute DP through n=10 tested coprimality of representatives in every occupied sector and produced:

| n | denominator: composition count |
|---:|---|
|3|2:1, 4:5|
|4|3:4, 5:16|
|5|2:1, 3:5, 4:9, 6:55|
|6|4:6, 5:50, 7:196|
|7|2:1, 3:7, 4:27, 5:70, 6:105, 8:714|
|8|3:8, 5:120, 6:104, 7:560, 9:2640|
|9|2:1, 4:44, 5:165, 6:35, 7:1113, 8:1645, 10:9867|
|10|3:10, 4:10, 6:210, 7:1982, 8:1572, 9:7656, 11:37180|

All good vectors occurred among q≤n−1; all other vectors occurred exactly at n+1, as the theorem predicts. The total good vectors is binom(2n−4,n−3), and the total all vectors is binom(2n−2,n−1), giving the expected stars/bars face codimension. These are different from the smaller quotient counts (clasp reflection or full dihedral action). The [raw phase CRT theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c4a6c1c3f9b97ae0035e7d8e740a47937e4b627) even makes one deliberately constructed primitive clock visit all requested open vectors at distinct primes, but not at their individual minimal denominators; no forced-hit claim follows.

Three archive lenses: [S540 realizability](https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb), [rational value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The exact [two-runner maximizing denominator](https://github.com/eliottcassidy2000/each-problem/commit/2fa9989c0788f8d4eed522aad10a44820a1ef2d7) is a different marked observable: maximizing a fixed clock can require denominator a+b, whereas arbitrary clock realization of a composition stays ≤n+1. This distinction prevents confusing geometric denominator scarcity with the actual LRC obstacle.
