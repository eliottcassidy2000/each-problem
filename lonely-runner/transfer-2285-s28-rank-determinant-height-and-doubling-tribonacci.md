# Transfer 2285: sharp relation-rank height tariff, integral charts, and a tribonacci correction sign change at saturated rank

Source [codex June19 S28 HYP-2640/T888](https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d), actual [rank-scaling script](https://github.com/eliottcassidy2000/math/blob/cc0dfeeacbb08855143308509b069c19a3f9a77d/04-computation/lrc14_correction_rank_scaling_codex_s28.py), [stored output](https://github.com/eliottcassidy2000/math/blob/cc0dfeeacbb08855143308509b069c19a3f9a77d/05-knowledge/results/lrc14_correction_rank_scaling_codex_s28.out), [hypothesis](https://github.com/eliottcassidy2000/math/blob/cc0dfeeacbb08855143308509b069c19a3f9a77d/05-knowledge/hypotheses/HYP-2640-lrc14-correction-rank-scaling.md), [reflection](https://github.com/eliottcassidy2000/math/blob/cc0dfeeacbb08855143308509b069c19a3f9a77d/07-reflections/lrc14-correction-rank-scaling-codex-s28.md). This resolves a precise inverse step in the source's “rank is capacity, not coefficient” observation. Saturated bounded-mass rank imposes a sharp finite diameter; at the same full rank the physical sector correction can even change its sign relative to the independent model. The latter has a literal tribonacci mechanism.

## 1. Sharp determinant tariff on bounded-mass relation registers

Fix a primitive anchored set E={0,e_1,...,e_n} of k=n+1 distinct nonnegative integers (positive e_i, gcd e_i=1). A bounded weighted collision is a row v in Z^n such that v·e=0 and both its positive and negative coefficient masses are at most m. Ordinary Freiman pair-sum relations have m=2; the S28 weighted register uses m=5 and a further coefficient bound2. The latter bound is not needed here. When retaining the anchor column, append v_0=−sum_i v_i; the balanced positive and negative masses of the full row both equal the larger of its original two masses, at most m.

**Minor theorem.** If an integer matrix consists of any such projected rows, then any r by r minor has absolute value at most m^r.

Proof: match the positive and negative unit tokens of each balanced full row. This writes that row as a sum of at most m directed incidence differences e_i^*−e_j^* on the k labelled sites, with the anchor column deleted. (Here e_i^* is a unit coordinate vector, not the physical speed.) Multilinearity of the determinant expands any r-row minor into at most m^r minors of a directed incidence transpose. Each such minor is 0 or ±1: induct on r, expand any row with at most one nonzero entry; if every row has both entries then the columns sum to zero. This is direct total unimodularity, which proves the bound.

**Full rank.** If the relation bank has rank k−2=n−1 (the maximum possible because it annihilates the nonzero physical e), then

    max E ≤ m^(k−2).

Choose n−1 independent rows, take the alternating maximal cofactors as their nonzero integral kernel vector, and divide by their gcd. Since E is primitive, this vector equals ±e. The bound follows from the minor theorem. Equality is attained for every k≥2,m≥2 without any additional per-coordinate cap by E={0,1,m,m²,...,m^(k−2)} and the successive equations m e_i=e_(i+1), balanced with the zero anchor. In particular, for ordinary pair relations this gives the sharp 2^(k−2) height cap at Freiman dimension one. It does not assert that every higher-dimensional set is Freiman-isomorphic to such a bounded integer row; that is a different volume/modeling question (cf. [Freiman and Serra, On Doubling and Volume: Chains](https://arxiv.org/abs/1608.04916)).

The source's fixed rank-6 and weighted-rank-6 eight-site examples are therefore in an explicitly finite normalized hull, even when the raw physical span varies. At k=8,9,10 the ordinary full-rank caps are 64,128,256; for mass5 they are 15625,78125,390625. Conversely, a primitive row higher than the relevant bound cannot have a saturated relation bank. This is a rigorous inverse theorem for **saturated bounded relations**, not an inference of small doubling or a uniform correction estimate.

**Partial rank.** At rank r, choose r independent rows and r pivot columns B with nonzero determinant; the other columns form C. All coordinates satisfy

    x=−B^(-1) C z.

By the same minor theorem every Cramer numerator and the denominator det B has absolute value ≤m^r. The integer free-coordinate lattice is exactly the kernel of the homomorphism z↦Cz mod B Z^r; its index is the size of the image and hence ≤|det B|≤m^r. All independent rows impose the same real/rational equations as the full bank, so no relation is discarded. Nonpivot dimension n−r is the correct surviving arithmetic phase count. This yields a finite bank of rational charts for fixed k,m, though the integer parameter lattice inside a chart may be unbounded. The index of the projected row lattice in its own saturation is the gcd of its r-minors (Smith form), also ≤m^r, so every exceptional modular rank drop must divide this finite index. The chart retains exact marked congruences rather than only a scalar rank.

**Modular certificates.** Prime p>m^r gives the true rank r modulo p, since a nonzero maximal minor has absolute value <p. In general, if two distinct primes give the same rank r0, and their product exceeds m^(r0+1), the rank over Q is exactly r0: otherwise a nonzero minor of size r0+1 is divisible by both primes and exceeds the proven minor bound. The same argument works with one prime exceeding m^(r0+1). S28's pair of primes 1000003 and1000033 are both prime (trial divisors up to sqrt p checked). For every source k≤10 and m≤5 even a single one exceeds the maximum possible nonzero minor 5^8; the two-probe routine is justified on this bank, although agreement of two arbitrary primes by itself is not a general exact-rank proof.

## 2. More than one extremal full-rank row: a factorial construction

For m2, there are at least (k−2)! distinct anchored primitive full-rank rows with max E=2^(k−2). Start k=2 with {0,1}. At each stage double all old sites, choose the old unique odd site o and any other old site a, and insert o+a. Since o+a is odd, it is distinct from the doubled sites, lies strictly between the doubled endpoints used, and is the unique new odd site. It is precisely the midpoint of 2o and2a. The previous rank equations are retained and the new equation 2(o+a)=2o+2a is independent in the new marked variable, so rank increases by one. The new maximum doubles and primitiveness follows from the presence of the odd site: any common divisor of the doubled sites divides2. There are k−1 choices when inserting the (k+1)-st site, starting with one choice when going from2 to3. The construction is reversible: remove the unique odd site and divide the others by2, which identifies the earlier set, and the inserted midpoint identifies the chosen other site uniquely. Hence exactly (k−2)! outputs in this constructed family.

Literal all-subset primitive equality census on [0,2^(k−2)] containing both endpoints for k=3,4,5,6,7 gives 1,2,6,24,120; every such row has one odd positive site and is among the constructed family at those orders. Necessity/all-order uniqueness of this construction is not claimed. The tiny nonchain counterexample to uniqueness of the powers ladder is {0,3,4,6,8}. The determinant equality condition itself is precise: if span=m^r at r=k−2, a cofactor at the maximal site must attain absolute m^r and the cofactor gcd must be1. Thus all r selected rows have mass m and every incidence-minor term in that cofactor expansion is nonzero and has the same sign. This condition is necessary and, for a primitive positive kernel of the stipulated rank, sufficient when the maximal cofactor attains the bound. It gives a structural route to a possible all-order equality classification beyond the finite census.

## 3. Same saturated rank, very different correction values

Use the source anchored G=∫g_k(N_E(t))dt and P=Pr(N_E=0), with N empty sectors among1..6 of seven, g_8=(N−1)(N−2)(N−4)(N−5)/40 and g_9=g_10=−(N−2)(N−3)(N−6)/36. Compare the consecutive AP and the extreme-height doubling row E={0,1,2,4,...,2^(k−2)}. Both have ordinary relation rank k−2 and therefore also full bounded-weight rank in S28's mass5 bank (which contains the rank basis of ordinary pairs). Their exact physical values are:

|k|G AP|P AP|G doubling|P doubling|
|---:|---|---|---|---|
|8|2633/7350|481/1470|419/4480|31/448|
|9|26083/52920|2447/5880|3527/16128|55/448|
|10|45253/79380|8899/17640|9209/32256|41/224|

Independent rational staircase and finite sector transition count both reproduce the doubling values. The common iid reference (anchored 0, k−1 independent uniform phases) is G0=40573/823543,2616535/17294403,8830611/40353607 respectively; P0=2880/117649,47520/823543,86400/823543. The corrections therefore differ substantially at identical maximal rank, even though all these small doubling corrections are still positive. The visible-fold *count* in the S28 source includes (0,b,b) tautologies, as in [2283](https://github.com/eliottcassidy2000/each-problem/commit/2ba4180f8d3a3cc2e5ac69d535cedeacf95610bd); the actual pair-relation rank is not inflated by those loops since it uses distinct equal-sum unordered pairs.

## 4. An exact all-order sign change: doubling phases as a seven-state tribonacci process

Take any k≥2 and let n=k−1 be the number of positive powers. With uniform t, the phases t,2t,...,2^(n−1)t mod1 have seven-sector labels forming an exact Markov path:

    initial j uniform in {0,...,6},
    next j is 2j or 2j+1 mod7, each with probability 1/2.

Indeed the doubling map sends each length-1/7 cell linearly onto its two full descendant cells, and each branch of a previously specified sector itinerary has uniform terminal phase in the specified final cell. Induction proves all named finite paths have mass 1/(7·2^(n−1)). This keeps the directed physical transition; treating the seven sectors as independent would lose it. Add a six-bit visited nonzero-sector mask to get an exact 7·64-state transfer.

For the doubling row, let P_n be the probability all six marked sectors have occurred, and I_n the corresponding iid probability. Then the following all-order sign law holds:

    P_n−I_n = 0    for 1≤n≤5,
    P_n−I_n > 0    for 6≤n≤17,
    P_n−I_n < 0    for n≥18.

In terms of total size k the crossing is between 18 and19. The finite part follows by the exact integer recurrence below, using the iid inclusion-exclusion numerator Σ_{j=0}^6 (−1)^j binom(6,j)(7−j)^n with denominator7^n.

```python
from math import comb
f=[[0]*64 for _ in range(7)]
bit=lambda j: 0 if j==0 else 1<<(j-1)
for j in range(7): f[j][bit(j)]=1
for n in range(1,38):
    Pnum=sum(row[63] for row in f)
    Inum=sum((-1)**j*comb(6,j)*(7-j)**n for j in range(7))
    diff=Pnum*7**n-Inum*7*2**(n-1)
    assert (0 if diff==0 else 1 if diff>0 else -1)==(0 if n<=5 else 1 if n<=17 else -1)
    h=[[0]*64 for _ in range(7)]
    for j in range(7):
        for M in range(64):
            for z in (2*j%7,(2*j+1)%7):
                h[z][M|bit(z)]+=f[j][M]
    f=h
assert 21**37>6*20**37
```

For the infinite tail, delete sector6 and let A be the unweighted adjacency on 0,...,5, with arcs j→2j,2j+1 modulo7 when the target is retained. Its characteristic polynomial is exactly

    (x³−x²−x−1)(x³−1).

For the number u_n=1^T A^(n−1)1 of paths avoiding sector6, u_1,...,u_6=6,11,20,37,68,125. Cayley–Hamilton and these six initial values prove that the entire u sequence obeys the tribonacci recurrence u_n=u_(n−1)+u_(n−2)+u_(n−3) for n≥4 (the candidate cubic recurrence satisfies the full sextic recurrence and the same initial six values). Induction gives u_n≥6(9/5)^(n−1), since (9/5)^3<(9/5)^2+9/5+1 and the first three satisfy it. Therefore

    1−P_n ≥ u_n/(7·2^(n−1)) ≥ (6/7)(9/10)^(n−1),
    1−I_n ≤ 6(6/7)^n.

The first lower bound exceeds the latter upper bound strictly for every n≥38 by the exact integer comparison in the replay and monotonicity of (21/20)^(n−1). The finite DP proves the remaining n≤37. Hence a fully saturated rank ladder has a genuine eventual negative sector correction, not merely a smaller positive one.

There is even an exact dominant exponential. Let λ be the positive root of λ³=λ²+λ+1, λ>9/5. The generating function Σ_{n≥1} u_n z^(n−1)=(6+5z+3z²)/(1−z−z²−z³). Its simple dominant pole at 1/λ gives

    u_n ~ C λ^(n−1), 
    C=(6+5/λ+3/λ²)/(1/λ+2/λ²+3/λ³).

To show the other avoidance events are lower order, remove each sector j∈{1,2,3,4,5} in turn; the following powers L of its unweighted six-state adjacency have maximum row sums M:
    
    j:  1  2   3  4   5
    L:  6  10  2  10  6
    M: 33 351  3 351 33

These are literal integer row-sum recurrences initialized with1 on allowed states and0 at j; each M<(9/5)^L. Submultiplicativity bounds the probability of missing any of those five labels by O((9/10)^(n−1)). Union bounds sandwich the probability of missing at least one marked label between the sector6 avoidance probability and that probability plus this error, so

    P_n−I_n ~ −(C/7)(λ/2)^(n−1).

This identifies the exact eventual rate mechanism, with a tribonacci effective branching count arising from a physical two-descendant seven-sector map. It is a sector-occupancy theorem for doubling, not a Collatz theorem: the Markov path comes from a Haar uniform starting phase and the branching is on affine full intervals, not positive integer 3x+1 trajectories.

## 5. Connections and scope

The [marked wall tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [integer coimage projector](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), and [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) keep distinct the integral register, modular certification and physical phase count. The preceding [2284 critical 3k−3 result](https://github.com/eliottcassidy2000/each-problem/commit/6dd4610ecc2bcd1fffbbbaab066e99e716153be1) handles one low-doubling pocket; the sharp rank cap now provides a different, explicit finite-hull theorem for a saturated relation bank without small-doubling assumptions. The all-order sign change is a counterexample to using raw algebraic rank as a signed coefficient. The relevant objects are the projected incidence rows and marked sector paths, not a binary ranking of runners. The independent audit verified the determinant/index theorem, modular criterion, sharp constructions and exact sector values. This does not prove the remaining higher-rank/large-excess corridor of LRC(14).
