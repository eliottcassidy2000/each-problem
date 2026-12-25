# S20cn corrected by one-even-cycle marked census: self-loop arc orbits through n=9

Chronological pass 58/5413, index 859/raw860. Read [THM-260 and its calculation outputs](https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918); this recovers the correction at 7, and computes 8/9 without enumerating all 2^(n choose 2) tournaments. The archive's general defect formula is already known in [tournament_theory_v2](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/03-artifacts/drafts/tournament_theory_v2.tex), and the later [S238b output](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/formula_pursuit_s238b.out) corrected the n=7 SL from 326 to 324. These are credited, not new discoveries.

## Three genuinely distinct counts

Let T_n be S20cn's count of arc-marked tournament isomorphism classes, SL_n the number of those whose flipped board is isomorphic to the original, and D_n=sum_{unlabeled boards U} number of PHYSICAL arcs e whose flip returns to U's class. Keep the arc names modulo Aut(U) only in SL. A self-flip isomorphism need not preserve the flipped pair e.

The flip involution Φ on transition orbits fixes precisely twin-marked pairs. If Φ(T,e) is in the same marked orbit, there is a permutation σ fixing e setwise and sending T to its flip. On an unordered-pair orbit the sign equations are consistent unless that orbit reverses endpoints, in which case one toggled arc is necessary. Every even vertex cycle creates exactly one reversing unordered-pair orbit, its antipodal pairs; odd cycles create none, and all between-cycle pairs return without swapping. Thus for ANY self-flip isomorphism σ there is exactly one even vertex cycle of length 2r, with the flipped edge in its antipodal-pair orbit. The rest are odd cycles. The marked-pair-preserving case requires r=1, and raising σ to the odd lcm of all its odd cycles leaves a transposition, so endpoints are twins. Conversely twin endpoints can be swapped. Hence all non-twin SL orbits come in two-element Φ pairs, even at orders where the old formula predicted odd parity.

Twin-marked orbits biject with a rooted tournament on n−1 vertices by contracting the twin pair; conversely expand its root to an oriented twin pair. Their exact count is R_(n−1)=Σ_{odd λ ⊢ n−1} 2^{p(λ)} f(λ)/z_λ, where z_λ is the permutation centralizer and f number of singleton cycles.

For comparison, the previously known D_n formula follows by counting labeled triples (T,e,σ) and dividing by n!: each physical self-flip arc per unlabeled board contributes exactly n! triples. For even cycle length 2r and odd partition λ of n−2r, put P=r+p(λ)+Σ_{c∈λ}gcd(2r,c). There are r bad-arc choices and 2^P solutions for each, since each pair orbit admits one free sign. Their contribution to D_n is 2^P/(2z_λ). This is NOT SL_n. The difference D_n−SL_n records automorphism compression among physical self-flips.

## Exact finite census by witness conjugacy, not by full tournament enumeration

For r>=2, fix a representative permutation of each type (2r,λ) with the even cycle first, and choose the one representative bad pair e={0,r}. Conjugating by the powers of that even cycle is transitive on its r antipodal pairs, so every possible non-twin marked self-flip is represented. Generate the 2^P solutions from the pair-orbit sign equations. Exclude twins (some r>=2 witnesses are also twin flips), canonically relabel with the oriented edge first, and globally deduplicate across templates. The remaining classes are precisely the non-twin SL orbits by the completeness proof above.

Actual JS exact-number enumeration (n<=9, at most 36 arc bits, so arithmetic rather than JS 32-bit XOR at n9) gives:

| n | twin marked | non-twin marked | SL | D (physical) |
|---:|---:|---:|---:|---:|
| 3 | 2 | 0 | 2 | 2 |
| 4 | 4 | 2 | 6 | 6 |
| 5 | 12 | 4 | 16 | 16 |
| 6 | 48 | 10 | 58 | 60 |
| 7 | 296 | 28 | 324 | 328 |
| 8 | 3040 | 112 | **3152** | 3160 |
| 9 | 54256 | 640 | **54896** | 54928 |

At n8, template types 4+3+1, 4+1^4, 6+1+1 and 8 add respectively 16,80,8,8 new canonical orbits (after all earlier types removed). There were 4208 non-twin candidates and 32 twin candidates. At n9 types 4+5, 4+3+1+1, 4+1^5, 6+3, 6+1^3, 8+1 add 4,64,524,12,20,16. There were 131968 non-twin candidates and 320 twin candidates. This is a complete witness cover with substantial duplication removed; no all-class census required. From the archived n8 gap 5966 we therefore get cross-multiplicity correction 2814; the original odd conjectured 3145 is seven short of the true 3152. n9 simple edge count is not obtained by this method alone.

## Reproducible algorithm (integer Python equivalent of executed JS)

```python
from itertools import combinations,permutations,product
from collections import defaultdict
def oddparts(n,m=None):
    if not n:
        yield []; return
    for a in range(min(n,m or n),0,-1):
        if a%2:
            for b in oddparts(n-a,a): yield [a]+b
def census(n):
    E=list(combinations(range(n),2)); pos={e:i for i,e in enumerate(E)}
    def ix(a,b): return pos[tuple(sorted((a,b)))]
    def arc(x,a,b): return ((x>>ix(a,b))&1)^(a>b)
    def canon(x,u,v):
        if not arc(x,u,v): u,v=v,u
        G=defaultdict(list)
        for i in range(n):
            if i in (u,v): continue
            G[(sum(arc(x,i,j) for j in range(n) if j!=i),arc(x,u,i),arc(x,v,i))].append(i)
        return min(sum(arc(x,p[i],p[j])<<k for k,(i,j) in enumerate(E))
                   for g in product(*(permutations(G[k]) for k in sorted(G)))
                   for p in [(u,v)+sum(g,())])
    S=set()
    for r in range(2,n//2+1):
        for a in oddparts(n-2*r):
            sig=[]; lo=0
            for k in [2*r]+a:
                sig += [lo+(i+1)%k for i in range(k)]; lo+=k
            e=ix(0,r); seen=set(); blocks=[]; base=0
            for k in range(len(E)):
                if k in seen:continue
                p=k; val=0; mask=0
                while True:
                    seen.add(p); mask |= 1<<p
                    if val:base|=1<<p
                    i,j=E[p]; q=ix(sig[i],sig[j])
                    val ^= (sig[i]>sig[j])^(q==e); p=q
                    if p==k:break
                assert val==0
                blocks.append(mask)
            for h in range(1<<len(blocks)):
                x=base
                for i,b in enumerate(blocks):
                    if h>>i&1:x^=b
                if all(arc(x,j,0)==arc(x,j,r) for j in range(n) if j not in (0,r)):continue
                S.add(canon(x,0,r))
    return len(S)
assert [census(n) for n in range(4,10)]==[2,4,10,28,112,640]
```

Three independent archive lenses, read at pinned d741deb8ef853868d39e14bfce04fc7b38378658: [central-sign parity quotient](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-3187-central-sign-parity-quotient-and-odd-observable-necessity.md) separates a fixed observable from a sign-sensitive lift; [endpoint-swap displacement parity](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-2554-translation-quotient-root-displacement-and-endpoint-swap-parity.md) separates the actual diagonal from a quotient fixed locus; [double Gewirtz stabilizer orbits](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/moore57-double-gewirtz-stabilizer-orbits-rank-157.md) measures the actual marked orbit rather than aut group cardinality alone. Peer [marked affine gain lift](https://github.com/eliottcassidy2000/each-problem/commit/2c217b0fe35cebb4013e5e80bd1e1d64e7c95889) likewise distinguishes a lifted orbit from its scalar count. No unrestricted Chan-Pak statement follows.
