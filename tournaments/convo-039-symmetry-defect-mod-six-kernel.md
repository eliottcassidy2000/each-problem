# Corpus 39: complete mod-six classification of binary/ternary symmetry defects

Source coverage: convo.md passage 39, lines 20428–20770, bytes [514158,523585), SHA256 fad7d6b51ba74be41f097b8beb4a86d67c41db27c23886765f2c399a297d5a05. Entire passage read/hash verified. It contains the Ogg/Petersen 7,4,4 three-color defect census and Gilbreath's prime-gap inverse problem. This installment proves an unbounded extension of the former, not Gilbreath.

## Theorem

Take 2q+1 labeled triples, with a simultaneous cyclic rotation of each and an involution fixing one triple pointwise and interchanging the other triples in q named pairs, matching the three physical labels. Color with three colors, multiplicities N=(a,b,c), sum 6q+3. Let D3 count positions changing color under the simultaneous order-three rotation and D2 count positions changing under the involution. Then the *entire Pareto frontier* of (D3,D2) depends only on the residues of a,b,c mod 6. Every optimum can be attained on the residue core (at most 15 vertices), padded by monochromatic equal paired triples. The sorted residue triple determines exactly this table:

    residues     Pareto frontier
    (3,0,0)      (0,0)
    (2,1,0)      (2,0)
    (1,1,1)      (3,0)
    (5,4,0)      (2,2),(4,0)
    (5,3,1)      (2,2),(7,0)
    (4,4,1)      (3,4),(4,2),(6,0)
    (5,2,2)      (4,2),(6,0)
    (4,3,2)      (2,4),(4,0)
    (3,3,3)      (0,6),(4,2),(9,0)
    (5,5,5)      (4,4),(6,2),(11,0)

There are 36 ordered residue triples and ten classes up to color permutation. This is a result for the stated permutation/packet geometry only; packing five scalar packets is not the same as packing physical stars in the Petersen line graph.

## Proof with a finite transition certificate valid for all q

For a word w of length three, let t(w) be its count vector, d(w) its number of cyclic unequal neighboring pairs. A fixed triple contributes (t(w),d(w),0). Two matched words w,v contribute (t(w)+t(v),d(w)+d(v),2 Ham(w,v)). Enumerate the 27 words; for each of the 28 possible pair count vectors p, retain the Pareto-minimal defect pairs P(p). These are the only one-pair transitions needed. A same-color monochromatic pair contributes six copies of one color at zero defect.

Compute F(n) for sums 3,9,15 by starting with a fixed triple and adjoining one or two pairs. This gives R(r)=F(r) for all residue vectors r∈{0,...,5}³ summing to 3 mod6. For every r, every pair type p and every x∈R((r−p) mod6), every y∈P(p), the vector x+y is dominated by some element of R(r). The following complete certificate checks 3,551 such comparisons and reproduces the table. This is the finite Bellman inequality that closes the induction, rather than an extrapolation from a bounded census.

Upper bound: pad the residue-core witness using (n_i−r_i)/6 equal monochromatic pairs of color i. Lower bound: induct on q. Remove any one named pair from a coloring and apply the induction to the remaining multiplicities. The remaining defect is dominated by R((r−p) mod6), the removed pair by P(p); the certificate now shows the original defect is dominated by R(r). Fixed triple q=0 is exactly the initial table. Thus both directions hold.

```python
from collections import defaultdict
from itertools import product
def pareto(S):
    S=set(S)
    return sorted(x for x in S if not any(y!=x and all(a<=b for a,b in zip(y,x)) for y in S))
def plus(a,b): return tuple(x+y for x,y in zip(a,b))
W=[]
for w in product(range(3),repeat=3):
    W.append((w,tuple(w.count(i) for i in range(3)),sum(w[i]!=w[(i+1)%3] for i in range(3))))
F=defaultdict(list);P=defaultdict(list)
for w,c,d in W:
    F[c].append((d,0))
    for v,e,f in W: P[plus(c,e)].append((d+f,2*sum(x!=y for x,y in zip(w,v))))
F={k:pareto(v) for k,v in F.items()};P={k:pareto(v) for k,v in P.items()}
R={}
for q in range(3):
    R.update({k:v for k,v in F.items() if max(k)<6})
    G=defaultdict(list)
    for n,X in F.items():
        for p,Y in P.items():
            for x in X:
                for y in Y: G[plus(n,p)].append(plus(x,y))
    F={k:pareto(v) for k,v in G.items()}
assert len(R)==36
checks=0
for r,Z in R.items():
    for p,Y in P.items():
        s=tuple((a-b)%6 for a,b in zip(r,p))
        for x in R[s]:
            for y in Y:
                d=plus(x,y)
                assert any(all(a<=b for a,b in zip(z,d)) for z in Z)
                checks+=1
assert checks==3551
print({tuple(sorted(k,reverse=True)):v for k,v in R.items()})
```

## Exact multiplicities on the Ogg residue family, not just the original 450,450 labels

For multiplicities (1+6a,4+6b,4+6c), q=1+a+b+c, the counts attaining the three nondominated pairs (3,4),(4,2),(6,0) are respectively

    (24,12,18) · q!/(a! b! c!).

Here the scalar factor is integer: choose the one nonclean pair and arrange the remaining clean pairs by color. Proof: each nonclean pair costs at least two in D3+D2, and each of the three optimal defect totals is at most seven, so there are at most three nonclean pairs. Enumerate fixed word and ordered nonclean pairs of lengths b=0,1,2,3 with the same residue vector and indicated exact defects; there are precisely the three rows below. This proves not just existence of a padded optimum but the complete structure and number of *all* optima on this residue family.

    nonclean pairs    core counts    D3,D2     labeled multiplicity
    1                 1,4,4          3,4       24
    1                 1,4,4          4,2       12
    1                 1,4,4          6,0       18

Exact replay of the finite count:
```python
from collections import Counter
C=Counter();Q=Counter()
for w,c,d in W:
    C[c+(d,0)]+=1
    for v,e,f in W:
        h=2*sum(x!=y for x,y in zip(w,v))
        if d+f or h: Q[plus(c,e)+(d+f,h)]+=1
out={}
targets={(3,4),(4,2),(6,0)}
for b in range(4):
    for k,v in C.items():
        if tuple(x%6 for x in k[:3])==(1,4,4) and k[3:] in targets:
            out[(b,k)]=v
    D=Counter()
    for k,v in C.items():
        for p,w in Q.items():
            z=plus(k,p)
            if z[3]<=6 and z[4]<=4 and sum(z[3:])<=7: D[z]+=v*w
    C=D
assert out=={(1,(1,4,4,3,4)):24,(1,(1,4,4,4,2)):12,(1,(1,4,4,6,0)):18}
```

For the original 7,4,4, a=1,b=c=0 and q=2, giving 48,24,36, agreeing with a separate full weighted DP over all 450,450 colorings. Positive linear weights have the original exact breakpoints α/β=1,2 on this entire infinite residue family. The (5,5,5) residue gives the largest necessary rotational defect among reflection-preserving configurations: 11. The theorem gives an absolute saturation limit of 15 positions for three colors, independent of total number of paired triples. Detailed finite recurrence was additionally checked through q=16 on every admissible multiplicity and all allowed single-color six-additions, with no change.

## Mathematical bridges

- [Petersen F4 triality and Ogg](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/petersen_f4_triality_ogg_torsion_simple_group_alphabets_20261208.md) identifies the five scalar triples, and the single involution orbit decomposition supplies the fixed/pair model.
- [Petersen physical Hamilton/scalar packet separation](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/petersen_physical_hamilton_scalar_packet_separation_20261213.md) makes clear this count is for scalar packet incidence, not physical five-star tilings.
- [Cube missing cut/Ogg compression](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cube_ogg_torsion_cut_code_20261203/README.md) shows why unrestricted colorings and geometrically realized sign cuts have different feasible sets. The above classification does not impose that missing cut.
- [Abstract structures: change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) asks to preserve the actual fibers. The multiplicity factorial is precisely the fiber of free monochromatic padding after the marked defect is retained.
- The peer's [heterogeneous Walsh stabilizer equality geometry](https://github.com/eliottcassidy2000/each-problem/commit/3f00b616629df11808e457b368416f403b150f67) similarly derives sharp finite equality witnesses from a symmetry partition. Here the residue Bellman certificate makes the extent of the invariant defect explicit. Neither result establishes arbitrary mixed-cut nearSpan or global shtuka existence.

A next question is whether more than three colors or more than one simultaneously marked involution preserve a bounded exact residue core. The arithmetic prime adjacency and nonlinear Gilbreath inverse certificate in the passage remain separate open targets.
