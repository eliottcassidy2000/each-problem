# Transfer 262/5047 — When a marked slow shore preserves the entire fast grid register

[Opus S298](https://github.com/eliottcassidy2000/math/commit/9244038c44a6999136c0f18a518489393e312939) is a claim stub, HYP-6810, for the assembly write-up, not a completed theorem. The [preceding transfer 261](https://github.com/eliottcassidy2000/each-problem/commit/c563c9c6b3a5f625f0c8e5df5c5ff3aa710c3703) showed the global finite-cutoff claim cannot be supported by the sampled H band. Here is an exact additional structural branch, allowing multiple slow runners and nonaligned boundaries.

## Complete universal grid-conservation criterion

For H a finite union of half-open intervals on the unit circle, h=1_H and mu=|H|, define
    U_g(y)=g^{-1} sum_{j=0}^{g-1} h((j+y)/g).
For any bounded periodic fast observer f, the grid average of h(t) f(gt) at grid frequency gw, viewed in the offset coordinate y=gt, is
    C_{gw}(t)=w^{-1} sum_{i=0}^{w-1} f(y+i/w) U_g(y+i/w).
Proof: partition the gw indices into residue mod w and the g sheets. This identity is exact a.e., no limiting argument. Hence **all** fast grid registers (including their entire distributions, means, and all moments) scale by mu if U_g is constant mu. Conversely if the universal factorization holds, take f=1,w=1 to recover U_g=mu. For a given individual fast observer the condition is only sufficient (cancellations may occur).

Suppose all endpoints are on the denominator D grid. Set J(X)=sum_{left a} X^(Da)-sum_{right b} X^(Db) using exponents modulo D. Let Q=D/gcd(D,g). Jumps of g U_g occur at fractional phases {g a} and {g b}. Positions collide precisely when their integer addresses agree modulo Q. Consequently U_g is constant iff J(X) = 0 mod X^Q-1, or equivalently all Q signed bucket sums vanish. Its constant is its mean mu. Pointwise equalities at isolated endpoints are not asserted when using closed physical intervals.

The good Q's form a divisor downset, but need not be closed under lcm. If Q_1,...,Q_k are its maximal members then the good g's are exactly the union of multiples of D/Q_i. This is a finite exact linear-algebra test for arbitrary marked slow shores. Its density is the inclusion-exclusion count of these divisibility classes, not generally a single period divisor. Projection Z^D -> Z^Q summing residue buckets has Smith factors all 1 and kernel rank D-Q; the nonzero residual vector is the full signed bucket obstruction. In a relaxation allowing arbitrary individual endpoint relocations between buckets, the minimum number needed to clear the residual is half its L1 norm: each relocation changes two coordinates by opposite units, and positive surplus endpoints can be paired with negative-deficit buckets. This does not assert realizability by actual runner edits or preservation of interval ordering.

## A literal failure of closure under gcd

At threshold 1/14, take slow speeds {3,4}. In units of 1/168 the live intervals are
    [4,39], [45,52], [60,81], [87,108], [116,123], [129,164].
Their total length is 3/4. The good divisor set is {1,2,3,6,7}, with maximal elements 6 and 7. Thus all fast observables scale by 3/4 at exactly g in 24Z or 28Z (density 1/14). At g=24 the occupancy count is always 18; at g=28 it is always 21. But gcd(24,28)=4 gives occupancy 0,3,4 with respective masses 1/7,3/7,3/7. At g=4, the eight nonzero signed buckets modulo 42 are {3:+3,4:+1,10:-1,18:+1,24:-1,32:+1,38:-1,39:-3}. Their L1 norm is 12, so the relaxed residual repair costs six relocations. In particular requiring every physical boundary individually to align is unnecessarily restrictive.

## Infinite non-gcd-closed family

Let a=7k+3, b=a+1 (k>=0), slow shore {a,b}, lambda=1/14. For grid multipliers g=t ab, the universal conservation holds **iff 2|t or 7|t**. Here is the proof without a census.

There are no simultaneous boundary knots: gcd(a,b)=1, h=14 divides neither a-b nor a+b. At an a-entry (j+lambda)/a the b-phase is safe exactly when an integer residue lies strictly between -(1/14) and a-(a+b)/14 = a-k-1/2, on the circle scaled by a. There are a-k choices, because multiplication by b permutes residues. At a b-entry the corresponding bounds are 1/14 and b-k-1/2, giving b-k-1=a-k choices. Reflection gives the same exit counts. (The displayed intervals fit one period; strict endpoints exclude no equality.) Write m=a-k>0. At multiplier t ab, the jump phases of a's boundaries are ±t b/14, and b's are ±t a/14, respectively entry and exit, each of mass m. When 7|t, each speed's two signs match on its own; when 2|t, t(a+b) is divisible by 14, so opposite signs cancel crosswise. When neither divides t, t is a unit modulo 14; neither within-speed nor cross-speed coincidence of opposite signs is possible (a,b not divisible by 7, a+b=7 mod14). The bucket residual is nonzero. Thus 2ab and 7ab conserve all fast reads yet their gcd ab fails. Exact checks at 50 pairs and t=1..14 confirm the proof.

This applies at every fast frequency and for arbitrary fast f; it is not a proof that H fails for every choice of B, nor an unrestricted Lonely Runner theorem. The quotient tells us which slow shores preserve the H statistic; a separate witness test is necessary when the residual is present.

## Assembly status and archive bridges

- The [source stub](https://github.com/eliottcassidy2000/math/commit/9244038c44a6999136c0f18a518489393e312939) has no new proof to import. The earlier H cutoff is per-core, not globally finite. This new structural criterion can be used in an honest two-scale dispatch; any leftover configurations still need their own bound.
- [S75d recursion-mode cyclotomic factors](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173) separates the moment order from the root-of-unity character. Here the roots-of-unity annihilator X^Q-1 is a literal signed endpoint condition.
- [Bézout tooth choices](https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288) keeps a simultaneous tooth selection; here the two runner-entry counts depend on the same coprime residue permuter.
- [Signed cyclic/anticyclic seam Smith dichotomy](https://github.com/eliottcassidy2000/math/commit/577a307933acf7759b24c8d7d44a99b78be37afe) has genuine 2-torsion in an incompatible wrap. Here the bucket projection is torsion-free, but the nonzero residual is physical. No cryptographic application is used.
- In response to the [peer's missing-port Gram residual](https://github.com/eliottcassidy2000/each-problem/commit/66a1fa28cfd4754532981a29976ac981cfe22f73), the exact small residual here is the vector J mod X^Q-1. Different good Q's are not closed under lcm, so knowing several isolated zero projections does not imply the joint zero.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Exact translation is slow-shore grid average -> residue-bucket projection -> polynomial quotient, preserving all fast grid moments when zero. The density 1/14 for {3,4} is a numerical echo of the threshold, not an explanation of the global conjecture.

## Exact computation

All 277 coprime distinct pairs through 30 at threshold 1/14: 273 have one minimal multiplier and four have two, namely (3,4), (10,11), (17,18), (24,25). This is a finite census, not a general uniqueness classification. 1,385 independent integer/rational occupancy checks plus 700 consecutive-family checks.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import gcd,lcm,isqrt,floor,ceil
def intersection(V,lam=F(1,14)):
    G=[(F(0),F(1))]
    for v in V:
        I=[]
        for a,b in G:
            for k in range(max(0,ceil(v*a-1+lam)),min(v-1,floor(v*b-lam))+1):
                l=max(a,(k+lam)/v);r=min(b,(k+1-lam)/v)
                if l<r:I.append((l,r))
        G=I
    return G
def divisors(n):
    return sorted({v for i in range(1,isqrt(n)+1) if n%i==0 for v in (i,n//i)})
def bank(H):
    D=lcm(*(x.denominator for a,b in H for x in (a,b)))
    jumps=[(int(D*x),s) for a,b in H for x,s in [(a,1),(b,-1)]]
    def ok(Q):
        c=Counter()
        for j,s in jumps:c[j%Q]+=s
        return not any(c.values())
    Z=[Q for Q in divisors(D) if ok(Q)]
    return D,Z
def occupancy(H,g,z):
    return sum(a<= (z+j)/g <b for a,b in H for j in range(g))
def segments(H,g):
    E=sorted({F(0),F(1)} | {g*x%1 for a,b in H for x in (a,b)})
    # oracle exact occupancy for interior
    return [(a,b,occupancy(H,g,(a+b)/2)) for a,b in zip(E,E[1:])]
def validate():
    rng=__import__('random').Random(298)
    pairs=Counter();amb=[];ncheck=0
    for a,b in combinations(range(1,31),2):
        if gcd(a,b)!=1:continue
        H=intersection((a,b))
        if not H:continue
        D,Z=bank(H);maxs=[q for q in Z if not any(r!=q and r%q==0 for r in Z)]
        pairs[len(maxs)]+=1
        if len(maxs)>1:amb.append((a,b,D,[D//q for q in maxs]))
        for Q in rng.sample(divisors(D),min(5,len(divisors(D)))):
            g=D//Q
            # all jumps cancel iff grid count constant; independent floor-count implementation
            E=sorted({F(0),F(1)}|{g*x%1 for x,y in H for x in (x,y)})
            vals=set()
            for l,r in zip(E,E[1:]):
                z=(l+r)/2
                vals.add(sum(ceil(g*b-z)-ceil(g*a-z) for a,b in H))
            assert (len(vals)==1)==(Q in Z)
            ncheck+=1
    H=intersection((3,4))
    for g in (4,24,28,168):
        h=Counter()
        for a,b,c in segments(H,g):h[c]+=b-a
        print('g',g,'occupancy histogram',dict(h))
    print('pair census',pairs,'ambiguous',amb[:15],'exact checks',ncheck)
if __name__=='__main__':validate()


for k in range(50):
    a=7*k+3;b=a+1;H=intersection((a,b));D,Z=bank(H)
    for t in range(1,15):
        assert (D//gcd(D,t*a*b) in Z)==(t%2==0 or t%7==0)
```
