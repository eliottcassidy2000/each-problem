# Odd self-converse backbone is disconnected at every sufficiently large odd order

We extend the concrete [order-nine sealed cube](https://github.com/eliottcassidy2000/each-problem/commit/25bfa7ba6346b9fa2d0cd7ad66a57eb744642623) to an infinite family by a rank and union bound. This is a proof of disconnection for the ordinary induced self-converse metagraph at every odd n>=401 (not just a density estimate on SC vertices).

Let n=2r+1, tau a fixed involution consisting of r transposed pairs and one fixed vertex. On the unordered pair set of size m=binom(n,2), discard the r intra-pair edges of tau. All remaining edges form 2-element tau orbits; each orbit contributes an independent binary choice of an anti-tau-compatible orientation. Thus there are 2^(r²) fixed cross charts, each carrying 2^r free intra-pair bits. Sample the r² fixed bits independently fair.

A fixed cross chart is *sealed* if every other allowed reversing involution sigma has at least two violated anti-sigma relations on distinct 2-element sigma orbits whose two edges are both outside the tau intra-pair set. A single arc flip can repair at most one relation of a fixed sigma, regardless of the free intra-pair bits. Therefore every board in a sealed chart has unique reversing involution tau, and a one-arc neighbor is self-converse exactly when it flips a tau intra-pair edge. As established in the order-nine proof, every self-converse odd tournament admits such an involution, and an isomorphism of unique-involution boards conjugates their involutions. Hence the image of a sealed chart in the ordinary unmarked metagraph is a whole connected component, possibly an r-cube quotient; no exit edge is possible.

## Rank bound against another involution

Fix sigma≠tau. The vertex permutation rho=tau sigma is even, nonidentity, and moves d>=3 vertices. Its number of fixed unordered pairs is binom(n−d,2)+t_2(rho), where t_2 counts its two-cycles and is at most d/2. We count unordered edges e whose sigma orbit has two elements, whose e and sigma e are both outside the tau intra-pair set, and which belong to *different* tau orbits. Exclude at most r sigma-fixed unordered pairs; at most 2r edges either tau-intra or mapped by sigma onto tau-intra; and at most binom(n−d,2)+d/2 edges with sigma e=tau e (equivalently rho e=e). Every remaining edge contributes one of a pair in a sigma orbit, so the number M of eligible sigma constraints is at least

M >= [m−3r−binom(n−d,2)−d/2]/2.

Each eligible constraint is a binary affine equation between two different independent tau-orbit bits. Construct the multigraph on these variables with one edge per equation. Each variable represents two unordered pairs, each in at most one sigma constraint: hence maximum degree two, with parallel edges allowed and no loops. Every nontrivial connected component on v vertices has incidence rank v−1 over F_2, by a spanning tree. Since its number of edges is at most v and v>=2, its rank is at least half its edge count. Thus the total affine equation system has rank R>=M/2, irrespective of whether the signed equations are jointly consistent.

In terms of d,
R >= [d(2n−d−2)−3(n−1)]/8 >= dn/20 for n>=20, d>=3.
For d>=6, use d<=n and 3n<=dn/2, obtaining R>=dn/16−d/4>=dn/20. For d=3,4,5 substitute the indicated finite values directly (the inequality follows from (8d−15)n>=5d(d+2)−15).

For a specified sigma, the event that at most one of its eligible relations fails has probability at most (m+1)2^(−R): alter the right-hand side in zero or one place; a consistent resulting rank-R affine system has probability 2^(−R), and an inconsistent one contributes zero. These eligible constraints depend only on the fixed cross bits, not on any intra-pair choice. Failure of sealing is contained in the union of such bad events; excluded constraints can supply further obstructions.

## Uniform bound and infinite disconnection

The number of sigma for which rho moves d vertices is at most binom(n,d)d!<=n^d, since sigma is determined by rho. Write q_n=n·2^(−n/20). For n sufficiently large q_n<1, and the fraction of unsealed cross charts is at most

epsilon_n=(m+1) sum_(d=3)^n (n·2^(−n/20))^d <= n² q_n³/(1−q_n).

In particular epsilon_n->0. For odd n>=401, q_n<1/2 and the bound is at most 2 n^5 2^(−3n/20)<1/4. Both functions decrease for n>=401 (their logarithmic derivatives are negative there); at 401 bound n<512 and exponent 3n/20>60 to get <2^(46−60). Choose any three vertices belonging to distinct tau pairs and select one from each pair. The three edges between them lie in distinct free cross orbits and are independent fair, so they form a directed triangle with probability 1/4. As the bad chart fraction is strictly smaller, there exists a sealed chart with this fixed directed triangle. Every board in it is nontransitive. Its image is a closed SC component, while the transitive SC class is outside. This proves the claimed disconnection for every odd n>=401, without assuming any unproved randomness property of the tournament dynamics.

## Exponentially many distinct components

Every sealed chart gives a connected component because the r-dimensional intra-pair cube is connected; quotienting can identify some of its states but cannot split it. Two sealed charts represented with the same tau can map to the same component only if there is an isomorphism between member boards, which must centralize tau (unique reversing involutions). The centralizer of tau has size 2^r r!, and such relabelings take fixed cross charts to fixed cross charts. Hence the number of distinct SC components is at least

(1−epsilon_n) 2^(r²)/(2^r r!) = (1−o(1)) 2^(r²−r)/r!.

This bound is exponential in n², while retaining precisely the ordinary unmarked SC adjacency. It does not assert every sealed component has all 2^r distinct classes, or give an exact count of components across all finite n. The explicit nine-site certificate remains a much smaller witness.

Archive roots: [odd SC backbone prediction](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3), [native blue-line degree increment](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_native_blue_line_degree_increment_20261210.md), [pair-marked decoding](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). The independently audited [physical query certificate bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/09ced822d1f22ae32b4238d22fe135d0bf6e86f2) likewise distinguishes actual named edge constraints from an unmarked scalar. The present result disproves an archival connectivity conjecture in an infinite range, but neither proves nor disproves Chan–Pak, Gilbreath or any broader open problem.

## Sharpening the explicit cutoff to 101

Keep the stronger exponent R_n(d)=[d(2n−d−2)−3(n−1)]/8 before simplifying to dn/20. For each fixed d>=3, the term n^(d+2)·2^(−R_n(d)) is decreasing for n>=101, as its logarithmic derivative is (d+2)/n−(2d−3)log(2)/8<0 (already log(2)>1/2 suffices). This bounds the sum over d=3..101 at every n>=101 by the sum with n=101, further rounded upwards by taking floor of each R. Exactly verify this bound <1/6 by integer arithmetic:
```python
N=101
rs=[(d*(2*N-d-2)-3*(N-1))//8 for d in range(3,N+1)]
M=max(rs)
num=sum(N**(d+2)*2**(M-r) for d,r in zip(range(3,N+1),rs))
assert M==1212 and 6*num<2**M
``
The tail d>=102 only occurs when n>=d>=102. There R_n(d)>=[d(n−2)−3(n−1)]/8>=dn/9. For n>=101, n<=2^(n/12), by the derivative of log n/n and exact check at101 (101<128<2^(101/12)). Hence n^(d+2)2^(−R_n(d))<=2^(−n(d−6)/36)<=2^(−d(d−6)/36). Summing d>=102 is less than 2^−271, because the first exponent is272 and successive exponents increase by more than one. Therefore the unsealed fraction is <1/6+2^−271<1/4 for every n>=101, proving disconnection at every odd n>=101. Orders 11 through 99 remain separate finite questions; the old n9 explicit witness still applies.

## Support-sensitive refinement: cutoff 23

The bound can be sharpened by respecting the actual alternating pair support rather than subtracting all n intra-pair constraints. D={v:sigma(v)≠tau(v)} is invariant under both tau and sigma: if either partner agreed at its own site, applying that involution again would force agreement at v. Hence D is a union of tau pairs and, precisely when d=|D| is odd, the fixed vertex. For each support of size d, the number of possible sigma restrictions is bounded by (d−1)!! when d even (a perfect matching), or d!! when d odd (one fixed vertex and a matching). Thus the number of candidates is at most binom(r,floor(d/2)) w_d with w_d=(d−1)!! or d!! respectively. We intentionally overcount restrictions that agree with tau on some sites.

Every edge between D and its complement belongs to an eligible sigma pair orbit: neither endpoint can move across shores, tau/sigma differ on the D endpoint, and the complement agrees under both. Both cannot be fixed by sigma (its only fixed vertex lies on exactly one side). Hence the cross constraints give rank at least d(n−d)/4 by the same max-degree-two incidence bound. On the edges internal to D, subtract only three times floor(d/2) intra/fixed orbit exclusions plus d/2 fixed pairs of rho. This leaves at least binom(d,2)−2d eligible edges, giving rank at least max(0,d(d−5)/8). The internal and cross constraints use disjoint variables, so their ranks add. For d=3 we improve further: the complement consists of (n−3)/2 common tau/sigma pairs; on each pair, choose one external endpoint f and orient the three edges x→f by independent bits b_x for x in D. Anti-sigma compatibility reads b_(rho x)=b_x, by anti-tau. Here rho is a 3-cycle, so the rank is two per exterior pair, giving n−3. Define integer bounds R_n(3)=n−3 and, for d>=4, R_n(d)=ceil(d(n−d)/4+max(0,d(d−5)/8)).

The bad chart probability is therefore bounded by the explicit finite sum B_n=Σ_(d=3)^n (m+1)binom(r,floor(d/2)) w_d 2^(−R_n(d)). At n=23 exact integer arithmetic gives B_23<1/6 (approximately 0.1495166), and the sum of the two newly appearing terms d=24,25 at n=25 is below 1/1000 (approximately 0.0002684). A compact replay:
```python
from math import comb,prod
from fractions import Fraction
def R(n,d):
    return n-3 if d==3 else (2*d*(n-d)+max(0,d*(d-5))+7)//8
def B(n,lo=3):
    return sum(Fraction((n*(n-1)//2+1)*comb((n-1)//2,d//2)*prod(range(d if d%2 else d-1,0,-2)),2**R(n,d)) for d in range(lo,n+1))
assert B(23)<Fraction(1,6) and B(25,24)<Fraction(1,1000)
``
These two rational inequalities suffice uniformly. On increasing odd n to n+2, the factor (m+1) grows by less than 6/5 for n>=23. At fixed d with k=floor(d/2), the binomial factor increases by (r+1)/(r+1−k). For d=3,4,5 this is at most 6/5 and the exponent increases by at least two. For d>=6 the ratio is at most k+1 while the exponent increases by at least k; (k+1)/2^k<=1/2. Thus every existing term shrinks by at least a factor 3/5 (that is, the new term is at most 3/5 times the old). The two new terms at an odd N>=25 have d=N−1,N, binomial factor one, rank ceilings of (N−1)(N−4)/8 and N(N−5)/8. At N→N+2 their candidate factors grow by at most N+2, (m+1) by <6/5, and their exponents by at least floor((4N−6)/8); hence each decreases, since (6/5)(N+2)<2^floor((4N−6)/8) for N>=25 (at25 directly, and the right side at least doubles at each step while the left grows by a factor less than two). It follows that B_(n+2) <= (3/5)B_n+1/1000, so inductively B_n<1/6<1/4 at every odd n>=23. Intersect with the fixed directed triangle event as above. **The SC backbone is disconnected at every odd n>=23**, with n9 already explicitly proved. The remaining gap is n=11,13,15,17,19,21; no assertion at those six orders is made yet.
