# Conversation chunk 44: odd Burnside sectors, exact arrival bits, and the five-cycle correction

Corpus segment 44, lines 18386–18878, includes the 7,4,4 triality/involution tradeoff, the affine triangular history 6→55→496 versus the marked square-sum 6,3,6 path, and the 2-adic valuation of the unlabeled tournament sequence. We extend the last calculation to **every odd cycle-count sector**, rather than repeating the existing even-order low-bit formulas.

Archive anchors:
* [THM-305: tournament count valuation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-305-two-adic-valuation-tournament-count.md).
* [Euclid's even-sector first two bits](https://github.com/eliottcassidy2000/math/blob/d7da35c98e42388ed07b1ef885d3fc1f9d61dd19/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md).
* [Nemenyi's four-bit factorization and fifth-cycle sector](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/nemenyi-a000568-four-bit-factorization-and-fifth-cycle-sector.md).
* [Our prior MRB, Gilbreath and binary rails](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-a000568-gilbreath-mrb-coherent-walsh-bank.md).
* The [peer Fano Hamming-code result](https://github.com/eliottcassidy2000/each-problem/commit/b6ccf46dd0663ef79b9b1068097f3ca01bd5135d) separates a marked local orbit from the aggregate count; our sector subtraction is similarly literal, not a reconstruction of a tournament from bits.

## Definition and theorem

For odd n let U(n)=A000568(n)/2^((n−1)/2), and let C_k(n) denote the contribution to U(n) from odd partitions with k parts, k odd. All expressions with odd denominators are evaluated in the 2-adic integers. Write

    a_k = (k−1)^2/2 − v₂((k−1)!),
    D_k = oddpart((k−1)!),
    Q(m) = # {1≤a<b<c odd: a+b+c=m, pairwise gcd=1}.

For every odd k≥3 and odd n>k, put L=n−k+1 and m=n−k+3. Then

    v₂(C_k(n)) = a_k,

    C_k(n)/2^a_k ≡ (D_k L)^(-1) + 2·1[k≡3 (mod 4)]·Q(m) (mod 4).

If k≡1 mod4 (thus k≥5), there is a third-bit refinement:

    C_k(n)/2^a_k ≡ (D_k L)^(-1) + 4·1[k≡5 (mod 8)]·Q(m) (mod 8).

Thus the first odd-sector arrival bit is always 1, in sharp contrast to the even sectors' totient tape. Once the known denominator phase is removed, the first available correction for k≡3 mod4 is the same coprime-triple tape shifted to n−k+3. For k≡5 mod8 it arrives one bit later; for k≡1 mod8 neither of these two bits detects it.

## Proof

An odd permutation with cycle lengths l₁,...,l_k fixes 2^e tournaments, where e=(n−k)/2+Σ_{i<j}gcd(l_i,l_j). Burnside's denominator is (∏l_i)(∏m_l!), with m_l the cycle multiplicities. After normalizing by 2^((n−1)/2), the contribution has valuation

    (k−1)^2/2 + J − Σ_l v₂(m_l!),
    J=Σ_{i<j}(gcd(l_i,l_j)−1).

Subtract a_k. The remaining valuation is J+v₂((k−1)!)-Σ v₂(m_l!). Since k is odd, v₂(k!)=v₂((k−1)!), and the multinomial coefficient is integral, so the factorial deficit is nonnegative.

If any nontrivial pair gcd occurs, J≥2. If all gcds equal 1, all parts other than 1 must be distinct. Let z denote the number of ones. Since n>k, z≤k−1. The relative valuation is then exactly v₂((k−1)!)-v₂(z!). At z=k−1 the unique partition is 1^(k−1), L, with normalized odd unit (D_k L)^(-1). Because k−1 is even, no smaller z attains valuation zero. This proves the first bit and valuation.

For relative valuation one, nontrivial gcd is impossible. If k≡1 mod4, v₂(k−1)≥2, so no nonleading partition qualifies. If k≡3 mod4, then v₂(k−1)=1; precisely z=k−2,k−3 qualify (for k=3 these are 1 and 0). All further z lose at least another two bits at k−3 when that index is positive. Those partitions are in bijection with unordered distinct pairwise-coprime odd triples summing to m: if a triple contains 1, keep its two other parts and add k−2 ones; otherwise keep the whole triple and add k−3 ones. Each contributes 2 modulo4, proving the formula.

For k≡1 mod4 consider relative valuation ≤2. If J≥4 the contribution vanishes. If J=2 with no repeated non-one length, the denominator deficit is ≥v₂(k−1)≥2, so total ≥4. If J=2 with a repeated non-one length, precisely two 3s are repeated and all other pair gcds are 1. The multiplicity factorial valuation is at most v₂((k−2)!)+1; hence the deficit is ≥v₂(k−1)−1≥1, giving total ≥3. Thus only J=0 can qualify. For k≡1 mod8, v₂(k−1)≥3, excluding all nonleading terms. For k≡5 mod8 it equals 2, so exactly z=k−2,k−3 contribute at relative valuation two. Each contributes 4 modulo8 and the same triple bijection applies. QED.

## Exact odd five-cycle contribution through the eighth bit

Set k=5: a_5=5, D_5=3. For all odd n≥7,

    C_5(n) ≡ 32/[3(n−4)] + 128 Q(n−2)  (mod 256).

This formula is the previous theorem multiplied by 32. Higher odd sectors k≥7 cannot contribute modulo256: a_7=14 and a_k increases. The full normalized residue modulo256 therefore needs only three sectors:

    U(n) ≡ 1/n + C_3(n) + 32/[3(n−4)] + 128Q(n−2) (mod 256).

The three-cycle sum remains an actual weighted gcd register, not reducible here to n modulo a single fixed modulus. This precisely identifies when the 5-cycle correction first enters and what lower geometry it reads.

## Finite exact replay

The full odd-partition Burnside and direct modular sector computations agree. A standalone sector replay over odd 3≤k≤21, k+2≤n≤65 visits 78,724 partitions over 265 parameter pairs and checks all the formulas above. A second five-sector replay over odd 7≤n≤201 visits 925,466 five-part partitions.

```python
from math import gcd, factorial
from itertools import combinations
def v2(x):
    return (x & -x).bit_length()-1
def oddpart(x):
    return x >> v2(x)
def parts(n,k,a=1):
    if k==0:
        if n==0: yield ()
        return
    for j in range(a,n//k+1,2):
        for tail in parts(n-j,k-1,j):
            yield (j,)+tail
def triple(m):
    return sum(a+b+c==m and gcd(a,b)==gcd(a,c)==gcd(b,c)==1
               for a,b,c in combinations(range(1,m,2),3))
def sector(n,k,precision):
    ans=0
    for P in parts(n,k):
        J=sum(gcd(a,b)-1 for a,b in combinations(P,2))
        fs=[factorial(P.count(a)) for a in set(P)]
        e=J+v2(factorial(k-1))-sum(v2(f) for f in fs)
        d=1
        for a in P: d=d*a%precision
        for f in fs: d=d*oddpart(f)%precision
        assert e>=0
        ans=(ans+pow(2,e,precision)*pow(d,-1,precision))%precision
    return ans
for k in range(3,22,2):
    for n in range(k+2,66,2):
        q=triple(n-k+3)
        u=sector(n,k,8)
        leader=pow(oddpart(factorial(k-1))*(n-k+1),-1,8)
        assert (u-leader-2*(k%4==3)*q)%4==0
        if k%4==1: assert (u-leader-4*(k%8==5)*q)%8==0
```

The replay validates arithmetic, while the valuation proof covers all orders and sectors.

## Transfer boundary

The segment's 6,55,496 triangular recurrence is a quadratic evaluation of 7·3^j; it is not a two-step ordinary Collatz numerator. Likewise, the peer's conditional accelerated inverse compiler separates actual inverse edges from forbidden 7 and 21, and the Fano repair result separates marked and unmarked objects. The present theorem extracts an exact sector rather than treating a raw A000568 bit as a physical Hamilton count. It reads a recursively shifted triple register, not a proof of unrestricted Chan–Pak, Gilbreath, or Collatz.
