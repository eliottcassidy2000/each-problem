# All prime powers: exact weighted subset filtration by digit elimination

Provenance: the immediately following dated archive [Dec22 all-prime-power pointwise section theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md) already contains the full-section count independently rederived in our preceding [rotation session](https://github.com/eliottcassidy2000/each-problem/commit/5f84f6be2b158748b3819d3ba1aadc3f5a0d2ead). Accordingly treat that count as recovered archive mathematics, not a historically new theorem. **New extension here:** a complete weighted recursive enumeration for arbitrary subalphabets/position masks, including the binary subset through all periods and precisions.

Let T=p^k and δ∈[0,T−1]. Over F_p consider the reduced Newton degree≤δ words on the T-cycle. Give each position j an arbitrary weight w_j(a) for a∈F_p (nonnegative integers suffice for counting); then the desired weighted sum is
```
Z(T,δ,w)=Σ_f ∏_{j=0}^{T−1} w_j(f(j)).
```
We give a linear-in-T algorithm for fixed p in arithmetic-operation count, rather than enumerating p^T words.

## Exact recursive elimination

Put N=T/p, write δ=bN+r with 0≤b<p, 0≤r<N, and j=z+uN where 0≤z<N, 0≤u<p. By Lucas,
```
binom(z+uN, i+lN) = binom(z,i) binom(u,l) modp.
```
Thus every allowed word has unique form f(z,u)=Σ_{l=0}^b c_l(z) binom(u,l) with c_l arbitrary functions on N positions for l<b and c_b reduced Newton degree≤r. Conversely these independent choices fit exactly the required bound. At each z compute the conditional weight
```
W_z(t)=Σ_{a_0,...,a_(b−1)∈F_p}
 ∏_{u=0}^{p−1} w_(z+uN)(Σ_{l<b} a_l binom(u,l)+t binom(u,b)).
```
Then
```
Z(T,δ,w)=Z(N,r,W),   Z(1,0,w)=Σ_a w_0(a).
```
All lower coefficients were summed independently for each z, leaving exactly the constrained top-coefficient lane. This proves the identity including zero weights, so arbitrary local acceptance masks and an anchor at position0 are handled without additional constraints. At each recursion there are T/p positions and at most p^p local coefficient choices each evaluated at p digits; summing the geometric series in position counts gives O(T p^p) arithmetic operations (coarse bound for fixed p, with binomial matrix precomputed). Exact integer sizes grow with the true counts. No enumeration of global f is necessary.

For any section of F_p in Z/p^s, s≥1, the archived prime-power degree-shift theorem and full-section filtration permit us to take T as the largest power with D_s(T)≤d, put δ=min(T−1,d−(s−1)φ(T)), and use the corresponding residue weights. Set w_0(a)=0 unless a=0 to anchor; all other weights may represent the chosen subset (or varying position tests on that period). The result counts all allowed lifted patterns because pointwise section lifting is unique. If no T exists only constant zero is permitted. It is not an arbitrary repeated-value lift theorem.

## Binary 3-adic case and fresh-entry mass

For p=3 and uniform subset {0,1}, a local affine polynomial (b=1) that is nonconstant takes all three values, so top-digit varying requires b=2. For b=2 all 3-point bit tuples are permitted; their leading coefficient is a_2=f(0)−2f(1)+f(2)=sum f(u) mod3. Thus local weight vectors for unrestricted z and anchored z=0 are, in residue order 0,1,2, respectively
```
W=(2,3,3), W_anchor=(1,2,1).
```
The first primitive T=3N sector begins at reduced degree δ=2N, hence lifted degree s·2N=sφ(T). At that first entry c_2(z) is constant. Summing its three choices gives
```
Z(T,2N)=2^(N−1)+3^N.
```
Exactly 2^(N−1) are old-period words (constant highest digit), so the **fresh primitive count at its first degree is exactly 3^N** rather than merely an abstract nonzero entry. This grows enormously, although the admissible pointwise alphabet remains binary.

At the second degree δ=2N+1 (N≥3), the new coefficient lane c_2 has nonconstant affine possibilities in its lowest ternary digit. For each of two nonzero slopes and three intercepts, the three values each appear N/3 times; relative anchor corrections at its initial value are 1/2,2/3,1/3. This adds precisely 3·18^(N/3) to the first count. Therefore
```
Z(T,2N+1)=2^(N−1)+3^N+3·18^(N/3).
```
Thereafter the same recursion computes every exact stratum.

For p3 T9 the anchored cumulative counts by reduced degrees 0..8 are 1,1,4,4,4,4,31,85,256. For T27 at δ=18,19,20,21,26 they are 19939,37435,119164,276628,67108864. Direct independent enumeration of all binary words on p2 periods2,4,8 and p3 periods3,9 verifies 26 cumulative degree strata.

### Compact executable recurrence

```python
from itertools import product
from math import comb
def count(p,T,d,w):
    if T==1:return sum(w[0])
    N=T//p; b,r=divmod(d,N)
    pol=[]
    for a in product(range(p),repeat=b+1):
        v=[sum(a[j]*comb(u,j) for j in range(b+1))%p for u in range(p)]
        pol.append((a[-1],v))
    W=[]
    for z in range(N):
        wt=[0]*p
        for t,v in pol:
            prod=1
            for u in range(p):prod*=w[z+u*N][v[u]]
            wt[t]+=prod
        W.append(wt)
    return count(p,N,r,W)
def binary(p,T,d):
    w=[[int(a==0 or (j!=0 and a==1)) for a in range(p)] for j in range(T)]
    return count(p,T,d,w)
assert [binary(3,9,d) for d in range(9)]==[1,1,4,4,4,4,31,85,256]
assert [binary(3,27,d) for d in (18,19,20,21,26)]==[19939,37435,119164,276628,67108864]
```

Archive roots: Lucas/Catalan digit factorization, S332 three-fraction carry odometer, S331 exact forest run weights. Euclid's half-harmonic all-height obstruction barcode and Gauss's binary coherent calculation both illustrate why the full shape alphabet is more informative than uniform section mass. This is a complete enumeration for an assigned pointwise subalphabet and period-degree bound, not a statement that π has any such representation or that Rule30 satisfies it.
