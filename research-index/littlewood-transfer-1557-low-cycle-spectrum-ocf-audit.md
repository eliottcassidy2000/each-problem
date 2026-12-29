# Complete low-odd-cycle polynomial spectrum and safe OCF truncation

Historical source: [Opus May29 S7 Lean extension](https://github.com/eliottcassidy2000/math/commit/fba5cf2ee62d43d7e851127ce334785508826df9), in particular [Forbidden.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/Forbidden.lean), [H21.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/H21.lean), and [H63.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/H63.lean). The source openly identifies its unbuilt and conjectural axioms. This transfer gives a self-contained finite reduction proving the four H21 structural exclusions (without Busch's minimum-H theorem), computes a strictly larger exact all-order low-cycle spectrum, and exhibits why global truncated OCF and H≠63 are false as mathematical statements. This is an audit of the pinned historical snapshot, not a claim that later Lean files retain these issues.

Write I_T(x)=Σ α_k x^k for the independence polynomial of the conflict graph of distinct directed odd cycles modulo rotation. Grinberg–Stanley gives H(T)=I_T(2).

## 1. Correct sharp degree bound / safe truncation

If the tournament contains a disjoint odd-cycle packing of size k, every subset of that named packing contributes; hence α_j≥C(k,j) for every 0≤j≤k and

 H(T) ≥ Σ_{j=0}^k C(k,j) 2^j = 3^k.

It follows deg(I_T)≤floor(log_3 H(T)), with equality in the bound attained by the ordered sum of k directed triangles, whose polynomial is (1+x)^k and H=3^k. In particular H≤21 permits degree≤2; H≤63 permits degree≤3. This stronger elementary bound replaces the chain-only argument with the entire physical subpack lattice. It also gives the sharp general height threshold for truncating at α_r: it is always valid under H<3^{r+1}, and the boundary H=3^{r+1} already has counterexample.

Universal unconditioned truncation at r is false; its first possible failing order is precisely 3(r+1) because any disjoint packing of r+1 odd cycles needs that many sites. The ordered sum of r+1 directed triangles attains it. The omitted term in this example is 2^{r+1}, hence:
- Truncation at four first fails at n=15: actual H=243, truncated polynomial value211.
- Truncation at six first fails at n=21: actual H=2187, truncated polynomial value2059.

This applies to the unconditional axiom `ocf` in [OCF.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/OCF.lean) and `ocf_extended` in Forbidden.lean with their intended counting semantics. Their alphaCount is opaque, so the claim is not that we compiled an internal contradiction; the intended mathematical interpretations must be tied to the genuine full sum. The proposed replacement by conditional truncation with a cap hypothesis is correct but does not by itself derive that cap from small H. Use the full finite nonnegative OCF, or a separately proved lower bound from named subpacks, to supply the cap before truncating. Small-order empirical checks cannot justify the unrestricted axioms.

## 2. Complete polynomial alphabet when α₁≤11

For an arbitrary tournament the ordered strongly connected component decomposition makes I_T the product of the component polynomials. Singleton factors are one. From the classical Moon lower bound c_l≥s−l+1 in every strong component of order s>=3 (also [elementary rooted extension proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c88e332910572b0b76c2fa85173153e7f63f1d8)), its number of odd cycles is at least floor((s−1)^2/4). Therefore α₁≤11 excludes all strong components of order at least eight. All possible nontrivial component factors can be determined by a complete fixed-Hamilton-spine census of just orders 3 through 7. No triple packing is possible on these boards; factors have form 1+a x+b x².

The exact list of possible (a,b) with a≤11:
| a | b | strong fixed-spine charts by order |
|---:|---:|---|
| 1 | 0 | 3:1 |
| 2 | 0 | 4:5 |
| 4 | 0 | 5:18 |
| 5 | 0 | 5:11 |
| 6 | 0 | 5:13 |
| 6 | 1 | 6:17 |
| 7 | 0 | 5:8, 6:30 |
| 8 | 0 | 6:17 |
| 9 | 0 | 6:38 |
| 9 | 1 | 6:46 |
| 9 | 3 | 7:31 |
| 10 | 2 | 6:29, 7:58 |
| 11 | 0 | 6:46 |
| 11 | 1 | 6:18, 7:27 |

This is a complete list at ALL orders for this restriction: every listed factor has a concrete strong founder (witness chart outmasks below), and arbitrary products are realized by an ordinal sum. Imposing Σa≤11 on those products therefore gives precisely the entire low-odd-cycle polynomial alphabet. There are 152 distinct polynomials, with counts by α₁=0,...,11:

1, 1, 2, 2, 4, 5, 9, 11, 17, 23, 33, 44.

In particular all four simultaneous pairs specified in the source H21 structural axioms are absent: (10,0), (8,1), (6,2), (4,3). Indeed the finite product closure excludes those pairs *irrespective* of higher coefficients, since it includes all possible polynomials of those α₁ values. With the full OCF, H=21 implies α₃=0 by the sharp degree bound and α₁+2α₂=10; the remaining alternative (2,4) violates α₂≤C(2,2), and (0,5) is impossible. Thus the four source structural exclusions, and H≠21, are now derived by an explicit all-order reduction to a small complete census (not by an unsupported global axiom or by assuming a cutoff on the total number of vertices). This is a new low-cycle classification, not a claim to priority for the already established H21 result.

Founder witness out-neighbor masks:
```
1,0: 2,4,1
2,0: 2,4,9,3
4,0: 2,4,9,19,7
5,0: 18,4,9,19,6
6,0: 10,4,9,18,7
6,1: 2,4,9,19,39,15
7,0: 10,12,9,16,7
8,0: 14,12,8,16,39,15
9,0: 38,4,8,19,39,14
9,1: 10,4,9,18,39,15
9,3: 2,4,9,19,39,79,31
10,2: 18,4,9,19,38,15
11,0: 38,12,8,17,39,14
11,1: 10,12,9,16,39,15
```

### Replay

Enumerate charts with fixed ascending Hamilton spine (every tournament has a Hamilton path by insertion), bit one = forward for nonconsecutive chords in lex i,j order. Strong iff n−1 reaches all sites, since every site reaches n−1 along the spine. Count distinct cycles by DFS starting at their minimum label, not by distinct supports; two cycles on one support must retain multiplicity. Cut off DFS after finding 12 odd cycles; those boards cannot be in this alphabet.

```python
from collections import defaultdict
fac=defaultdict(set)
for n in range(3,8):
    E=[(i,j) for i in range(n) for j in range(i+2,n)]
    for b in range(1<<len(E)):
        A=[0]*n
        for i in range(n-1): A[i]|=1<<(i+1)
        for k,(i,j) in enumerate(E):
            if (b>>k)&1:A[i]|=1<<j
            else:A[j]|=1<<i
        R=1<<(n-1)
        while True:
            P=R
            for i in range(n):
                if (P>>i)&1:R|=A[i]
            if P==R:break
        if R!=(1<<n)-1:continue
        C=[]
        def walk(s,v,M,k):
            if len(C)>11:return
            if k>=3 and k%2 and ((A[v]>>s)&1):C.append(M)
            for w in range(s+1,n):
                if not ((M>>w)&1) and ((A[v]>>w)&1):
                    walk(s,w,M|(1<<w),k+1)
        for s in range(n):walk(s,s,1<<s,1)
        if len(C)>11:continue
        q=sum(not (x&y) for i,x in enumerate(C) for y in C[:i])
        fac[(len(C),q)].add(n)
def mult(p,q):
    r=[0]*(len(p)+len(q)-1)
    for i,x in enumerate(p):
        for j,y in enumerate(q):r[i+j]+=x*y
    while r[-1]==0:r.pop()
    return tuple(r)
D={(1,)}
for budget in range(12):
    for p in tuple(D):
        a=p[1] if len(p)>1 else 0
        if a==budget:
            for i,j in fac:
                if a+i<=11:D.add(mult(p,(1,i,j)))
print(sorted(fac),len(D))
assert not any(sum(c*2**i for i,c in enumerate(p))==21 for p in D)
```

## 3. Explicit genuine counterexamples to the historical H63 axiom and auxiliary count ceiling

The pinned H63 global axiom is false. Reuse the known 8-site H63 witness (also in [two-family reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018)) with adjacency outmasks (222,252,40,32,76,81,12,124). Direct subset DP gives H=63, and the above cycle enumeration gives (c3,c5,c7)=(8,17,6), total 31, with every odd cycle containing vertex five, so I=1+31x. The low-α alphabet above proves no H63 realization has α₁≤11, but the exhibited counterexample is already a complete refutation of the universal H63 axiom. It is the known H63 counterexample, not a new discovery.

The S7 submission summary / structural sketch also describes a supposedly trivial upper bound by 2^s on the number of oriented odd cycles contained in a component on s vertices. This confuses supports with cycles. Already at n=9 the explicitly strong circulant with connection set {1,5,6,7} mod 9 has (c3,c5,c7,c9)=(30,180,495,249), total 954>512. A support can carry many directed cycles. Even a weaker nine-site witness (106,28,25,368,161,70,150,303,119) gives 24+120+278+115=537>512. A valid elementary upper bound for oriented simple cycles is Σ_{odd l≥3} C(s,l)(l−1)! (indeed for tournaments one can divide each term by two because a cyclic orientation and its reversal cannot both occur). No bound on s follows from an upper cycle-count bound when equality to a small observed count is given; the needed reduction uses the LOWER Moon bound.

## Connections and scope

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). The peer's [sharp minimum odd-cycle width source](https://github.com/eliottcassidy2000/each-problem/commit/e08e486d27f4445982c1ec5c6c76b221695b6382) uses minimum-odd-cycle rigidity; here the same count lower bound yields a complete finite grammar for the low-cycle polynomials. The [rooted rotation normalization audit](https://github.com/eliottcassidy2000/proven-conjectures/commit/5747423e478cba3ba42606857b55f363d71a9728) explains why directed cycle counts must retain direction and quotient roots. The present result repairs the intended mathematics in the historical formalization; it does not claim a new Lean build, a soundness failure in later corrected files, or a general Chan–Pak proof.
