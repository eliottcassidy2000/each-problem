# Axiom audit: finite raw-cycle compiler for H=21, and explicit countermodels to truncation and H≠63

Transfer 1528: [Opus 2026-05-29 S7](https://github.com/eliottcassidy2000/math/commit/fba5cf2ee62d43d7e851127ce334785508826df9). The source is an unbuilt historical Lean extension with structural conjectures installed as axioms. We distinguish classical results, actual combinatorial definitions, finite validation and false unconditional statements. No new Lean kernel run is claimed.

## 1. Three explicit repairs

**Truncated OCF.** Both [OCF.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/OCF.lean) and [Forbidden.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/Forbidden.lean) state their four- and six-degree truncations unconditionally. On the ordinal concatenation of r cyclic triangles, the actual independence polynomial is (1+x)^r and H=3^r. At r=5, the degree-4 truncated expression is 243−32=211, not 243; at r=7 the degree-6 expression is 2187−128=2059, not 2187. These are exact counterexamples to the unconditional *mathematical* axioms. The opaque alphaCount in the historical Lean code hides this from a kernel unless linked to its intended definition. Repair the definition and assume the full finite OCF sum, or prove a truncation lemma with the actual packing cap. For small h one can derive the cap from the full nonnegative sum; one cannot derive it from a truncation assumption that already discards those terms.

**H=63.** [H63.lean](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/TournamentH7/H63.lean) declares the universal nonexistence axiom citing order≤7. This is false: the [eight-vertex single-feedback witness](https://github.com/eliottcassidy2000/each-problem/commit/787de6b12c5aa84565c5dd39c6ca6fde80ed83e7) has seven-spine word ABBAABB, raw odd-cycle count 31, no disjoint odd cycles, and H=1+2·31=63. Remove the universal axiom rather than validating it on a small database.

**Raw cycle upper bound.** The historical submission table also lists oddCyclesIn_upper with justification ≤2^|S|. If interpreted as the actual directed-cycle count, it is false: in the regular cyclic interval tournament on order nine with steps {1,2,3,4}, the counts at lengths 3,5,7,9 are 30,144,441,222, total 837>512. It is a strong board. A valid elementary upper bound is (1/2)Σ_{odd l≥3} binom(s,l)(l−1)!: on each support there are (l−1)! oriented cyclic orders and reversal pairs cannot both be directed in a tournament. This is distinct from counting only supports.

## 2. An exact all-order raw-cycle polynomial compiler
Every strong component S of size s≥3 has at least s−l+1 cycles of each length l≥3 by Moon's minimum-cycle theorem. Summing odd lengths gives ≥floor((s−1)²/4) odd cycles. Thus if the total raw odd-cycle count a=α₁ is at most A, every nonsingleton SCC has size at most the largest s with floor((s−1)²/4)≤A; there are also at most A nonsingleton SCCs. Singleton SCCs do not change the independence polynomial. Since odd cycles cannot cross SCC boundaries, the independence polynomial of a tournament is the product of the polynomials of its components.

Consequently to decide whether a proposed finite α-vector with α₁≤A can occur, it suffices to enumerate the finite strong tournaments of those bounded sizes, collect their independence polynomials, and close under multiplication with raw coefficient ≤A. This is an explicit primitive-recursive certificate compiler, not an assumption about all higher orders. For small Hamilton h, the full OCF gives α₁≤(h−1)/2, so this also decides membership in the Hamilton count spectrum (alternatively use the sharper Busch cutoff in transfer 1518). This is not a claim that every nonforbidden odd h is attained.

## 3. Close the four historical H21 structural axioms, using raw cycles rather than path counts
For A=10 the SCC bound gives s≤7. Because a seven-or-smaller board cannot contain three disjoint odd cycles, write its polynomial as 1+a x+b x². All of its disjoint odd-cycle pairs are pairs of disjoint triangles. Exact enumeration of fixed-spine strong boards through order seven gives the following complete list for a≤10 (multiplicities of labeled fixed-spine boards are not used in the closure):
```
s=3: (1,0)
s=4: (2,0)
s=5: (4,0),(5,0),(6,0),(7,0)
s=6: (6,1),(7,0),(8,0),(9,0),(9,1),(10,2)
s=7: (9,3),(10,2).
```
The underlying exact census, including some counts up to raw total 12, records triples (c3,c5,c7) followed by disjoint triangle pairs:
```
[{"n":5,"hist":[["3,1,0,0",18],["4,1,0,0",11],["4,2,0,0",13],["4,3,0,0",5],["5,2,0,0",3]]},{"n":6,"hist":[["4,2,0,1",17],["4,3,0,0",30],["4,4,0,0",17],["5,4,0,0",38],["5,4,0,1",46],["5,6,0,1",18],["6,4,0,2",29],["6,5,0,0",46],["6,6,0,0",50],["6,6,0,1",87],["6,6,0,2",33]]},{"n":7,"hist":[["5,3,1,3",31],["5,4,1,2",58],["5,5,1,1",27],["5,6,1,0",25]]}]
```
Every strong board has a Hamilton path by Camion/Rédei, so the fixed-spine enumeration is exhaustive up to relabeling. No Hamilton count DP is used in this census; count literal directed odd cycles with least vertex first, and disjoint triangle masks.

H=21 would imply no independent triple, because even its three constituent cycles, three pairs and triple would contribute at least 1+6+12+8=27. Thus α₁+2α₂=10, with the four surviving vectors (10,0),(8,1),(6,2),(4,3). None is in the single-SCC list. If there are two nontrivial components, each must have zero independent-pair count, otherwise it contributes a disjoint triple together with a cycle of the other component. Their polynomials are (1+a x)(1+b x), a,b in {1,2,4,5,6,7}. At x=2 their factors cannot multiply to 21 because 7 would require a=3. Three or more nontrivial SCCs already give an independent triple. Hence all four original structural axioms are true mathematical statements and admit this finite-core proof, with exact support and a complete size bound, not the source's extrapolation. This supplies an independent proof of H≠21 alongside transfer 1518.

Replay (Python; fixed Hamilton spine i→i+1, all other arcs variable; canonicalizing is unnecessary):
```python
from itertools import combinations
from math import isqrt
P=set()
for n in range(3,8):
    free=[(i,j) for i in range(n) for j in range(i+2,n)]
    for mask in range(1<<len(free)):
        a=[0]*n
        for i in range(n-1):a[i]|=1<<(i+1)
        for k,(i,j) in enumerate(free):
            if mask>>k&1:a[i]|=1<<j
            else:a[j]|=1<<i
        S=1<<(n-1)
        while True:
            R=S
            for i in range(n):
                if S>>i&1:R|=a[i]
            if R==S:break
            S=R
        if S!=(1<<n)-1:continue
        odd=[];tri=[]
        def visit(root,i,S,l):
            if l>=3 and l%2 and a[i]>>root&1:
                odd.append(S)
                if l==3:tri.append(S)
            R=a[i]&~S&~((1<<root)-1)
            while R:
                b=R&-R;R-=b
                visit(root,b.bit_length()-1,S|b,l+1)
        for root in range(n):visit(root,root,1<<root,1)
        if len(odd)<=10:
            P.add((n,len(odd),sum(not(x&y) for x,y in combinations(tri,2))))
assert P=={(3,1,0),(4,2,0),(5,4,0),(5,5,0),(5,6,0),(5,7,0),
           (6,6,1),(6,7,0),(6,8,0),(6,9,0),(6,9,1),(6,10,2),
           (7,9,3),(7,10,2)}
```

## 4. Scope
[The original known-issues file](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/KNOWN_ISSUES.md) already flags the truncation problem; the [submission table](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/SUBMISSION.md) lists conditional mathematical dependencies; [the original validation script](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean_axiom_validation_s7.py) only checked a finite n≤6 bank. These archive materials are historical, not silently altered. Our [connected-cycle union theorem](https://github.com/eliottcassidy2000/each-problem/commit/787de6b12c5aa84565c5dd39c6ca6fde80ed83e7) and [sharp odd-cycle rigidity](https://github.com/eliottcassidy2000/each-problem/commit/c359d279ef576c54a7c2a0e58b9438420e1bf93c) supply independent mathematical guards. No new Lean kernel theorem or general Chan–Pak result.
