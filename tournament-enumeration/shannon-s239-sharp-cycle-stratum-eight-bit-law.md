# S239: exact first two strata of every odd cycle count and the eight-bit A000568 read

Proved extension of [THM-5098 / S239](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/precision/PROOF.md). This concerns the unlabelled tournament count, not individual Hamilton counts. Use Davis's odd-partition sum as in that source. For odd n, U_n=A000568(n)/2^((n-1)/2). For a partition lambda with odd r parts let G=sum pair gcds, z=prod j^m_j m_j!, z_odd=odd part of z. Its normalized summand is 2^delta/z_odd, delta=G-(r-1)/2-v2(z). Write L(r)=(r-1)^2/2-v2(r!). The archive proves delta>=L(r).

## 1. Every nonempty odd cycle stratum has EXACT valuation L(r)

For odd n>=r>=1 there is exactly one partition attaining the lower bound: (1^(r-1),n-r+1), including all ones if n=r. The valuation of the sum over this r is therefore L(r); its leading bit cannot cancel.

More strongly, for r>=3 remove that one partition. Every remaining partition has delta>=L(r)+v2(r-1). Equality holds precisely when the number s of non-one parts is two or three, all such parts distinct and pairwise coprime.

Proof. Let m=m_1. The exact gap is
    delta-L(r)=v2(r!)-v2(m!)+
       [sum_{i<j}(gcd(l_i,l_j)-1)-sum_{j>1}v2(m_j!)].
The square bracket is nonnegative and vanishes iff the non-one parts are distinct pairwise coprime: repeated length j>=3 contributes at least 2*binom(m_j,2), strictly greater than v2(m_j!) if m_j>=2. Any further noncoprime pair has positive excess. With m=r or r-1 the bracket is zero and r odd makes the factorial cost zero. In all other cases m<=r-2 and the factorial cost is >=v2(r-1); equality occurs exactly for m=r-2 or r-3, as r-2 is odd and r-3 even (for r=3 no smaller m exists). This proves both assertions.

Thus after subtracting the single minimal partition, the next bit of the r-stratum at level L(r)+v2(r-1) reads ONLY the parity of the number of admissible pair/triple non-one cores with total n-r+s. Even if that bit cancels, the first bit of the original stratum never does. This is an exact two-tier precision cutoff inside every r, not merely a global upper cutoff in r.

## 2. Explicit low-dimensional read for U_n mod 256

For odd n>=7 define T_g to be unordered distinct positive odd triples a<b<c with sum n and sorted pairwise gcds (1,1,g), g=1,3,5. Define B to be the number of unordered coprime pairs of distinct odd a,b>1 summing to n-3, plus the number of unordered pairwise coprime triples of distinct odd a,b,c>1 summing to n-2. Give all fractions their odd-denominator residues modulo 256. Then

    U_n = 1/n
          + sum_(g=1,3,5) 2^(g+1) sum_(T_g) 1/(abc)
          + sum_(x in {1,3,5,7}, y=n-2x>0, y!=x, e=x+2gcd(x,y)-2<8) 2^e/(x^2 y)
          + 128*[n=9]
          + 32/[3(n-4)] + 128 B                  (mod 256).

Proof. r>=7 vanish because L(7)=14. For distinct triples delta=G-1 even, so only G=3,5,7 survive. The possibility (1,3,3) at G=7 is impossible since two gcds divisible by 3 force the third divisible by 3. Therefore exactly T_1,T_3,T_5 occur. Repeated triples are as displayed by the source's repeated formula. Three equal parts x>=3 give delta=3x-2, and only x=3 survives, its odd denominator being odd and therefore term128. For r=5, L(5)=5, the single minimal partition contributes32/[3(n-4)]. The next tier lies at level 7, since v2(4)=2, and Section 1 gives precisely the two- and three-non-one core bank B. Every other partition vanishes. n=1,3,5 are intentionally excluded from this presentation; direct normalized values are 1,1,3 respectively (a(5)=12). Nothing here relies on finite verification.

The formula makes the first eight normalized bits computable with just O(n^2) triple/pair tests (rather than all five-part partitions). The r=5 bank first appears exactly at bit five; bit six has no fresh partition in that stratum; bit seven separates its core patterns. For general r the exact same phenomenon has a gap of v2(r-1), giving a dyadic staircase indexed by cycle count.

## Replay

Enumerated every odd partition of odd n<=61; 60,205 partitions, 496 nonempty odd cycle strata. For each lambda, computed G, odd part z and delta directly; compared unique leading and equality-tier classification. For n>=7 compared the displayed eight-bit formula to the total exact modular Davis sum. Zero failures. Minimal pseudocode for the integer checker:
```python
from math import gcd,factorial
from collections import Counter
def parts(n,lo=1):
    if n==0:yield ()
    for a in range(lo,n+1,2):
        for tail in parts(n-a,a):yield (a,)+tail
def v2(t):return (t&-t).bit_length()-1
for n in range(1,62,2):
    leading=Counter()
    for P in parts(n):
        r=len(P); C=Counter(P)
        G=sum(gcd(a,b) for i,a in enumerate(P) for b in P[i+1:])
        delta=G-(r-1)//2-sum(v2(factorial(m)) for m in C.values())
        L=(r-1)**2//2-v2(factorial(r))
        if delta==L:leading[r]+=1
        s=r-C[1]
        if s>=2:
            g=v2(r-1)
            assert delta>=L+g
            assert (delta==L+g)==(G==r*(r-1)//2 and s in (2,3))
    assert all(leading[r]==1 for r in range(1,n+1,2))
```
The formula replay uses modular inverses of the odd denominators in the displayed sum.

## Three archival lenses

- [March KPS S18n categories of size2/3](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f): an old numerical echo, not a claimed PSL(2,Z) identity. Here precisely two or three non-one parts appear at the next bit by a factorial valuation.
- [June S110 product-Mobius packet ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48967-L48983): pairwise coprimality is a named constraint, not a pooled mean.
- [October20 merged metagraph constraints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/merged_metagraph_constraints_session_20261020/README.md): distinguish reflected counts and other predicates; here strata retain actual cycle count rather than an unmarked scalar bit.
- [Peer Newton two-cycle kernel](https://github.com/eliottcassidy2000/each-problem/commit/5251ea686fdab9606429138cfefa12d2afab487f) reduces a within-sector precision cost; ours reduces the next shell in EVERY odd cycle sector before summation. Can a divisor/Newton method read the pair/triple core parity without O(n^2) tests?

No A000568 congruence here implies a Chan–Pak coverage claim.
