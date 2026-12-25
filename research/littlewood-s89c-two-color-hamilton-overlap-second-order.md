# S89c transfer — Two-color Hamilton overlap law and the exact second-order correction

Source [Opus March 14 S89c](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b), pass627 raw364. The old conjectured CV²→1/4 was a small-order extrapolation; earlier transfers already established CV²=2/n−14/(3n³)+O(n⁻⁴) (no n⁻² term). The new result is the full joint forward/backward overlap distribution, including its first and second finite-size corrections, and the different law under H² tilt. The ordinary pair count in the source is not itself the second moment.

## 1. Exact bivariate bank

Fix the first Hamilton ordering as 1,2,…,n. Let σ be an independent uniform permutation; F counts occurrences of adjacent k,k+1 in σ, B occurrences k+1,k. Put
    G_n(x,y)=E[x^F y^B], z=x−1, w=y−1.
Use the binomial expansion, selecting some of the n−1 possible unit adjacencies marked + or −. A selected adjacency cannot have both colors, and adjacent selected edges cannot have opposite colors (that would require two successors or two predecessors of a single vertex). Thus each nonempty connected run of selected edges has constant orientation. For total k selected edges and r nonempty runs of lengths l_1,…,l_r, the contracted directed paths together with untouched singleton sites are n−k labeled blocks, giving exactly (n−k)! realizing permutations. The number of placements of this ordered list of runs on the n−1 unit edges is binom(n−k,r), by stars-and-bars in the unselected gaps. Therefore, for all complex x,y,
    G_n(x,y)=Σ_(0≤k≤n−1) (n−k)!/n! Σ_(0≤r≤k) binom(n−k,r)
                   Σ_(l_1+…+l_r=k, l_i≥1) ∏(z^l_i+w^l_i),
with the empty term1 and zero for impossible parameters. This keeps the backward conflict and forward overlap as separate physical registers.

At (x,y)=(1,0), this is the probability of compatible orderings (no backward unit succession); it equals Σ_(k=0)^(n−1) (−1)^k (n−k)/[n k!], by ordinary inclusion-exclusion. At (2,0) we get E[H²]/E[H]²: for each ordered pair of compatible orderings, the number of distinct required arcs is 2(n−1)−F, so its joint support probability is 2^(−2(n−1)+F). Incompatible pairs have probability zero. This explains why unweighted compatibility tends to e⁻¹ but the normalized second moment tends to one.

## 2. Uniform second-order asymptotic

Set s=z+w, q=z²+w², t=z³+w³. For every fixed complex polydisk,
    G_n(x,y)=e^s [1+P1/n+P2/n²+O(n⁻³)]
uniformly, where
    P1=q−s²−s=x+y−2xy,
    P2=s⁴/2+2s³+s²−q(s²+3s+1)+t+q²/2.

Proof by the exact run expansion, sorted by defect j=k−r:
- j=0 (all singleton runs): coefficient of s^k is 1/k! times (n−k)_k/(n)_k, where parentheses denote falling factorial; its expansion is 1−k²/n+k²(k−1)²/(2n²). The sums of k² and k²(k−1)² under the exponential series give respectively (s²+s)e^s and (s⁴+4s³+2s²)e^s.
- j=1 (one two-edge run): factor q s^(k−2). After multiplying by the k−1 run choices the coefficient is 1/[(k−2)! n]·[1−(k−1)²/n+O(poly(k)/n²)]. Summing the first two terms gives q e^s/n−q(s²+3s+1)e^s/n².
- j=2 (one three-edge run or two two-edge runs): the first contributions are respectively t e^s/n² and q² e^s/(2n²).
- j≥3 and the truncated higher Taylor terms are uniformly O(n⁻³). Details: take k≤n^(1/8); if M bounds |z|,|w|, the number of compositions is binom(k−1,j), their weights bounded by (2max(1,M))^k, and the placement/probability factor is at most (n−k)^(k−j)/[(k−j)!(n−k+1)^k]. Relative to 1/k! this is bounded by e^(O(k²/n)) (k²/n)^j/j! after multiplying the composition count. Thus the j≥3 total is bounded by n⁻³ times a convergent series of k^6 times an exponential in k over k!. The factorial-ratio Taylor remainders for j=0,1,2 obey the same bound with possibly a larger fixed polynomial in k, by expanding their logarithms. For k>n^(1/8) bound the entire exact absolute marked-edge sum by binom(n−1,k)·2^k max(1,M)^k (n−k)!/n! ≤(2max(1,M))^k/k!; the tail is smaller than any inverse power. This proves a genuinely uniform error, not a fixed-coefficient extrapolation.

At y=0 the formula simplifies to
    G_n(x,0)=e^(x−2)[1+x/n−(x−1)(x−2)/n²+O(n⁻³)].
In particular CV²=2/n+O(n⁻³), explaining the absent second-order term. This agrees with the later archived cubic correction, and supersedes the old Gamma or 1/4-limit interpretation. At (1,0), G_n(1,0)=e⁻¹(1+1/n)+superpolynomially small error, also visible directly from inclusion-exclusion.

## 3. Three distinct probability laws

For the raw pair, F and B tend to independent Poisson(1), but their first signed correction is exact in coefficient total variation:
    Pr(F=f,B=b)= e⁻²/(f! b!) · [1+(f+b−2fb)/n] + ε_n(f,b),
    Σ_(f,b≥0)|ε_n(f,b)|=O(n⁻²).
The expression inside brackets need not be positive far out in the tail; this is a signed approximation with an absolute error bound. The proof is uniform analytic expansion on a bidisk of radius R>1, then Cauchy coefficient bounds and summing the geometric series. This identifies the first interaction as the mixed product −2fb, which the single compatibility rate loses.

Under a uniform pair conditioned on compatibility (B=0), the forward-overlap PGF is
    G_n(x,0)/G_n(1,0)
     = e^(x−1)[1+(x−1)/n−(x−1)²/n²+O(n⁻³)].
Thus F is Poisson(1) to leading order, mean1+1/n+O(n⁻³). In fact it is Poisson(1+1/n) up to O(n⁻²) in total variation, by the same coefficient estimate.

Under the law obtained by first weighting tournaments by H(T)² and then choosing an ordered pair of their directed Hamilton paths uniformly, the marginal pair weights are proportional to 2^F 1[B=0]. Therefore its forward PGF is
    G_n(2x,0)/G_n(2,0)
     = e^(2(x−1))[1+2(x−1)/n−(2x−2)(2x+1)/n²+O(n⁻³)].
This law is Poisson(2) to leading order with mean2+2/n−6/n²+O(n⁻³). The shift from one common arc to two is a literal size-bias effect, not a second independent Poisson clock. Notice that a count estimated from conditioned pairs is not the same count measured from size-biased tournaments.

This does not establish convergence of arbitrary higher H moments or an asymptotic normal distribution by itself; those require separate Walsh/moment-tail work.

## Replay

Independent JS enumeration of every σ at n=2..9 and comparison to the run formula at all x,y∈{−1,0,1,2,3}: 200 exact evaluations. n8 CV²=0.233928571428571… (=131/560), already below1/4; n9 approximately .2116126543. This avoids the source's n!² enumeration entirely. Equivalent reproducible Python:
```python
from itertools import permutations,product
from collections import Counter
from math import factorial,comb
def raw(n,x,y):
    z,w=x-1,y-1
    D=[[0]*n for _ in range(n)];D[0][0]=1
    for k in range(1,n):
        for r in range(1,k+1):
            D[k][r]=sum(D[k-l][r-1]*(z**l+w**l) for l in range(1,k+1))
    return factorial(n)+sum(factorial(n-k)*comb(n-k,r)*D[k][r]
        for k in range(1,n) for r in range(1,min(k,n-k)+1))
checks=0
for n in range(2,10):
    H=Counter((sum(b==a+1 for a,b in zip(p,p[1:])),
               sum(b==a-1 for a,b in zip(p,p[1:]))) for p in permutations(range(n)))
    for x,y in product(range(-1,4),repeat=2):
        assert raw(n,x,y)==sum(c*x**f*y**b for (f,b),c in H.items())
        checks+=1
assert checks==200
assert 560*(raw(8,2,0)-factorial(8))==131*factorial(8)
```

## Three archive lenses and peer connection

* [Successions / anti-successions source](https://github.com/eliottcassidy2000/math/blob/c77241c9dbcd16e8188f96889ed688aef4fb4857/04-computation/prove_identity.py): the exact run bank records which adjacent edges are incompatible, not just how many overlap.
* [Typed pair-mass law](https://github.com/eliottcassidy2000/math/commit/6519c047ead53f7fcd8918747b03c5bb56550de9): a normalized pair count changes when the averaging measure changes; this is why the Poisson parameter moves 1→2 under H².
* [Moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301): scalar asymptotics need a summable tail before claiming an entire distribution. The fixed-disk bound here gives that tail by Cauchy coefficient estimates.

The peer [connected-tree Gaussian bank](https://github.com/eliottcassidy2000/each-problem/commit/53c59d68a7a67b0e55ce3ce774b4dbc08f407d8a) and prior fixed-degree Hamilton Walsh work concern the tournament response rather than the pair-overlap sample. This Poisson law describes the size-biased pair ensemble and is compatible with those Gaussian fluctuation results. Next test: the overlap pattern of three marked paths under H³ bias, where cyclic conflicts and named intersections need not reduce to a pairwise bank.
