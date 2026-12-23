# S174: binary palindrome phase coverage, robust residue repair, and physical decoder distance

December 23, 2026. Littlewood pass 39/5413, index 5188.

The archived [S174 7417 clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/counts7417/README.md) computes decimal order 2472 modulo prime 7417, trace weights w_r=10^r+10^(−r), and unrestricted-palindrome residue counts. Its [mirrored tournament encoding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md) uses digits 1 or 3 around a central 7 but does not prove a density or coverage statement for this thin binary family. Here exact all-phase subset coverage and adversarial locked-digit thresholds yield a finite repair/sieve guarantee and a uniform exponential equidistribution theorem for the *binary* family. A separate distance law retains the actual physical binary tape rather than just the modular spectrum.

## 1. The marked binary carrier

For M>=1 take palindrome d_M...d_1 7 d_1...d_M with d_r=1+2b_r, b_r∈{0,1}. Modulo q=7417 or q=3·7417=22251, multiplication by 10^(−M) is a bijection. Its residue is exactly

    7 + sum_(r=1)^M w_r + 2 sum_(r=1)^M b_r w_r.

The outside bits and fixed digits contribute a known additive constant and 2 is a unit. Therefore the possible normalized residues when a set of addresses is free are the translates of the subset sums of their w_r. The coefficient sequence has period h=2472 for both moduli because 10=1 mod3. Over 7417, w_(r+1236)=−w_r. Over 22251 the same shift is multiplication by c=14833, the unit with c=−1 mod7417 and c=1 mod3; indeed 10^1236=c and c²=1. This gives an exact half-period symmetry for all support-size, locked-bit and distance checks of consecutive phase windows. It is not an ordinary negation modulo the joint modulus.

## 2. Sharp all-phase coverage and tolerance of locked digits

For a phase a, let A(a,L) be the set of subset-sum residues from w_a,...,w_(a+L−1). A phase is considered covered once its set is the whole residue ring. Computed exactly by the finite recurrence A←A∪(A+w).

| modulus | exact histogram: first L at each of all 2472 phases | maximum (uniform L) |
|---|---|---:|
| 7417 | 16:1912; 17:512; 18:16; 19:12; 20:16; 21:4 | 21 |
| 22251 | 17:12; 18:2244; 19:180; 20:20; 21:14; 22:2 | 22 |

The hardest mod7417 phases are a=608,609,1844,1845; the hardest simultaneous mod3/7417 phases are a=1226,2462. Around the former, the trace zero at distance618 and opposite trace weights create the reflection seam. Around the latter, repeated equal trace coefficients straddle the inversion fixed exponent1236. This is an exact explanation of the paired/zero coefficients present in those hard windows, not a claim they are sufficient by themselves to deduce the histogram.

The ordinary palindrome begins at a=1: it first covers all 7417 residues at M=16 (33 digits), whereas simultaneous all mod3/7417 residues need M=18 (37 digits). The exact support counts at the previous stages are 7375 of 7417 and 22245 of 22251 respectively.

Now lock up to e digit pairs in the window arbitrarily (either 1 or3). All remaining free addresses still span all residues at the following **sharp universal lengths**:

| modulus | e=0 | e=1 | e=2 |
|---|---:|---:|---:|
| 7417 |21|22|24|
|22251|22|23|25|

The proof is the exact finite certificate below. The worst failing phase and locked positions at length one below these thresholds include:
- q=7417, L21,e1: a=607, lock position0; 8 residues missing.
- q=7417, L23,e2: a=607, lock positions2,20; 24 missing.
- q=22251, L22,e1: a=1223, lock position3; 4 missing.
- q=22251, L24,e2: a=1223, lock positions2,13; 16 missing.

Positions are zero-based within the window. Under half-period symmetry, the numbers of failure (phase, lock set) pairs at predecessor lengths are respectively14,5,22,10 in the first 1236 phases; double to get the full clock. Every set of exactly e locked positions is checked, which implies safety for fewer locks by fixing extra free bits arbitrarily. Monotone extension then establishes minimality from the preceding failing length. This proves a genuinely joint CRT repair: even after two locked choices, 25 consecutive mirrored pairs at any phase suffice for every simultaneous residue of 7417 and 3, and 24 do not. It does not establish primality or simultaneous coverage for other sieve primes.

## 3. Thin-family equidistribution under arbitrary outside digits

A block of L=22 unrestricted pairs has at least one assignment for every joint residue. Under fair independent bits, its distribution therefore dominates the uniform law multiplied by epsilon=22251/2^22. For e<=2 locked pairs per block, use L=25 and the uniform minorant epsilon=22251/2^25 (a block with k free pairs has atom mass at least 2^(−k)>=2^(−25)). The actual fixed-bit translations do not change the lower bound. Write each independent block law as epsilon U+(1−epsilon)Q, where convolution with Haar uniform U erases the prior law. Consequently after t such direct disjoint blocks,

    TV(law, U) ≤ (1−epsilon)^t.

This proves exponential joint equidistribution for the binary palindrome family as M grows, uniformly over fixed outside digits and up to two arbitrarily locked pairs per block. In particular the limiting fraction avoiding both 3 and 7417 is (2/3)(7416/7417). This is different from the inherited all-decimal-palindrome theorem. It is not normality of an individual digit string, nor a prime-infinitude result. It also preserves the mirrored tournament's complete profile and chosen reversal-fixed count, since every repaired word remains in the same constant-profile storage family.

## 4. Physical tape collision distances

Two bit words with identical normalized residue have a nonzero signed difference delta_r∈{−1,0,1}. Conversely every such signed difference can be realized by two binary words with exactly its support discrepancies. Thus the minimum Hamming distance within any nontrivial residue fiber, globally over all fibers, is the least support of a nonzero signed relation sum delta_r w_r=0 modq. Infinity means injective. The signed meet-in-the-middle calculation gives the following exact prefix distances:

| M | mod7417 | simultaneous mod22251 |
|---|---:|---:|
|1..10|infinity|infinity|
|11|6|infinity|
|12..14|5|7|
|15..16|5|5|
|17..20|4|4|
|21..617|3|3|
|618..1236|1|3|
|>=1237|1|2|

At M=21 the explicit relation w_7+w_19+w_21=2258+3149+2010=7417 is zero modulo7417, and also zero modulo3 since each normalized coefficient is 2 mod3. This is the first signed three-pair collision, confirmed by the exact prefix check. It consists of switching all three digits in the same direction.

Why the last three ranges are exact, not a long computation: the trace theorem gives w_r=0 mod7417 iff r=618 mod1236. For two distinct positive exponents a,b, w_a=w_b iff a=±b mod2472; w_a=−w_b iff a=1236±b mod2472. Thus there is no one- or two-coordinate collision through M=617; the first single-pair collision is M=618. Mod3, w_r is always2, so no single-pair collision is possible at any M in the joint register. A two-pair collision there requires opposite signs in the difference (the mod3 equation), then equal traces mod7417. The first such distinct exponents are 1235 and1237 (sum2472). Therefore joint distance remains3 from M=21 through1236 and equals2 forever after. The early profile-blind collision at M=11 mod7417 needs six pair flips; adding the mod3 register removes that entire prefix ambiguity, and the first joint collision at M=12 needs seven. They have distinct costs even though the common tournament profile forgets all these bits.

Known residue plus a received word with fewer than half the displayed minimum distance in errors recovers the original word uniquely, if the promise of the residue is correct. Ordinary residue alone is not enough once fibers collide. This is a physical binary counterpart of S171's query-versus-label distinction, not a claim of efficient decoding.

## 5. Exact verifier

This code uses Python integer bitsets of length q, not probabilistic testing. A left rotation by w in the cyclic q-address bank implements adding w to every support residue. It validates all 4,944 phase thresholds, all predecessor/attaining one- and two-erasure cases on half-periods, and minimum signed relation weights through M=21. No floating-point number participates in the discrete certificates.

```python
from itertools import combinations,product
from collections import Counter
H=2472
def weights(q):
    return [(pow(10,r,q)+pow(pow(10,-1,q),r,q))%q for r in range(H)]
def advance(x,w,q,F):
    return x|(((x<<w)|(x>>(q-w)))&F)
def cover(W,q,a,L,locked=()):
    F=(1<<q)-1; x=1
    for i in range(L):
        if i not in locked:
            x=advance(x,W[(a+i)%H],q,F)
    return x
def erasures(W,q,L,e):
    F=(1<<q)-1; bad=0
    for a in range(H//2):
        for locked in combinations(range(L),e):
            if cover(W,q,a,L,locked)!=F: bad+=1
    return bad
data=[
 (7417,{16:1912,17:512,18:16,19:12,20:16,21:4},[(22,1,14),(24,2,5)]),
 (22251,{17:12,18:2244,19:180,20:20,21:14,22:2},[(23,1,22),(25,2,10)])]
for q,expected,rs in data:
    W=weights(q); F=(1<<q)-1; hist=Counter()
    for a in range(H):
        x=1; L=0
        while x!=F:
            x=advance(x,W[(a+L)%H],q,F); L+=1
        hist[L]+=1
    assert hist==expected
    for L,e,bad in rs:
        assert erasures(W,q,L,e)==0
        assert erasures(W,q,L-1,e)==bad
def half_bank(W,q,lo,hi):
    # Best support size at each residue, plus smallest nonzero relation within half.
    B={}; z=1000
    for d in product((-1,0,1),repeat=hi-lo):
        k=sum(x!=0 for x in d); s=sum(x*W[i] for i,x in zip(range(lo,hi),d))%q
        B[s]=min(B.get(s,1000),k)
        if s==0 and k: z=min(z,k)
    return B,z
for q in (7417,22251):
    W=weights(q); distances=[]
    for M in range(1,22):
        t=1+M//2
        A,a=half_bank(W,q,1,t); B,b=half_bank(W,q,t,M+1)
        h=min([a,b]+[k+B[(-s)%q] for s,k in A.items() if s and (-s)%q in B])
        distances.append(h if h<1000 else None)
    expected=([None]*10+[6]+[5]*5+[4]*4+[3] if q==7417
              else [None]*11+[7]*3+[5]*2+[4]*4+[3])
    assert distances==expected
```

## 6. Archival and peer links

- S174's mirror anti-involution and trace clock specify real opposite and identical coefficients; the extra mod3 register retains an orientation of the previously collapsed opposite pair, rather than magically undoing all trace collisions.
- [S171's integer head tariff](https://github.com/eliottcassidy2000/each-problem/commit/d32f02508611499718bc6d8afcd4b37a6b13b9c4) prices read redundancy; the present 21→24 and 22→25 transition prices adversarially locked physical digits rather than binary query syndromes. [S173's outer-six sectors](https://github.com/eliottcassidy2000/each-problem/commit/d700fc46b7e5beb54c3ce566eb979206426ab6af) provide another example where identical coarse clocks hide different marked structures.
- S172's square-sum ear at25 is an independent arithmetic occurrence of the same cutoff; here 25 is the sharp two-lock repair length, not a graph degree or an inferred equivalence. Peer S5981's exact seven-adic flat middle has a marked lift direction; here the zero trace address at618 is totally blind for 7417 but visible on the added mod3 rail. Peer KPS S18's physical binary uniqueness at a singular ambient modulus is an especially close analogue of the signed relation distance, which is strictly stronger than raw ambient linear-algebra rank.
