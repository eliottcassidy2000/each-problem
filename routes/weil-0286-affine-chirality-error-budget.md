# S85 transfer 286: robust affine chirality and exact equality in the physical query budget

Source: [S85 arithmetic codes and free bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/README.md). The archived Paley7 arithmetic correspondence gives c(a)=S+a·v, a nonzero point of F2^3. Extend the *affine read model*, not the assertion of a Paley or prime realization in every dimension.

## Exact decoder criterion

Let V=F2^r, r≥2, and A be a set of distinct nonzero labels. We read c(a)=S+a·v for a∈A, with at most e arbitrary erroneous readings. The task is just S, not v. Define
d(A)=min_{u∈V} |{a∈A:a·u=0}|.
Then every S is uniquely recoverable iff d(A)≥2e+1. Indeed the two affine code classes have pairwise difference 1+a·u, and the minimum Hamming distance between them is d(A). If distance≤2e, partition its discrepancy positions into two sets of size≤e to create an identical received word. If distance>2e, their radius-e balls are disjoint. All claims are fixed nonadaptive banks without physical rereads.

An adversary erasing arbitrary labels from the full bank leaves worst-case d(A)=max(0,|A|−2^{r−1}); a nonzero linear form has exactly 2^{r−1} ones. Consequently the universal cardinality threshold is 2^{r−1}+2e+1, when this fits in 2^r−1. At r=3 it gives five noiseless labels, all seven with one error.

## Sharp equality in the minimum chosen bank

Every feasible A has |A|≥4e+3. To see this, average d_u over nonzero u in V:
mean d_u = |A|(2^{r−1}−1)/(2^r−1) < |A|/2.
If all d_u≥2e+1, |A|>4e+2.

**Equality is possible if and only if A is the set of nonzero points of a linear subspace of dimension s with e=2^{s−2}−1.** Proof: assume |A|=4e+3 and d_u≥2e+1. Let B=A∪{0}. For all u, the unnormalized binary Fourier transform is
F_B(u)=1+2d_u−|A|≥0.
Fourier inversion makes 1_B an average of characters with nonnegative weights summing to one (because 1_B(0)=1). If x∈B, every character with positive weight is +1 at x. Hence the same is true on x+y whenever x,y∈B; inversion yields x+y∈B. B is a subspace. Conversely if B has dimension s then every nontrivial restriction has 2^{s−1} zeros, including 0, and d(A)=2^{s−1}−1. The equality condition follows. This gives exact optimality at e=0,1,3,7,... and strictly improves the bound by at least one at other e. No claim of the general minimum at all intervening e.

In particular e=0 needs a projective line (three bits), e=1 needs a whole Fano plane (seven bits), e=3 needs a whole PG(3,2) (fifteen). The counts of extremal banks of size 4e+3 in ambient r are Gaussian binomial [r s]_2. This sharp no-reread physical bound is different from the archive's erased-bit dual check and prime-addition guard.

## Exact census of noiseless failing masks

A nonempty A fails iff 0 is not in its affine hull. Equivalently A is contained in some hyperplane u·a=1. The forward implication follows by extending the functional which is zero on affine differences and 1 on one selected point. The converse is immediate. If g(d,k) counts k-subsets that affinely span F2^d then
g(d,k)=binom(2^d,k)−Σ_{j<d} [d j]_2 2^{d−j}g(j,k).
Each nonempty subset has a unique affine hull. The number of failing k-subsets (k>0) is Σ_{d=0}^{r−1} [r d]_2(2^{r−d}−1)g(d,k). Empty always fails.

Independent direct mask checks: [{"r":2,"n":3,"fail":[1,3,3,0],"mind":[0,0,0,1],"checks":8},{"r":3,"n":7,"fail":[1,7,21,28,7,0,0,0],"mind":[0,0,0,0,0,1,2,3],"checks":128},{"r":4,"n":15,"fail":[1,15,105,420,945,840,420,120,15,0,0,0,0,0,0,0],"mind":[0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7],"checks":32768}].
On r=4 the exact optimized error-bank census is [{"e":0,"kmin":3,"count":35,"first":[1,2,3]},{"e":1,"kmin":7,"count":15,"first":[1,2,3,4,5,6,7]},{"e":2,"kmin":13,"count":105,"first":[1,2,3,4,5,6,7,8,9,10,11,12,13]},{"e":3,"kmin":15,"count":1,"first":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]}]. In particular e=2 needs 13 distinct reads, not the lower-bound 11. For 12 reads the omitted three labels lie in a common linear hyperplane in rank 4, so its 7 zero positions lose three and d≤4. For 13 reads at most two positions are omitted, so d≥5. This explains all 105 choices.

## Reproduction (Python, no dependencies)
```python
for r in range(2,5):
    n=(1<<r)-1
    Z=[sum(1<<(a-1) for a in range(1,n+1) if (a&u).bit_count()%2==0) for u in range(n+1)]
    fail=[0]*(n+1); mind=[n+1]*(n+1)
    for A in range(1<<n):
        k=A.bit_count(); d=min((A&z).bit_count() for z in Z)
        fail[k]+=d==0; mind[k]=min(mind[k],d)
    assert mind==[max(0,k-(1<<(r-1))) for k in range(n+1)]
    print(r,fail,mind)
```

Archive bridges: [one-root repair](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) asks which marked restrictions survive; [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) separates aggregate dimensions from recoverability; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) motivates the nonnegative transform rigidity. The peer's [joint five-prime gate obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2c920e486733ba6693a6ed05a6186dd751be56d3) likewise preserves all marked constraints; this is a different, binary exact criterion. No implication for prime supply, Collatz, or unlabeled tournament counts.
