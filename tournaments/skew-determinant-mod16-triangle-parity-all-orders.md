# S69 transfer: all-order mod-16 skew spectrum from triangle parity

The [S69 archive](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) proved that an even tournament skew matrix has odd Pfaffian. The later [THM-1455 packet](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65) established the fourth-coefficient mod-16 congruence for odd order by exhaustive five-site base and double counting. The following includes all even principal minor sizes and gives a direct symbolic proof, plus a sharp failure at modulus 32.

**Theorem.** For every even-order tournament T, with skew adjacency S (S_ij=1 if i→j, −1 if j→i) and c3 directed triangles,
    det S ≡ 1+8 c3(T) (mod 16).
For every order n, the coefficient of λ^(n−2r) in det(λI−S) is therefore
    binom(n,2r)+8 binom(n−3,2r−3)c3(T) (mod 16),
where the second term is zero when 2r<3. Odd-index coefficients vanish. In particular at odd n every even coefficient is congruent to the transitive value mod16: the binomial n−3 choose odd 2r−3 is even, by Pascal's identity or reduction of (1+z)^(n−3) modulo 2. This extends the archived fourth coefficient to every coefficient, with no census premise. At even n the entire correction is determined by a single parity bit.

## Matching proof

Number vertices 0,...,n−1. Let F be the set of flipped upper-triangular arcs relative to the forward transitive tournament (all upper entries +1). The transitive Pfaffian at any even order is 1 by expanding the first row, the alternating sum of an odd number of ones. By multilinearity,
    Pf(S)= Σ_{matchings M⊆F} (−2)^|M| ε(M),
where ε(M) is the sign of the selected oriented matching followed by the increasing unmatched vertices. Explicitly ε(M)=(-1)^(Σ_(i,j in M)(i+j+1)+cr(M)), with cr the number of interlaced endpoint-pairs i<k<j<l or k<i<l<j. This follows by removing selected pairs in order: removing a pair toggles a later single-pair position sign exactly when one removed endpoint lies between the later endpoints. Unselected vertices contribute their transitive Pfaffian 1. This proves a finite matching ledger at every binary precision: det mod 2^a needs only matching sizes <=a−2, because the odd Pfaffian square depends on Pf mod 2^(a−1).

Let m=|F|, s=number of flipped edges whose endpoints have the same parity, b=number of disjoint flipped edge pairs. The matching expansion gives Pf≡1+2u+4b (mod8) with u=2s−m. Squaring,
    det S ≡1+8 [ binom(u+1,2)+b ] (mod16).
Since binom(u+1,2)≡binom(m,2)+s (mod2), the bracket is s+Σ_i binom(d_F(i),2) mod2: all unordered distinct flipped pairs are either disjoint or share exactly one endpoint.

Write d_i for the actual outdegree, t_i=n−1−i for the transitive outdegree, Δ_i=d_i−t_i. If o_i counts flipped edges originally leaving i, then d_F(i)=Δ_i+2o_i. Thus binom(d_F(i),2)≡binom(Δ_i,2)+o_i (mod2), with Σo_i=m. Also m+s≡number of flips across the parity shores≡Σ_{i odd} Δ_i (mod2). The bracket is consequently
    Σ_i [binom(Δ_i,2)+iΔ_i] ≡ Σ_i [binom(d_i,2)−binom(t_i,2)] (mod2),
using n even, t_i≡1−i and ΣΔ_i=0. The right side is −c3(T), because each transitive triple has exactly one vertex beating both others and cyclic triples have none. This proves the determinant congruence. Summing over even principal minors counts each directed triangle in exactly binom(n−3,2r−3) of them and proves the coefficient statement.

## Sharp next-digit failure

At n=6 consider flipped-edge sets F={03,04} and F'={01,04,13}, relative to the same transitive board. They differ by reversing the single directed triangle 013, retaining every named score (3,4,3,3,2,0), hence the same four directed triangles. Their skew determinants are 1 and 49, respectively: equal modulo 16 but separated modulo 32. The obstruction is already in the signed matching ledger rather than the score register. At n=4 the determinant is exactly 1 or9 depending on triangle parity, so six is the smallest even order at which the score vector no longer fixes det mod32.

Exact replay over n=4,6 gave 64+32768=32832 boards and zero mod16 failures. At n=6 the determinant residues modulo32 have counts {1:15360,9:7680,17:5120,25:4608}. Replay:

```python
from itertools import combinations
from collections import Counter
from functools import lru_cache
for n in [4,6]:
    E=list(combinations(range(n),2));hist=Counter()
    for mask in range(1<<len(E)):
        S=[[0]*n for _ in range(n)];d=[0]*n
        for i,(u,v) in enumerate(E):
            S[u][v]=-1 if mask>>i&1 else 1
            S[v][u]=-S[u][v];d[u if S[u][v]>0 else v]+=1
        @lru_cache(None)
        def pf(I):
            if not I:return 1
            return sum((-1)**(j+1)*S[I[0]][I[j]]*pf(I[1:j]+I[j+1:]) for j in range(1,len(I)))
        P=pf(tuple(range(n)));det=P*P
        c3=n*(n-1)*(n-2)//6-sum(x*(x-1)//2 for x in d)
        assert det%16==1+8*(c3%2)
        hist[det%32]+=1
        if n==6 and mask in (12,73):print(mask,d,det)
    print(n,hist)
```

This extends the archive's parity-pure skew spectrum, not its unqualified walk-trace or Euler-characteristic extrapolations. The named matching ledger is a concrete analogue of the metagraph tilings and knot skein signature. It does not determine Hamilton counts or solve Chan–Pak.

**Archive normalization correction.** The S44 source defines F(T,x) over all n! permutations, not just directed Hamilton paths. Under that definition S69's claim that F(T,-1) is odd is false for every n>=2: each summand is ±1, so their sum has the parity of n!, and at even n reversal cancels the two signs exactly. At odd n reversal pairs equal signs. If the sum instead ranges only over genuinely directed Hamilton paths, the sign is constant and oddness is merely Rédei's ordinary parity theorem. These are two different statistics. See [S44's explicit definition](https://github.com/eliottcassidy2000/math/commit/2cc5574f2534af84577e5dad83189a2a6fb68f38).
