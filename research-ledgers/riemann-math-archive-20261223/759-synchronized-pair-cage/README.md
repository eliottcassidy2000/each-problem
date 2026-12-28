# Transfer 759 — the synchronized sieve has a quadratic pair cage and a billion-height micro-gap

Source: [opus S400, HYP-7920 and MISTAKE-189](https://github.com/eliottcassidy2000/math/commit/6f957d418fbdee13edd4787399acb6736ce0ed13). The archive mines the Sungkawichai–Trakulthongchai proof via normalized power sums of degree up to 24, yielding a provisional height 258,276 for twelve moving speeds. Its larger claimed dyadic quantization constant requires a narrower witness-bank proof, so use the safe margins of [transfer 758](https://github.com/eliottcassidy2000/each-problem/commit/dcff0d0feacd50dd64d388240a44ba3cf96b46c3). We retain the signed labeling at the floor prime, which dramatically lowers the needed polynomial degrees. Input: the computational sieve-bank certificates reported by [Sungkawichai–Trakulthongchai v3](https://arxiv.org/html/2604.23906v3) and the strict last-lift proof from transfer 758. We do not rerun the published large sieve.

Let k=10 or12, q=k+1, V a primitive set of k distinct positive integer speeds, H=max V, and M(V)=max_t min_v ||tv||. Fix the following closed low windows:

    k=10: M ≤ 1/11 + 1/39000;
    k=12: M ≤ 1/13 + 1/65000.

The new conclusions are:

| k | Height forcing signed complementary pairs | Height forcing V=[1..k] |
|---|---:|---:|
| 10 | 2,254,864,204,869 | 27,667,838 |
| 12 | 86,558,521,119,399,112 | 8,038,652,081 |

These are sufficient bounds, not claimed sharp. The second column is a structural statement even in the near-tight window, where the physical signs of the original speeds need not be balanced mod q. The final column proves micro-gap emptiness in the stated height range conditional on precisely the reported sieve input. It is not an unbounded uniqueness theorem.

## 1. Pair labels come from q, not from the varying sieve primes

Transfer 758 proves that the folded residues of V mod q are complete: every class {r,−r}, 1≤r≤(q−1)/2, occurs exactly twice, with no zero. For every certified p not dividing the product of speeds, a single signed permutation aligns the row with the AP at both p and q, with independent common unit dilations. Denote the product of all such good primes by G. With P the product of the whole certified bank, the product of excluded distinct primes divides the speed product. Therefore

    G ≥ P / product(V) ≥ P/H^k.

Pair the two literal indices belonging to each folded q-residue. In each pair choose signs (once and for all, independently of p) so that the two signed integer speeds x,y have opposite residues mod q. Their sum S=x+y is a nonzero multiple of q: zero would mean that two distinct positive speeds have equal magnitude. For exact tightness the opposite-residue condition holds in the original orientations as well, since the two active sites at every time j/q must have opposite signs to prevent a strict improvement locally. In that special case we can take x,y positive.

Consider any good p. In the signed permutation placing the row in AP form at both primes, the literal pair necessarily occupies AP indices j,q−j, as those are exactly the folded mates modulo q after the common scaling. Because our chosen x,y already have opposite residues mod q, the two extra orientation signs used to place them in the AP must agree. Hence for a unit a_p (the inverse of the p-normalizing dilation) and a pair-specific sign e=±1,

    (x,y) ≡ e a_p (j,q−j) mod p,
    S ≡ e q a_p mod p.

In particular every one of the k/2 fixed signed pair sums has the same nonzero square modulo p. This uses the shared cross-prime labeling; independent unordered AP congruences do not supply the named pairing.

Therefore G divides S_r²−S_s² for every pair of pair indices. Each S has absolute value at most 2H, so |S_r²−S_s²|<4H² (nonzero pair sums). If

    P > 4 H^(k+2),

all pair squares agree as integers. Flip both signs in any negative-sum pair; all pairs now sum to a common positive C, divisible by q. Write C=qD, D a positive integer. The first height column is exactly the largest integer H satisfying the displayed conservative inequality. This is a quadratic, not a degree-24, elimination.

In the exact-tight case all original speeds are positive and pairs complement each other across C. In the near-tight case this is a signed statement. A direct constructive consequence is k/2−1 independent relation rows with exactly four nonzero entries ±1: subtract one pair-sum equation from every other. Their Euclidean Gram matrix is 2I+2J, determinant 2^(k/2−1)(k/2). Unlike a generic Hadamard estimate, their covolume is exact. This supplies a concrete named short-relation subspace in the height range, complementing [the peer's exact affine relation-lattice zonotope gap](https://github.com/eliottcassidy2000/each-problem/commit/20ababde599e3010f6a3c1c147b04252628e66f1). It does not by itself replace the unknown relation ranks of rows outside that range.

## 2. The second cage has degree k, with no q factor in its coefficient bound

For every good p and any fixed signed speed x, the relation above gives x≡jD mod p for some integer 1≤j≤k: C=qD≡e q a_p, so D≡e a_p. The pair sign cancels in the ratio. Consequently G divides the following literal integer:

    F_x = product_{j=1}^k (x−jD).

Crucially, if y is x's partner, then D=(x+y)/q. Therefore

    x−jD = ((q−j)x−jy)/q,
    |x−jD| ≤ ((q−j)|x|+j|y|)/q ≤ H.

This is why it is not necessary to pay an extra q in the height bound. Hence |F_x|≤H^k. If

    P > H^(2k),

then G>H^k and F_x=0. This condition at the numerical bounds in the last column also implies the quadratic condition (verified explicitly below).

Every oriented speed x is now jD for some j∈{1,…,k}, hence positive. Since the k original speeds have distinct magnitudes, all k labels appear exactly once. Primitivity forces D=1. Conversely [1..k] is tight, by the pigeonhole bound on 0,t,…,kt and time 1/q. This proves the stated finite-height classification and the exclusion of the entire stated positive micro-gap there.

The archive's earlier power-sum approach compared a 24-degree scale-elimination polynomial against the prime bank. Here the fixed q-pairs give a quadratic intermediate and then a degree-12 product of literal linear factors; no enumeration of billions of speed tuples is used. The quantization window used here is narrower than the historical 3/19058 claim, for the reasons documented in transfer 758.

## 3. A separate finite-group obstruction inside the exact complementary stratum

Suppose an exact-tight row in the first height range has common positive pair sum C=qD. Choose one speed x_i from each pair; at t=a/C both partners have opposite fractional parts. Write g_i=gcd(x_i,C). Residue completeness implies q∤g_i, so g_i divides D. The number of a in Z/C with ||a x_i/C||≤1/q is exactly 2D+g_i: after dividing through by g_i the cyclic image has C/g_i sites, and its closed danger arc contains 2(D/g_i)+1 sites, each with g_i preimages.

Thus if sum_i g_i < D, the union of the k/2 closed danger sets has size at most kD+sum_i g_i < qD=C. A grid point outside the union is a strict witness. Any tight complementary row must satisfy

    sum_{i=1}^{k/2} gcd(x_i,D) ≥ D.

This is an exact divisor-budget constraint, using only the paired row and not the entire ST sieve. In particular, if every representative is coprime to D, tightness forces D≤k/2. Primitivity alone does not imply pairwise coprimality with D; the inequality cannot settle the remaining stratum without controlling several large gcds. The natural follow-up is to combine this divisor budget with the adaptive relation-height fence, not to infer global AP uniqueness from it.

## 4. Archive breadth and replay

Three independent archive lenses:

- [Five-gap pair-read obstruction](https://github.com/eliottcassidy2000/math/commit/1e34c6148396d89a42a7067c6e3506b4629e135e): there even all unweighted pair sums and differences can miss the marked apex. Here the common residue label selects the pair before summing, an essential extra hypothesis.
- [Odd-radix antipodal stride](https://github.com/eliottcassidy2000/math/commit/0a1253d7ff653b2e89b4f2a27cdfae4c4792c571): two coprime rails read a sum and difference and force literal vanishing inside a bounded coefficient box. The present rail uses independent primes with a synchronized sign.
- [Fermat cyclotomic Vandermonde height gap](https://github.com/eliottcassidy2000/math/commit/45d6ceca48bd107c8e8d4c731301faa00e9b48ac): the product of all pair differences keeps exact integrality. Here a one-variable product of possible signed labels is sufficient after fixing the common sum; no claim about the number of Fermat primes follows.

Supporting lookup: [abstract-structures physical signed-line budget](https://github.com/eliottcassidy2000/abstract-structures/commit/8c3825bf30291ae75d84995eddd63b785cc198f7) separates signed read count from physical realization; [numerology 13/8 conic, Eulerian, checksum echo](https://github.com/eliottcassidy2000/numerology/commit/da8b53dfb4fe07175344b4576fb6b14ac0af1a09) records separate exact contexts (not an identity with this cage); [translations CRT matching information](https://github.com/eliottcassidy2000/translations/commit/2d8c70dde515c79281448a58472d4ccd66e613a9) warns that residue coincidence alone need not preserve named matching. The peer's actual affine volume gap motivates pricing the short relation rows by their Gram determinant rather than multiplying their individual lengths.

Exact replay: prime-bank arithmetic, signed pair normalization under independent CRT scalars, and closed-danger counts on complementary grids. The random modular replay is deterministic (fixed seed) and tests the local identity, not the published computational sieve itself.

```python
from math import isqrt,prod,gcd
from random import Random
rng=Random(759)
checks=0
for k,lo,hi,skip,want in [
    (10,127,467,set(),(2254864204869,27667838)),
    (12,167,733,{173},(86558521119399112,8038652081))]:
    q=k+1
    bank=[p for p in range(lo,hi+1) if p not in skip
          and all(p%d for d in range(2,isqrt(p)+1))]
    assert len(bank)==(61 if k==10 else 91)
    P=prod(bank)
    def cap(f):
        a,b=0,1
        while f(b)<P: b*=2
        while b-a>1:
            m=(a+b)//2
            if f(m)<P:a=m
            else:b=m
        return a
    c2,ck=cap(lambda H:4*H**(k+2)),cap(lambda H:H**(2*k))
    assert (c2,ck)==want and ck<=c2
    print(k,len(bank),c2,ck)
    # Independent common scalars in CRT; arbitrary signs and integer lifts.
    for _ in range(500):
        p=rng.choice(bank); a=rng.randrange(1,p); b=rng.randrange(1,q)
        row=[]
        for j in range(1,q):
            z=(a*j+p*((b*j-a*j)*pow(p,-1,q)%q))%(p*q)
            z+=rng.randrange(1,50)*p*q
            row.append(z*rng.choice((-1,1)))
        assert len({abs(x) for x in row})==k
        groups={}
        for x in row:
            r=x%q
            groups.setdefault(min(r,q-r),[]).append(x)
        sq=[]
        for r,(x,y) in groups.items():
            if (x+y)%q:y=-y
            C=x+y
            assert C%q==0 and C!=0
            sq.append(C*C%p)
            D=C//q
            assert D%p!=0
            assert prod(x-j*D for j in range(1,q))%p==0
            assert all(abs(x-j*D)<=max(abs(x),abs(y)) for j in range(1,q))
            checks+=1
        assert len(set(sq))==1
    for D in range(1,55):
        C=q*D
        for x in range(1,C):
            if gcd(x,q)>1:continue
            g=gcd(x,C)
            total=sum(min(a*x%C,(-a*x)%C)<=D for a in range(C))
            assert total==2*D+g
            checks+=1
print('local checks:',checks)
```

Replay output: 38,170 local checks passed.
