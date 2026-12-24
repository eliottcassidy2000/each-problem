# S183: exact singleton/triangle component decoder and a four-rung clock-uniform lineage

2026-12-24. **Proved all-depth decoder, finite-exact complete five-level frontier, literal strong adjacency continuations.** [S183](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md) closes the actual 44 on the historic nontransitive named 18-vertex lineage: 1537279→4611841, with defect499420 and twenty native complements. These are archive results, not our new discovery.

**Explicit provenance correction:** The preceding rotation S182 note on the transitive-suffix classification independently rediscovered the already proved S183 [three-carry classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/other/PROOF.md) and [reversed-bit quantitative escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/induction/PROOF.md). The pinned historical proof includes arbitrary integral clock shifts and arbitrary bounded digit alphabets. No priority claim for that rediscovery.

## Exact all-size decoder: binary bits grouped into triangles

Use the S182 seven-coordinate signature (h,p,f,g,j,e,s), with ordered sums as in [the archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md).
Restrict each suffix SCC to a singleton or a directed triangle. Write S_b (b=0,1) for a singleton with b ports, C_k (k=0,1,2,3) for a directed triangle with k ports. Its cyclic automorphisms identify all choices with the same k. Their exact signatures are

```
S_b=(1,2,b,b,0,b,b)
C_k=(3,12,3k,3k,k(k−1),k,k).
```

For an ordered sum, p/h multiplies and f/h adds the next local f/H times the earlier p/h. Thus S_b is one binary bit b and C_k is a two-bit digit k. Each singleton consumes one place, each triangle two places, and reading from the low end yields q=f/h. If there are c triangles then h=3^c and f=3^c q. In particular the root mark does not determine the SCC decomposition, but given f and c the *entire possible component language* is obtained by tiling the bits of q with c dominoes and remaining monomers, where a domino's two-bit value is its port count. This is an exact reversible dictionary up to isomorphism of the marked SCCs, not just a count.

Terminal strongness requires the last component's port count nonzero. Let m=bitlength(q). The total bit width is m or m+1 only: a last zero high bit is possible in a terminal domino containing the highest 1. For width m all tilings are allowed, giving binom(m−c,c); for width m+1 the final domino is forced, giving binom(m−c,c−1). Thus the exact number of strong marked component words at f and c is

binom(m−c+1,c),  provided 3^c divides f, with out-of-range binomial interpreted as zero.

Every word has a literal strong realization with any nonempty outer prefix. Use the archived ordered-sum signature to obtain its actual joint defect. In particular this decoder is complete at arbitrarily large orders for the specified singleton/triangle SCC class, without guessing a size bound.

## A four-step extension from the archived common entry

Starting with B0=S1 S1 S1, H_s=−5+7·2^s, depth d requires f=7·3^d, c≤d, and the intercept c0=h−j is obtained by applying the digit maps to −5. Complete enumeration by the decoder yields:

```
depth   number of words of required slope   requested digit words realized
0       1                                   empty
1       4                                   4,2
2       7                                   22,42
3       13                                  422
4       20                                  4222
5       36                                  none
6       68                                  none
7       120                                 none
8       200                                 none
9       336                                 none
10      575                                 none
11      977                                 none
12      1730                                none
13      3135                                none
14      5496                                none
15      9318                                none
```

All hits (one component word per displayed digit word in this census):
```
root: S1 S1 S1 | 1,8,7,7,6,1,1
4: S1 S0 S1 S0 S1 | 1,32,21,21,12,1,1
2: S1 S1 C1 | 3,48,21,39,16,1,3
22: S1 S0 S1 C2 | 3,96,63,66,40,2,3
42: S1 S0 C1 S1 | 3,96,63,57,34,3,3
422: S1 S0 C1 C1 | 9,576,189,333,100,3,9
4222: C1 S1 S1 S1 S1 S0 S1 | 3,768,567,375,274,3,1
```

For **42→422→4222**, the successive exact affine lines are
```
42     −31+63·2^s
422    −91+189·2^s
4222   −271+567·2^s
```
with true j=34,100,274. (42 from 4 has 3(−11)+2=−31.) The separate 22 line is −37+63·2^s with j40. Thus two additional nontransitive continuations exist beyond the archived initial two-branch family.

These are physical adjacency constructions, not native Hamilton-complement schedules. The following keeps the outer prefix, root and old suffix names:
* 22: from S1 S1 C1, insert a nonport singleton between the two singleton ports and turn one more vertex of terminal C3 into a port. Terminal SCC always meets a port.
* 42: from S1 S0 S1 S0 S1, replace the middle S1 S0 pair by a C1 using one fresh vertex and the old edge of the pair; add the other two cycle arcs to the fresh vertex. Preserve old ports and all old edges.
* 422: replace the terminal singleton S1 in 42 by C1 on that vertex and two births, leaving the mark on the old singleton. During construction the old mark can remain terminal until the cycle closes; choose first fresh vertex beating the old terminal, then the second making the cycle. All earlier vertices beat both new ones.
* 4222: retain the one marked vertex z of the terminal triangle, first make it a singleton sink of the suffix by reversing its outgoing internal edge. Since z is marked, this protects strongness. Keep the other existing directed triangle, move it to the front by changing its external incidences, leave all five old remaining names (including z) plus one new singleton in the required S1 S1 S1 S1 S0 S1 order. Choose their port bits accordingly, leaving z last and marked throughout. Every suffix edit or birth with z still terminal is strong by S182's exact strongness criterion. All old names survive, although old arcs need not.

The absence of depth5 is an exact obstruction to any five-step shared-clock lineage **starting at this common entry within this SCC class**. It is sufficient to exclude an infinite such lineage; isolated deeper target checks are ancillary, not proof there are no deeper isolated targets forever. It imposes no restriction on stronger SCCs or changing prefix clocks/interfaces.

## Replay and completeness

```python
from math import comb
def join(a,b):
    h,p,f,g,j,e,s=a; H,P,F,G,J,E,S=b
    return (h*H,p*P,f*H+p*F,g*P+h*G,j*H+h*J+e*S+g*F,h*E,s*H)
def words(q,c):
    m=q.bit_length()
    def walk(i,k,L,word,sig):
        if i==L:
            if k==c: yield word,sig
            return
        if k>c or k+(L-i)//2<c: return
        for width in (1,2):
            if i+width>L or (width==2 and k==c): continue
            b=(q>>i)&((1<<width)-1)
            if i+width==L and b==0: continue
            x=(1,2,b,b,0,b,b) if width==1 else (3,12,3*b,3*b,b*(b-1),b,b)
            yield from walk(i+width,k+(width==2),L,word+[(width,b)],x if sig is None else join(sig,x))
    for L in (m,m+1): yield from walk(0,0,L,[],None)
targets={-5:""}
for d in range(16):
    f=7*3**d; count=0; hits=[]
    for c in range(d+1):
        q=f//3**c
        for w,a in words(q,c):
            assert a[2]==f
            count+=1
            if a[0]-a[4] in targets: hits.append((targets[a[0]-a[4]],w,a))
    print(d,count,hits)
    targets={3*x+digit:w+str(digit) for x,w in targets.items() for digit in (2,4)}
```

A separate unrestricted DFS over the six component symbols with prefix p≤f (necessary because terminal F≥1) agreed through depth5. All 16 decoder totals also matched the binomial formula. No reliance on the missing44 native menu or even on strongness of individual singleton blocks beyond terminal port.

## Three archive joins and peer input

* S176's exterior factorial tariff: actual component blocks have exact internal symmetry; here c triangles spend a multiplicative factor3 each and occupy two bit places rather than three.
* S169's cubic integer guard lattice: a two-bit digit has a physical three-vertex realization and carries a full joint response, much like retaining extra lattice directions instead of identifying the low-dimensional mask.
* S181's positive pair tariff: the difference between equal slopes in 22 and42 is exactly six joint units despite the same h=3 and p=96.
* Littlewood's [all-order mixed interaction floor](https://github.com/eliottcassidy2000/each-problem/commit/61d019e363eb5c47375c921f4355e159d1d56ad1) is the complementary obstruction: the slope decoder identifies a word of local pieces but their global joint products remain essential. Parmenides's weighted chord seam likewise requires the real block order, not merely the local budgets.

Next enlarge the SCC alphabet by the unique four-vertex strong tournament first, whose h,p and seven-coordinate port signatures must be computed separately. Seek actual depth5 carriers and avoid assuming addition of states establishes global recursive coverage. Neither arbitrary strong tournament range nor Chan–Pak has been resolved.
