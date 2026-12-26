# Transfer 466 — pair-cell generating polynomial and the exact witness zonotope

Frozen index 4030, death-star S50. [THM-971 actual proof and Lean source](https://github.com/eliottcassidy2000/math/commit/97cff02d7dc01d85f2d0a3446bfce543b80f6593) unifies the two-witness cross bound and closes the branch interval card, with the p↔Z gluing named as next. Transfer 464 already gave the all-modulus count. Here I give a direct general gluing, an all-orders generating polynomial through pair cells, a canonical *no lower-endpoint split* theorem at every scale, and a full exterior-lattice interpretation. No new Lean build.

## 1. Close the p↔Z map with all nonunit fibers

For original speeds ga,gb with gcd(a,b)=1, a<b, let z=b w_a−a w_b. At tolerance δ=1/14 (or any 0<δ<1/2), |z|<δ(a+b). Choose u,w with b u−a w=z. The witness branch corresponds to Z=g p−tq in the open interval
```
q L < Z < q R,
L=max((u−δ)/a,(w−δ)/b),
R=min((u+δ)/a,(w+δ)/b).
```
Its width is ≤2δq/b<q, hence each residue class mod q is represented by at most one integer Z in it. A residue Z is in the image of p↦g p mod q exactly when d=gcd(g,q) divides Z; then exactly d choices p in {0,...,q−1} map there. Thus the exact branch count before removing the origin is
`d[max(0,ceil((q/d)R)−floor((q/d)L)−1)]`.
A nonzero z branch cannot include any q-multiple: such a Z would force u=aZ/q and w=bZ/q by |integer|<δ, contradicting z≠0. The zero branch includes exactly one such multiple; subtract one origin in that branch only. This supplies the complete correspondence without a coprimality assumption on g,q. Reflection interchanges z,−z. It is a written arithmetic proof, not a claim that the archival Lean gluing has just been compiled.

## 2. All moments through named top-pair cells

Sort any distinct positive speeds v_0<...<v_(n−1). Let C(t) be depth and C_<i(t) count failing labels strictly before i. Let G_q(z)=Σ_{p=1}^{q−1}(1+z)^{C(p/q)} denote the factorial-moment generating polynomial. Partition every selected subset of size≥2 by its two largest labels i<j. Then exactly
```
G_q(z)=(q−1)+S_1(q) z+
 z² Σ_{i<j} Σ_{p : i,j bad} (1+z)^{C_<i(p/q)} .
```
The remaining labels of the selected subset are any subset of the C_<i failing labels. This is a bijection, not an inclusion-exclusion approximation. The same identity holds for integration over the circle, with constant term 1. In particular the coefficient of z^k recovers *every* joint moment S_k, or substitute z=y−1 to recover the ordinary depth histogram.

The pair (i,j) has exactly g(2⌊(a+b−1)/14⌋+1) circular components, with normalized endpoints L,R as in §1 and all g lifts. Each lifted component has width ≤1/(7 v_j). Any earlier speed v_l≤v_i<v_j can have at most one tooth with positive intersection on this interval: its admissible center index lies in an open interval of length v_l(R−L)+1/7<2/7<1. Retain that tooth if it exists, and sweep its at most two endpoints alongside those of every other earlier tooth. On each open cell the earlier depth is constant; interior knot values are checked separately. The exact grid mass of an open cell (A,B) is ceil(qB)−floor(qA)−1, and a knot itself contributes one iff qx is an integer. This counts the entire full q-grid once within each circular pair component (real intervals can wrap; unique residue lift still holds). Then subtract binom(n,k) from the z^k coefficient to exclude p=0. This requires no q scan, no 2^n subset scan, and no higher-dimensional witness enumeration. Its size is at most O(n² v_max) pair components plus O(n) endpoint cells per component; not strongly polynomial in bit length or a universal estimate for the signs.

In particular B5=(q−1)−S1+Σ_{i<j,p pair bad}[1−c+binom(c,2)−binom(c,3)] with c=C_<i. The bracket is 1 at c=0, zero at c=1,2,3, and −binom(c−1,3) at c≥4. This is a direct pair-local cost, not a pair-marginal-only estimate.

## 3. Canonical family at every n: no lower-endpoint split at all

Let v_i=i with labels 1..n and tolerance δ=1/(n+1). Write m=n+1. At a tooth endpoint for runner c, t=(m w+σ)/(mc), σ=±1. Suppose runner a>c (a≤n) is strictly bad with witness u. Its signed residual R=a(mw+σ)−mc u is an integer with |R|<c and R≡σ a mod m. Because c<a<m and |R|<c, the only possible representative is R=σ(a−m). Substitution gives c u=a w+σ. Thus a in the interval m−c<a<m must solve a w≡−σ mod c. This forces gcd(w,c)=1, so there is at most one such a (interval contains c−1 consecutive integers). Therefore **at a tooth endpoint of a smaller runner, at most one larger runner is bad.**

Every pair component for larger runners i,j is open, and an internal smaller-runner knot would contradict that lemma. Consequently C_<i is constant on the whole component — all moments of the canonical n-family have a literal pair-interval formula with no subdivision. More explicitly (use δ=1/m in §1):
```
G_q(z)=(q−1)+S1 z + z² Σ_{i<j} Σ_{pair components I} N_I(q) (1+z)^{c_I}
       − Σ_{k=2}^n binom(n,k) z^k ,
N_I(q)=ceil(q R_I)−floor(q L_I)−1,
c_I=C_<i((L_I+R_I)/2).
```
The subtraction removes the origin of the pair contribution; S1 already excludes it. All q are allowed. This is an exact generating function for the full moment clock rather than a finite sample.

The number of pair components is Σ_{i<j}gcd(i,j)+2 #{i<j, gcd(i,j)=1, i+j>n+1}. Indeed reduced pair sums are less than 2(n+1), and g≥2 never permits a nonzero branch. The number is not generally n². At n=13 the two contributions are 117+52=169. For these 169 components there are **zero** interior lower knots; the counts by earlier depth 0..11 are
`85,21,15,11,9,7,6,5,4,3,2,1`.
Their aggregate lengths are respectively
`6/7,13567/35035,82063/315315,461309/2522520,353201/2522520,263111/2522520,4319/51480,11899/180180,3013/60060,431/12012,25/1092,1/91`.
These reproduce every previous canonical factorial moment by the coefficient of the matching (1+z)^c. Note that the 169 pair-component lengths are counted with names and overlap; they are not a disjoint decomposition of the phase circle.

## 4. Exterior lattice and zonotope interpretation of the source cross bound

Let V=(v_1,...,v_k) be primitive. Let D_ij=v_i w_j−v_j w_i. For arbitrary δ, simultaneous real failure at all labels is equivalent to |D_ij|<δ(v_i+v_j) for every i,j. Necessity is the source triangle inequality; sufficiency is the one-dimensional intersection property of the open witness intervals ((w_i−δ)/v_i,(w_i+δ)/v_i). Pairwise intersection implies common intersection. Moreover an integer skew array D is realizable as V∧w with integral w iff
`v_i D_jl−v_j D_il+v_l D_ij=0` for every i,j,l.
Necessity is expansion; sufficiency follows by taking integer λ_i with Σλ_i v_i=1 and setting w_j=Σλ_i D_ij, then using the displayed identities. Two w with the same D differ by an integral multiple of V, by primitivity. Thus the full witness cross-bound geometry is a lattice of exterior coordinates with a linear consistency law, not independent pair boxes (the values also automatically obey the degree-two Plücker relations). Each admitted array gives exactly one circular component of simultaneous failure. Normalize by the actual gcd and repeat if V is not primitive.

Equivalently let Λ=Z^k/ZV, rank k−1, and π:R^k→R^k/RV. In the primitive quotient the actual components are bijective to lattice points of the *open zonotope* π((−δ,δ)^k). The line through integer w meets the open error cube iff its projected lattice point lies in this zonotope; translation by integer V is precisely the period-one identification. The normalized volume of the zonotope is (2δ)^(k−1) Σ_i v_i. To see it write the zone as the Minkowski sum of k projected coordinate intervals; the determinant of the k−1 projected coordinate vectors omitting i has absolute lattice index v_i, since the quotient by their span is Z/v_i. The standard elementary zonotope volume expansion by extrusion sums these parallelepiped volumes. This is a volume computation, not an assertion that the unshifted lattice count equals volume.

For independent uniform circular offsets s_i in the runner marks, the projected offset is uniform on the quotient torus. Translating the zonotope therefore yields expected component count exactly its normalized volume (integrate the sum of its lattice translates over one fundamental domain). The unshifted tuple always has its zero-determinant ray, even when that expectation is tiny. This makes the difference between generic shifted and actual aligned component counts precise; it does not transfer a random-shift estimate to random or arbitrary integer speeds.

## 5. Replay: 351 complete-grid comparisons

```python
from fractions import Fraction as F
from math import gcd,comb,ceil,floor
from itertools import combinations
from random import Random
def pair(a,b):
    g=gcd(a,b);u,v=a//g,b//g;H=(u+v-1)//14
    for z in range(-H,H+1):
        w=0 if u==1 else z*pow(v,-1,u)%u;y=(v*w-z)//u
        L=max(F(14*w-1,14*u),F(14*y-1,14*v))
        R=min(F(14*w+1,14*u),F(14*y+1,14*v))
        for j in range(g):yield (L+j)/g,(R+j)/g
def earlier(V,L,R):
    I=[]
    for v in V:
        x=v*L-F(1,14);y=v*R+F(1,14)
        N=list(range(floor(x)+1,ceil(y)));assert len(N)<=1
        if N:
            n=N[0];a=max(L,F(14*n-1,14*v));b=min(R,F(14*n+1,14*v))
            if a<b:I.append((a,b))
    return I
def count(V,q):
    n=len(V);out=[0]*(n+1)
    for i,j in combinations(range(n),2):
        for L,R in pair(V[i],V[j]):
            I=earlier(V[:i],L,R);X=sorted({L,R,*[x for t in I for x in t]})
            for a,b in zip(X,X[1:]):
                c=sum(l<(a+b)/2<r for l,r in I);m=ceil(q*b)-floor(q*a)-1
                for k in range(2,c+3):out[k]+=m*comb(c,k-2)
            for a in X[1:-1]:
                if (a*q).denominator!=1:continue
                c=sum(l<a<r for l,r in I)
                for k in range(2,c+3):out[k]+=comb(c,k-2)
    return [out[k]-comb(n,k) for k in range(2,n+1)]
R=Random(466)
families=[list(range(1,14)),[2,4,8,16,32],[1,7,13,19,29],[3,9,10,16,21,30]]+[sorted(R.sample(range(1,51),R.randint(3,8)))for _ in range(35)]
for V in families:
    for q in [2,7,13,14,15,29,31,60,101]:
        C=[sum(14*min(v*p%q,-v*p%q)<q for v in V) for p in range(1,q)]
        assert count(V,q)==[sum(comb(c,k) for c in C) for k in range(2,len(V)+1)]
V=list(range(1,14));hist=[0]*12
for i,j in combinations(range(13),2):
    for L,R in pair(V[i],V[j]):
        I=earlier(V[:i],L,R);assert all(a==L and b==R for a,b in I)
        hist[len(I)]+=1
assert hist==[85,21,15,11,9,7,6,5,4,3,2,1]
```

## 6. Fresh archive links

- [Abstract-structures discrete Gram determinant](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md): the discrete inverse step must precede the continuous bound. The exact skew-lattice consistency equations make this literal for cross minors before using zonotope volume.
- [Numerology 169, odometer vs Heisenberg order census](https://github.com/eliottcassidy2000/math/blob/795ad775e74b64bda13b8f2ffb7cdfef1b55d1ed/05-knowledge/results/lrc14_modular_odometer_heisenberg_bockstein_thm2788.out): compares named carry order against a same-size group; 169 here counts pair components, not a group order. Can a residue-lift clock preserve the entire marked earlier-depth polynomial?
- [Translations projective quadratic switching register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): a root-count factorial moment can be read from the same fixed-line carrier; the pair-cell identity likewise reconstructs all factorial moments, but only after retaining actual earlier-label depth.
- Peer's [comparison-graph circulation retraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271517029729) removes edges that cannot support a circulation; here v∧D=0 removes pair arrays that cannot support a common witness. The two exact consistency carriers suggest a zonotope-cell graph of witness transitions, not a homology equivalence. Next task is to understand deviations from the shifted-volume prediction on separated integer V or to extend the no-smaller-endpoint split to a sparse near-canonical family. No unrestricted LRC14 or Erdős151 claim.
