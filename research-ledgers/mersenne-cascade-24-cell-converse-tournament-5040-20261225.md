# The Mersenne cascade, 24-cell embedding, and a 7! count
2026-12-25. Follow-up to [scalar quantizer and dyadic memory identities](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a). All probabilities are uniform scalar on a common normalized range, not measured attention errors.

## 1. All-depth rounding cascade is exact binary truncation
Let a=2^r-1 and q_a(x)=floor(ax+1/2). For b=2a+1, j in {0,...,b}, q_a(j/b)=floor(j/2). If j=2h, the argument to nearest rounding is h-h/b (distance <1/2), and for j=2h+1 it is h+(a-h)/b (<1/2). Consequently after k successive adjacent downward quantizations from c=2^(r+k)-1=m(a+1)-1, m=2^k, the output integer is floor(q_c(x)/m). The adjacent steps literally discard the low k bits. This is not direct quantization to a unless k=0 or a=1 (as a function up to null boundary sets).

The ith coarse threshold t=(2i+1)/(2a) is displaced by the cascade to u=(2m(i+1)-1)/(2c). Its signed shift is
     u-t=(m-1)(a-2i-1)/(2ac).
Displacements are strictly less than half a coarse cell, so disagreement intervals are disjoint. Since sum_{i=0}^{a-1}|a-2i-1|=(a²-1)/2, total disagreement is
     P(cascade != direct-from-real)=(m-1)(a²-1)/(4ac).
For fixed k as r grows this approaches (1-2^-k)/4 from below. k=1 gives 1/8; k=2 gives 3/16; k=3 gives 7/32. Letting k grow at fixed r it approaches (a-1)/(4a), and away from limiting cut points the output approaches floor((a+1)x), a true binary prefix. Thus a repeated rounding rule converges to a different read from the original nearest quantizer.

Bypass the intermediate depths and round the finest reconstruction directly to a. The earlier theorem gives error (a²-g²)/(4ac) with g=gcd(a,c)=2^gcd(r,k)-1. For fixed k this tends to 2^-k/4. In particular the bypass can be exact when r divides k, even while the cascade has a positive error.
- r=2,k=2: 3→7→15, bypass exact, cascade error 2/15.
- r=3,k=2: 7→15→31, bypass 12/217, cascade 36/217, mutual disagreement 4/31.
- r=3,k=3: 7→15→31→63, bypass exact, cascade 4/21.
This exposes a genuine path-dependence of the bit-depth diagram, not a Collatz orbit. The finest quantizer retains all bits needed for the bypass.

For a comparison of cascade versus bypass, on the fine transition grid their threshold indices are respectively m(i+1) and ceil(c(2i+1)/(2a)). Their difference is m/2-ceil((m-1)(2i+1)/(2a)). Thus their disagreement equals the sum of absolute index differences divided by c: each interval is disjoint (both thresholds stay within half a coarse cell). For k=2 this specializes to
     2 floor(a/3+1/2)/(4a+3),
since the shift is +1,0,-1 on the three outer/middle strips. The large-r limit is 1/6. General fixed k limit is (m-2)/(4(m-1)) by uniform distribution and the average of |m/2-j|, 1<=j<=m-1. 1/6 and 3/16 here are exact asymptotic cutoffs, not unexplained constants.

Replay: 57,246 named coarse threshold checks over r=1..12,k=1..7 by exact integer arithmetic; all cascade and k=2 difference formula checks passed.

## 2. A literal 24-cell model of the Q3/Q4 staircase
In the standard unit-radius 24-cell chart take A={±e_i: i=0,1,2,3}, B={(±1,±1,±1,±1)/2}. 8 axis vertices and 16 half-sign vertices. In this chart a cross pair is an edge precisely when its dot product is 1/2, equivalently the sign of coordinate i in B agrees with the axis sign. The cross graph has 8*8=64 edges. The half-sign cube itself has 32 unit-distance edges; no axis-axis pair has unit distance. The 24-cell choice is unique in this particular powers-of-two axis/half-sign construction: 2^r=2(r+1) only at r=3, giving 8+16=24. It is a four-dimensional regular polytope, not one of the five 3D Platonic solids.

The scalar rounding forest from the previous paper has coarse labels 0..7 and fine labels 0..15. Its neighbor lists are
     [0,1]; [1,2,3]; [3,4,5]; [5,6,7];
     [8,9,10]; [10,11,12]; [12,13,14]; [14,15].
Label axis code 2i+s by axis i and sign bit s, and half-sign by the 4-bit word v. Assign coarse codes [0,2,4,6,7,5,3,1] and fine codes [0,4,1,8,2,3,5,6,9,10,12,13,7,14,11,15]. Every one of the 22 quantizer edges has matching coordinate sign, so is a real 24-cell edge. This is an injective spanning subgraph, not an induced subgraph. Reversing both scalar indices gives antipodal points: coarse code flips sign, fine code complements all four bits. The two quantizer trees are exchanged by antipodal reflection. The usual binary fine code j and usual reflected Gray code j XOR (j>>1) both fail to embed with any coarse-axis assignment; no coarse neighbor list can use coordinate 0 (it varies in each list). A nontrivial relabeling is necessary.

## 3. An exact 7! count, not just a numerical match
Fix the above coarse order. Require fine reflection j↔15-j to be antipodal. The lower half has eight fine labels using exactly one element of each of eight antipodal 4-bit pairs. Five of these labels meet just one coarse axis: every antipodal pair has precisely one sign choice satisfying that axis. The three shared labels j=1,3,5 meet consecutive pairs of axes; each requires equality of the indicated signed coordinates. Each allows 4 of the 8 antipodal pairs. Each pair of restrictions has intersection 2, and all three have intersection 1: in the quotient by global bit complement, adjacent-coordinate differences on a four-coordinate path are three independent bits.

The number of distinct pair choices for the three named shared labels is therefore 
     4^3 - 3(2*4) + 2 = 42,
subtracting the three pair collisions and restoring twice the triple collision. Then the five singleton labels take the five remaining pairs in 5! orders. No further sign choices survive. Exact number of antipodal embeddings for fixed coarse order is
     42*5! = 5040 = 7!.
This is the user's first-42 scale and 3-to-5 register in one literal counting law: the three constrained and five free reads form the eight-label half. It is not a proof of Pollock or a Fermat cutoff.

If coarse axis/sign assignment also varies, first half can permute four axes (4!) and choose each sign (2^4), and the antipodal second half is forced. Each such choice has the same count by signed-coordinate conjugacy. Total 384*5040=1,935,360. Relative to this fixed two-shore model, signed coordinate permutations act freely on labeled embeddings, so the quotient has 5040 classes.

## 4. The 64 edges are a converse-equivariant K4 tournament carrier
For six labeled tournament arc bits x0,...,x5 in order 01,02,03,12,13,23, define axis m=(x1 XOR x0)+2(x2 XOR x0), and half-sign v=x0+2x3+4x4+8x5. Select the edge whose axis sign equals bit m of v. This is a bijection from the 64 labeled tournaments to the 64 cross edges: m and v recover all six bits. Global converse complements all six bits, leaves m fixed and complements v, hence sends the edge to its antipode. This is an explicit Boolean dictionary, depending on the chosen arc order, not an S4-equivariant isomorphism of tournament metagraphs.

For the concrete 22-edge forest embedding above, the score-type counts are 6 transitive (0123), 8 strong (1122), 4 cyclic triangle with source (1113), 4 cyclic triangle with sink (0222). The counts depend on the fine labeling, not the forest alone. Exact census of all 5040 fixed-coarse embeddings yields 34 distinct score profiles; the transitive count ranges 0..14 (even), strong 2..14 (even), source and sink counts agree from 1 to 7. Example with zero transitive occurs six times with profile (0,8,7,7). The 22-edge embedding can therefore select all four types or avoid the transitive class entirely. An antipodal match is stronger than a bare 24 coincidence but does not assert a canonical tournament geometry.

## 5. 105/210 as a marked pairing clock
The common half-offset grid of Q3/Q4 has 210 equal microcells. Mod 7 and mod 15 identify 105 root labels (CRT). There are 105 perfect matchings on eight named sites: choose the partner of site 0 in 7 ways, then match remaining six in 5*3=15 ways. Thus each root label can be bijected to the matching by that explicit recursive mark, and the 210 microcells are two sheets. Translation by 105 preserves residues mod7 and mod15 and changes the sheet, matching the two halves of the centered grid. Reflection x→209−x both reverses the two label orders and exchanges sheets. This is a literal enumerative bijection once residual matchings have a fixed order; it does not preserve nearest-rounding edges by default. 105=T14; 210=T20=C(21,2)=C(10,4). 35=C(7,3),21=C(7,2),56=C(8,3); 48=2*24. Those additional equalities are useful candidate carriers, not automatic implications.

## Reproducible finite checks
```python
from math import gcd
checks=0
for r in range(1,13):
    a=2**r-1
    for k in range(1,8):
        m=2**k; c=m*(a+1)-1; direct=cascade=mutual=0
        for i in range(a):
            n=2*i+1; l=m*(i+1); j=(c*n+2*a-1)//(2*a)
            direct+=abs((2*j-1)*a-n*c)
            cascade+=abs((2*l-1)*a-n*c)
            mutual+=abs(j-l); checks+=1
        assert 2*direct==a*a-gcd(a,c)**2
        assert 2*cascade==(m-1)*(a*a-1)
        if k==2: assert mutual==2*((2*a+3)//6)
assert checks==57246
N=[[0,1],[1,2,3],[3,4,5],[5,6,7],[8,9,10],[10,11,12],[12,13,14],[14,15]]
coarse=[0,2,4,6,7,5,3,1]
fine=[0,4,1,8,2,3,5,6,9,10,12,13,7,14,11,15]
assert len(set(fine))==16
assert all(fine[15-j]==15-fine[j] for j in range(16))
assert all(((fine[j]>>(coarse[i]//2))&1)==coarse[i]%2 for i in range(8) for j in N[i])
from collections import Counter
profile=Counter(); arcs=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
def typ(i,v):
    m=coarse[i]//2; x=v&1
    bits=[x,x^(m&1),x^(m>>1),(v>>1)&1,(v>>2)&1,(v>>3)&1]
    s=[0]*4
    for (a,b),z in zip(arcs,bits):s[a if z else b]+=1
    return tuple(sorted(s))
def visit(j,used,t,s,o):
    if j==8:
        profile[(2*t,2*s,o,o)]+=1;return
    for v in range(16):
        p=min(v,15-v)
        if p in used:continue
        I=[i for i in range(4) if j in N[i]]
        if not all((v>>(coarse[i]//2))&1==coarse[i]%2 for i in I):continue
        ts=[typ(i,v) for i in I]
        nt=ts.count((0,1,2,3));ns=ts.count((1,1,2,2))
        visit(j+1,used|{p},t+nt,s+ns,o+len(ts)-nt-ns)
visit(0,set(),0,0,0)
assert sum(profile.values())==5040
assert len(profile)==34 and profile[(0,8,7,7)]==6
```

Archive lenses: [rank-five 24-cell/tesseract orientation](https://github.com/eliottcassidy2000/math/commit/8d1f8f91bf1c5840b9035b524f4cbafea7fcb4cc) keeps actual coordinate flags rather than a count; here the named sign condition yields explicit injective edge placements. [Gray-code Pollock cycle compiler](https://github.com/eliottcassidy2000/math/commit/5071d83258826b805d863910f1c7980c61aab04e) builds Boolean directions but the natural Gray order fails our additional constraint. [Hardy's Gray Reed–Muller dictionary](https://github.com/eliottcassidy2000/math/commit/6a031c65844966feeeb954b5407395b273e0eb10) distinguishes actual marked antipodal words from equal counts; the present mapping similarly preserves global converse, not arbitrary relabeling.
