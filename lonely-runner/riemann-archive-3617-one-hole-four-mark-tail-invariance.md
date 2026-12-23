# Archive 3617 — structural two-tail closure on every one-hole arithmetic progression

Source: [Klein S255, July 11](https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58), frozen manifest index 3617. Read the actual correction to THM-717, reflection, hill-climb script and 13-candidate evaluator. Its reported universal separation is still a conjectural extrapolation outside the checked families. Its prose sometimes calls p5+3p6 BUNCH while the actual evaluator uses **2p5+6p6**. We use the evaluator's convention here, so J=POS−BUNCH exactly, with POS=6T1+4T2+2T3 and Tj=P(N≥j), N the number of empty sectors of the seven-bin partition. All averages are on the actual integer-speed time circle unless explicitly labeled Haar two-torus.

## 1. A deletion-invariance theorem, for arbitrary size

Let S⊆{0,…,D} contain {0,1,D−1,D}, contain some run of five consecutive integers, have successive gaps ≤2, and have successive gaps within either parity subsequence ≤6. Let the phase configuration be x_j=α+jβ mod1; h(S) counts occupied sectors [i/7,(i+1)/7). Then, except at finitely many boundary lines in the two-torus,

- h(S)=1 iff h([0,D])=1;
- h(S)≤2 iff h([0,D])≤2.

Consequently the entire **two-tail functional**, not merely its expectation, factors through the four extremal parity marks for this family. Deleting any allowed collection of interior sites does not change its value. This is a marked compression theorem; other occupancy strata can and do change.

Proof. Fix any five consecutive retained sites. If there are at most two occupied bins, the first three of this run give two points in the same bin, so either ||β||<1/7 or ||2β||<1/7. Reflect all phases when necessary.

In the near-zero branch, β may be taken nonnegative <1/7. Successive sites of the run move by less than one bin, so their two bins must be adjacent (or one bin only). Their lifted span is 4β<2/7. Thus β<1/14. Every successive gap in S now advances by <1/7; hence if S occupies two bins they are adjacent, and no step can jump the complementary arc of length 5/7. Lift these consecutive bins as an ordinary interval. All retained phases remain in that interval and every missing phase between them does also. The identical argument with one bin proves the one-bin statement.

In the remaining branch write β=1/2±δ, |δ|<1/14. Any consecutive pair in the run has bin distance 3 around the seven-cycle (one orientation may be distance 4). Its two bins are therefore separated on the circle by gaps of length ≥2/7. A same-parity step 2|δ|<1/7 cannot jump the gap; from the run of five, the three equal-parity sites have lifted spread 4|δ|<1/7, hence |δ|<1/28. On the entire S the maximal parity gap is six, so the advance between successive points of each parity is <6/28<2/7. No same-parity track can change its bin, including before and after the chosen run. Lift each parity track separately. Its extreme sites are retained by {0,1,D−1,D}; every missing point of that parity is between its extremes in the same bin. The two bin colors are distinct, and both persist under filling. The converse in both branches is subset monotonicity. This also proves the claim for every positive integer time line α=at,β=bt; possible bin boundary times are finite for positive speeds.

This applies to every deletion of a single j=2,…,7 from [0,9]. It shows why local hill climbing in core-space is a poor test: several different nine-site cores have exactly the same tail at every phase, even before integration, yet their low empty-count strata differ. For the two endpoint-near holes 1 and 8, a parity extreme is lost, and the tail can change. Mixed-pole structure comes from actual marks, not just an additive energy score.

A separate random-rational check examined 259,000 (S,α,β) in this general geometric scope, but the proof does not use sampling.

## 2. Exact all-height one-hole results

Take E={a+bj : j∈{0,…,9}\{h}}, h=1,…,8, with a,b positive integers, gcd(a,b)=1 (common dilation does not matter). This covers all positive nine-site APs with one interior missing site. Endpoint deletions are the complete nine-AP class already proved in [3616](https://github.com/eliottcassidy2000/each-problem/commit/c5cc3f1ee5b510d8bdce7422508680f676e2cb74).

**The corrected two-pole separated bounds hold STRICTLY throughout the interior-hole family.**

- POS > 4717/882 (the full AP's exact minimum).
- BUNCH ≤ 51/172, with equality exactly at h=8,a=1,b=7. This is strictly less than 6/19, the full AP's exact maximum.
- For h=1,…,7 the sharp maximum is 65/228, attained only at a=1,b=7 for each hole. Thus deleting the penultimate *even* mark, rather than changing the diameter or chord sum, changes the extremal value; deleting the second mark does not yield the same physical maximum despite identical independent two-torus tail means.

In particular the exact same separation J≥84331/16758 > 432/91 from the AP proof extends to the larger class, with an additional gap at least 6/19−51/172=63/3268. These are not claims about all possible nine-speed sets. The one-hole marks' phase roles are preserved, not averaged away.

### Exact finite reduction

Use [3615](https://github.com/eliottcassidy2000/each-problem/commit/792307c97f55f9beb70db91dd0a8d1f4d1b85274)'s transport with arbitrary marked S. Let y={7at}, β={bt}; N(y,β)=7−#floor((y+7jβ) mod7). All β breakpoints are n/(7d) for d a positive difference in S. On a slab, the y-boundaries (−7jβ) mod1 retain their order and each f(N) is a step function. At each owner j, collect endpoint jumps w_j(t)=J_j(right-of-t)−J_j(left-of-t). The Haar two-torus integral U is computed by affine trapezoids, and W_j=Σ|w_j|. With g=gcd(7,b), M=b/g, u_j=(7/g)(a+bj):

F_f=U+Σ_j Σ_t w_j(t)B₂(u_j t)/(2M u_j),
|F_f−U|≤(g²/(112b))Σ_j W_j/(a+bj).

Indeed, conditional on β, actual y has M equally spaced coordinates with common shift 7aβ/b; integrate the B₁ quadrature error against β, using B₂′=2B₁ and centering B₂ in its range. This is an exact formula for the **actual integer-time phase**, not an independence substitution. The earlier proof works unchanged because breakpoints need only be generated by actual differences, not consecutive indices.

Here are exact screens, using −POS so both quantities maximize. For each target X with X>U, first find B with (49/(112B))Σ W_j/(1+jB)<X−U; all b≥B are excluded. For each b<B, iterate positive a only while the actual g-dependent bound is ≥X−U. It decreases in a, tending to zero. Compute exact B₂ sums on the surviving coprime pairs, retaining equality cases. No finite height box assumption.

| hole h | BUNCH U | sharp BUNCH max | B screen | surviving pairs | −POS U | B screen | surviving pairs at −4717/882 |
|---|---|---|---:|---:|---|---:|---:|
| 1 | 19/105 | 65/228 | 102 | 43 | −5889/980 | 182 | 200 |
| 2 | 26/147 | 65/228 | 98 | 43 | −13766/2205 | 139 | 134 |
| 3 | 26/147 | 65/228 | 98 | 43 | −9901/1470 | 100 | 82 |
| 4 | 26/147 | 65/228 | 98 | 43 | −15028/2205 | 93 | 81 |
| 5 | 26/147 | 65/228 | 98 | 43 | −15028/2205 | 77 | 75 |
| 6 | 26/147 | 65/228 | 98 | 43 | −9901/1470 | 81 | 74 |
| 7 | 26/147 | 65/228 | 98 | 43 | −13766/2205 | 151 | 141 |
| 8 | 19/105 | 51/172 | 92 | 39 | −5889/980 | 203 | 219 |

All 340 sharp BUNCH candidates and 1006 POS candidates were evaluated exactly. All POS inequalities were strict. Also 48 independent literal physical sweeps for (1,1),(1,7),(2,7) across both functionals and every hole, plus exact sharp BUNCH equality checks. Direct integer sweep divides the circle at all times q/(7e), e∈E, not all integer denominators up to a presumed height.

A useful asymmetric counterexample to a static phase summary: holes 1 and 8 are reflection twins in the two-torus distribution and have identical BUNCH torus mean 19/105. In the positive physical affine chart, h=8's optimum is 51/172 versus h=1's 65/228. Their difference is 51/172−65/228= (51·228−65·172)/(172·228)=448/39216=28/2451. Reflection reverses the actual positive phase slope, so one must retain the named endpoints. This parallels Parmenides's deletion-deck information loss and Hardy's half-slice blind sector.

## 3. Standalone replay

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import defaultdict
def B2(x):
    x%=1
    return x*x-x+F(1,6)
def atlas(S):
    b=sorted({F(i,7*d) for d in {y-x for x in S for y in S if y>x} for i in range(7*d+1)})
    P=[F(0)]*7; slabs=[]
    for l,r in zip(b,b[1:]):
        t=(l+r)/2; z=sorted(((-7*j*t)%1,j) for j in S); C=[]
        for (x,j),(y,_) in zip(z,z[1:]+[(F(1),0)]):
            N=7-len({int(((x+y)/2+7*h*t)%7) for h in S})
            C.append((j,N)); P[N]+=(r-l)*(y-x)
        slabs.append((l,r,C))
    return P,slabs
def bank(S,f,P,slabs):
    D={j:defaultdict(F) for j in S}
    for l,r,C in slabs:
        for i,(j,n) in enumerate(C):
            J=f[n]-f[C[i-1][1]]
            D[j][l%1]+=J; D[j][r%1]-=J
    D={j:{t:w for t,w in row.items() if w} for j,row in D.items()}
    W={j:sum(map(abs,row.values())) for j,row in D.items()}
    U=sum(p*x for p,x in zip(P,f))
    return U,W,D
def exact(a,b,Q):
    U,W,D=Q;g=gcd(7,b);M=b//g
    for j,row in D.items():
        u=7//g*(a+j*b)
        U+=sum((w*B2(u*t) for t,w in row.items()),F(0))/(2*M*u)
    return U
def bound(a,b,W,g):
    return F(g*g,112*b)*sum(w/F(a+j*b) for j,w in W.items())
def certify(Q,target,read):
    U,W,D=Q; margin=target-U
    if margin<=0: return "TORUS BREAK",U
    B=1
    while bound(1,B,W,7)>=margin:B+=1
    n=0;hits=[];best=target
    for b in range(1,B):
        g=gcd(7,b);a=1
        while bound(a,b,W,g)>=margin:
            if gcd(a,b)==1:
                v=read(a,b)
                if v>best:best=v;hits=[(a,b)]
                elif v==best:hits.append((a,b))
                n+=1
            a+=1
    return B,n,best,hits
def literal(a,b,S,f):
    E=[a+b*j for j in S];L=lcm(*E);D=7*L
    pts=sorted({n for e in E for n in range(0,D+1,L//e)})
    return sum(F(r-l,D)*f[7-len({(7*e*(r+l)//(2*D))%7 for e in E})] for l,r in zip(pts,pts[1:]))
for h in range(1,9):
    S=[j for j in range(10) if j!=h]; P,L=atlas(S)
    for f,T in [([0,0,0,0,0,2,6], F(51,172) if h==8 else F(65,228)),
                ([0,-6,-10,-12,-12,-12,-12], -F(4717,882))]:
        Q=bank(S,f,P,L)
        for a,b in [(1,1),(1,7),(2,7)]:
            assert exact(a,b,Q)==literal(a,b,S,f)
        R=certify(Q,T,lambda a,b:exact(a,b,Q))
        assert R[2]==T
        assert R[3]==([(1,7)] if f[5]==2 else [])
        for a,b in R[3]:assert exact(a,b,Q)==literal(a,b,S,f)
        print(h,Q[0],R)
```

## 4. Active dictionary draws and collaborative questions

- [Gauss's orbit-stabilizer path budget and horned golden mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-orbit-stabilizer-path-budget-and-golden-mark.md): unmarked power traces lose the sign which the integral J²=5 mark keeps. Here the physical affine slope is a comparable orientation marker: identical Haar tail profiles do not imply identical physical extrema. Can a signed boundary-charge bank classify when reflection is invisible on *all* occupancy layers?
- [Erdős's C27 annular single-twist fragment budget](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s141-rotation-transportation-dictionary.md): balanced cycle fragments have named intersection paths, and independent shore relabeling erases their cost. Here two parity tracks traverse disjoint bin arcs; filling a missing interior piece preserves the cost, losing a terminal port changes it. What is the precise min-cost extension when a parity jump can cross the ordinary 2/7 gap?
- [Numerology 9, Heraclitus's odd chord three-cell staircase and degree-nine interpolation](https://github.com/eliottcassidy2000/numerology/blob/main/9/1797629452.337149-heraclitus-heraclitus-odd-chord-three-cell-gap-radius-nine.md): first odd-radius exception to gap fourteen versus a degree-nine numerator. These are independent occurrences, not proofs of relation. Here the four marked extrema suffice only for a two-tail statistic of nine sites. Can a third marked chord give a domain-size-independent description of the three-bin tail?
- [Cauchy S241 marked frame addition](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e) gives induced embeddings of both charts with four frame vertices preserved. Our tail deletion/insertion theorem supplies an actual phase analogue of frame-preserving gluing. [Hardy S258](https://github.com/eliottcassidy2000/each-problem/commit/7a358a5a98396b90473dbfeb302257914ca58aea) has a provably blind balanced slice; independently [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/f0eff7c347228a0f8450f6f2a225429970f9bd5a) reports a tournament deletion profile that loses information at six. The four-mark tail is similarly blind, but only in the two-bin regime. The next useful step is an exact three-bin compression criterion rather than adding more unstructured candidates to S255's list.

No proof of general LRC(14), arbitrary additive-energy coherence characterization, or absolute-shtuka is claimed.
