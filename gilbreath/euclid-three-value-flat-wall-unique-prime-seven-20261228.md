# Corpus 66 — Three-valued flat Gilbreath walls: the unique single-prime cycle obstruction is 7

This is a restricted inverse arithmetic theorem extending the [two-valued sparse-defect wheel veto](https://github.com/eliottcassidy2000/each-problem/commit/b913ab92f3d23ac5322afcc4a02631ebfc8ace12), not a proof for arbitrary prime gaps.

Let g_i be successive positive integer half gaps of a sequence of increasing primes. Consider the genuinely three-valued alphabet {c-d,c,c+d}, with c>d>0. Suppose the first absolute-difference row is identically d (thus the second row vanishes). The gaps necessarily alternate between the center c and one of the two extremes c±d; the side choice need not be periodic. This is a literal inverse of a flat elevated row, not merely its binary parity projection.

## 1. Exact single-prime cycle classification

Fix an odd prime p not dividing d; require all the prime labels under study to be >p. Normalize prime residues by 2d, and put a=c/d mod p. At a block beginning immediately before a central half gap, the normalized residue x must lie in S=F_p minus {0,-a}. Two-gap blocks have increments 2a±1. Hence continuing indefinitely is equivalent to the graph on S with directed edges x→x+2a±1 having a cycle. A walk in that graph gives an actually compatible residue sequence at every gap, including the intermediate central-gap prime.

**Theorem.** This graph is acyclic if and only if p=7 and a=2 or −2. The full alternating gap word in those two phases has at most **11 gaps** among consecutive primes all >7 (indeed any increasing primes, not necessarily consecutive). The bound is sharp for modular admissibility.

Proof: if either increment is zero, an allowed self-loop exists. Otherwise scale the two nonzero distinct increments to 1,b, with integer 2<=b<p. A positive word in 1,b summing to p yields a directed closed walk on the cyclic group; if its length <=(p−1)/2, translate it away from both forbidden residues. There are at most two forbidden translations per visited point, strictly fewer than p, so at least one translate survives.

For p>=5 and b neither 2 nor 2^(-1) mod p, there is such a short word. If b>(p+1)/2, take one b and p−b copies of 1. Otherwise 3<=b<=(p−1)/2. Write p=tb+u, 0<=u<b, t>=2. The word of t copies of b and u copies of 1 has length t+u <=(p−1)/2 exactly when u<=t(b−2)−1. Since u<=b−1 this holds for b>=4 or t>=3; the only leftover b=3,t=2 is p=7,u=1, which also satisfies it.

If b=2 or 2^(-1), swap the two generators and scale to 1,2. The unscaled equation (2a+1)=2(2a−1) gives a=3/2, smaller step 2, and the two deleted residues become 0 and −3/4. Interchanging generators gives the reflected version. If these holes are not consecutive around the unit circle, take a once-around cycle skipping each hole by a step of 2; all other steps are 1. If they are consecutive, no positive-step directed closed walk can cross the two-hole gap. Their separation is ±1 precisely at p=7 (3=4 or −4 modulo p), and the corresponding a=±2. At p=3 check a=0 (two surviving states toggled by the ±1 increments) or a=±1 (self-loops). This proves the classification at ALL odd primes, not a finite census.

For p=7,a=±2 the finer graph tracking whether the next gap is central or extreme has 2(p−1)=12 vertices and no directed cycle: any such cycle would give a cycle in the block graph. Hence its longest walk uses at most 11 edges. At a=2 start at normalized residue 2, next gap extreme, and take the normalized gap word

    1,2,3,2,3,2,3,2,3,2,1.

Every partial position is nonzero modulo 7, and all adjacent absolute differences are exactly 1. This attains 11; reflection handles a=-2.

The same phase is sharp even for *all-prime admissibility*: take d=165=3·5·11, c=330, multiply that normalized word by d, and reconstruct the ordinary full-gap positions using twice the partial sums. There are twelve input labels. At p=2,3,5,11 the entire partial-sum set is zero; mod 7 use the nonzero starting residue above; any prime >=13 cannot have all residues covered by twelve positions. Thus the prime tuple is admissible. Under Dickson's prime-tuples conjecture one can also realize it among consecutive primes: impose each omitted even-offset position composite via a distinct auxiliary prime greater than the whole span, choosing the initial prime residue by CRT. Desired offsets remain locally admissible; omitted odd offsets are even integers. This is conditional sharpness for actual consecutive primes, not a claimed discovery of such a constellation.

If p divides d, the normalization was intentionally excluded. When p does not divide c, every half gap equals c modulo p, and at most p−1 input prime residues can stay nonzero; if p divides both, the local filter contributes no restriction.

## 2. The special 3-wheel forces genuine periodicity

Unlike the higher-prime graphs, mod 3 gives periodicity on the actual values, not just on residues. Assume 3 does not divide d, so the three gap values are distinct mod 3.

- If a=0, S={1,2}. Every central step leaves the residue unchanged, while each extreme toggles between the two surviving residues. The extreme choices must alternate in sign, so the actual gap word has period four, up to a cut-open phase.
- If a=±1, S has one point and hence every interior two-gap block returns to that point. The unique choice of extreme has 2a±1=0. All interior blocks are identical (one possible incomplete or exceptional final block is harmless). Thus, after discarding at most three boundary gaps, there is an exact period-two run.

If 3 divides d but not c, any run above prime 3 has at most one gap, since two steps cover the three residues. Only 3 dividing both c and d escapes this first periodicity gate.

For a positive block with sum G, choose the least odd prime q not dividing G. It exists and q<=2G+1, since any prime divisor of 2G+1 is odd and does not divide G. R repeats yield R+1 endpoint primes in AP of difference 2G. If R>=q, one among j=1,...,q is divisible by q and strictly greater than q, impossible. Thus R<=q−1. With original gap cap H this gives the exact uniform length bounds:

    period two: N <= 2(q−1)+3,    G <= 2H;
    period four: N <= 4(q−1)+4,   G = 4c <= 4H.

The excess boundary terms allow cut-open phases and an incomplete final period. The least odd nondivisor of any such G is O(log(2H)), by the elementary prime-product/Chebyshev bound, as in the two-valued tariff. This extension genuinely allows three values at the original row, but requires first-difference flatness across the whole strip (not merely a flat deep row).

## 3. Exact replay and finite prime control

The short-cycle classification is proved above. A topological-sort replay checks all 6,079 normalized phases over odd primes through 251. A sieve through 5,000,000 contains 348,513 primes; 151,502 qualifying initial phase choices (all starting primes >7) were checked for exceptional ratio ±2 mod7 on actual successive half gaps. The maximum observed length is seven, attained at starting primes 3,484,213, 3,979,193, 4,640,989. For example 3,484,213 begins the half-gap strip 3,6,3,6,9,6,9, ending at 3,484,297. This is not a global seven-gap bound.

```python
from math import isqrt
from collections import deque
def prime(p):return p>=2 and all(p%q for q in range(2,isqrt(p)+1))
def cyclic(p,a):
    S=set(range(p))-{0,(-a)%p}
    A={x:[y for y in ((x+2*a+1)%p,(x+2*a-1)%p) if y in S] for x in S}
    cnt={x:0 for x in S}
    for v in A:
        for w in A[v]:cnt[w]+=1
    todo=deque(v for v in S if cnt[v]==0);seen=0
    while todo:
        v=todo.popleft();seen+=1
        for w in A[v]:
            cnt[w]-=1
            if cnt[w]==0:todo.append(w)
    return seen<len(S)
checks=0
for p in range(3,252,2):
    if not prime(p):continue
    for a in range(p):
        assert cyclic(p,a)==(not(p==7 and a in (2,5)))
        checks+=1
assert checks==6079
w=[1,2,3,2,3,2,3,2,3,2,1]
x=2
for g in w:
    x=(x+g)%7
    assert x
N=5_000_000
sieve=bytearray(N+1)
for p in range(2,isqrt(N)+1):
    if not sieve[p]:
        sieve[p*p:N+1:p]=bytes([1])*((N-p*p)//p+1)
ps=[p for p in range(2,N+1) if not sieve[p]]
assert len(ps)==348513
g=[(ps[i+1]-ps[i])//2 for i in range(1,len(ps)-1)]
best=0; examples=set(); checks=0
for i in range(len(g)-1):
    if ps[i+1]<=7:continue
    d=abs(g[i+1]-g[i])
    if not d or d%7==0:continue
    for t in (0,1):
        c=g[i+t]
        if c<=d or ((c-2*d)%7 and (c+2*d)%7):continue
        checks+=1;j=i
        while j<len(g) and (g[j]==c if (j-i)%2==t else abs(g[j]-c)==d):j+=1
        if j-i>best:best=j-i;examples=set()
        if j-i==best:examples.add(ps[i+1])
assert checks==151502 and best==7 and examples=={3484213,3979193,4640989}
```

## 4. Historical lenses and next test

- [Mod-three majority comparison reader](https://github.com/eliottcassidy2000/math/blob/fce2883f036f94cab3d491691c3e37b8cdeae797/research/gilbreath_third_difference_mod3_majority_two_modes_20261214.md) keeps actual signs. The three-valued first-row flatness makes the sign choice deterministic in the surviving mod-three block.
- [Periodic comparison-sign discriminant test](https://github.com/eliottcassidy2000/math/blob/38822fed9d8858ff752229e6019fd49965111af2/research/gilbreath_periodic_sign_flat_residue_discriminant_test.md) conditions on known periodic signs; here the sign word is initially arbitrary and the finite graph decides whether any periodic residue path can exist.
- [Sparse AP block defects](https://github.com/eliottcassidy2000/math/blob/50828161ba96dcd2a8447fd756fc0f3029fe166c/research/gilbreath-sparse-ap-block-defects-splitting-prime-obstruction.md) explains why a cumulative residue cannot be discarded; the two-hole cyclic graph keeps the literal phase.
- [Peer's fixed-span CRT adjacency theorem](https://github.com/eliottcassidy2000/each-problem/commit/35a550ad391798d05a736f25e12a83475e88cf32) reinforces the distinction between admissibility and actual prime adjacency. That distinction is why the 11-gap witness is only conditionally attainable by actual consecutive primes.

Next: allow isolated defects in the constant first difference, or add a fourth original value. In particular the unique local obstruction at 7 is not an impossibility result for the simultaneous prime-admissibility and deep-row problem. The distinguished Gilbreath wall remains open.
