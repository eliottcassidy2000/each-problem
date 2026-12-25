# Transfer 295 — opus S319: the Niemeier score-normal selector and marked rank-16 root census

Source [S319](https://github.com/eliottcassidy2000/math/commit/ddd5c65872ef95149302a85c6805da1f1677743f) / [THM-869](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-869-milgram-corona-sedenion.md). It compares one coordinate hyperplane of E8² and D16⁺ and asks which Niemeier classes can match the D24⁺ score slice. [Transfer 294](https://github.com/eliottcassidy2000/each-problem/commit/a98e7a123d1e114f37133c84227e41020417c7b5) gives exact all-order Landau corona, multi-wall language, and the intrinsic A/E7 score glue. Here we solve the **marked root-hyperplane selection** question for ALL marks of the score-normal length, not merely a distinguished coordinate model. We use the classical Niemeier–Venkov root-system result, as stated in [Borcherds, The Leech lattice and other lattices, Lemmas 2.3–2.5](https://math.berkeley.edu/~reb/papers/leech/leech.pdf#page=4), and standard ADE root counts. This is lattice identification with a mark, not a solution of a tournament enumeration problem.

## 1. Rank 16: any shortest score-normal-length mark separates the two lattices

The source's vector (1,...,1) in 16 coordinates is twice the actual primitive normal (1/2,...,1/2) of squared norm 4. For a lattice L and mark v write R_L(v)=# roots α∈L, α²=2 with (α,v)=0. For each norm-4 mark in either E8⊕E8 or D16⁺ (both have 61,920 such marks), the exact distribution is:

| L | R_L(v) | number of norm-4 marks |
|---|---:|---:|
| D16⁺ |240|32768|
||276|29120|
||420|32|
| E8⊕E8 |252|57600|
||324|4320|

The sets of possible perpendicular root counts are disjoint, so NO choice of a norm-4 mark can confuse the two. This is strictly stronger than the source's 240 versus 252 for its chosen hyperplanes.

Proof direct in D_n⁺ (n multiple 8): integer root vectors are ±e_i±e_j (2n(n−1) roots). For any mark, each zero-coordinate pair contributes four orthogonal roots and each pair of equal nonzero absolute values contributes two. Other pairs none. At norm 4 in D16⁺ there are three types: one ±2; four ±1; or all entries ±1/2 with an even number of negatives. The counts above follow by the displayed root rule and binomial sign multiplicities.

For E8=D8⁺ include also 128 half roots, all (±1/2)^8 with even number of negatives. For norm 2, 4, 6 every possible absolute type of mark is small; parity and permutations reduce to the following:
- norm 2: two integer ones, or all half; perpendicular roots 126 in either case.
- norm 4: one two, four ones, or one 3/2 and seven halves; each gives 84 perpendicular roots.
- norm 6: one two and two ones, six ones, or two 3/2 and six halves; each gives 74 perpendicular roots.
Counting uses equal-absolute integer pairs as before, and for the half roots the condition Σ sign_i v_i=0 with an even number of negatives. The exact counts of norm-0,2,4,6 marks are 1,240,2160,6720 respectively (root orthogonality at zero:240). These lists follow by considering doubled coordinate squares, and the parity requirement fixes sign parity on the all-half types. The root count on an orthogonal product adds, and mark counts multiply. E8² at norm4 splits as (4,0),(0,4) or (2,2), giving 324 or 252 and the stated counts. No choice of unmarked coordinate embedding is used.

## 2. Rank 24: one marked norm-6 root count selects D24⁺ among ALL Niemeier lattices

**Theorem.** If L is a positive definite even unimodular lattice of rank 24 and v∈L has squared norm 6, then R_L(v)=552 if and only if the marked lattice is D24⁺ with v a spinor mark (all coordinates ±1/2 with permissible even parity), up to isometry. In particular the marked score-normal hyperplane of D24⁺ is singled out among all 24 Niemeier classes by just the norm of its mark and its perpendicular root count. Its perpendicular lattice is exactly A23 plus the order-two glue from transfer 294, determinant 6, with A23 roots.

Proof: by Niemeier–Venkov a lattice with any roots has full root rank 24 and all ADE components share Coxeter number h, giving total 24h roots. Thus R_L(v)=552 requires h≥23. By the ADE list h(A_r)=r+1, h(D_r)=2r−2, h(E6,E7,E8)=12,18,30. Fitting components of this common h into rank24 leaves exactly A24, D24, D16E8, or E8³. To see completeness: an A component for h≥23 requires rank≥22, leaving no possible same-h component unless it fills rank24; a D component has rank≥13 and cannot pair with another D; it either fills rank24 or combines with E8 at h=30, forcing D16. Without A or D all components must be E8. All remaining root systems have ≤528 roots, Leech has zero. The root systems specify the Niemeier lattice uniquely; the indicated D16E8 is D16⁺⊕E8 since E8 is already unimodular. The following exact mark classifications exclude the remaining three types.

A24 is embedded in sum-zero R25. Any vector in the Niemeier lattice lies in A24*, so differences of coordinates are integers. If a multiplicity of equal coordinates is at most 23, the total count Σ m_i(m_i−1) is at most 23·22+2·1=508 by convexity. If 24 coordinates are equal and one differs, the count is 552; the vector is dω1 up to coordinate permutation/sign, d integer, with norm 24d²/25. Equality to 6 would require d=±5/2, impossible. If all 25 coordinates equal, the sum-zero mark is zero. Thus A24 cannot hit 552 at norm6. This argument needs no higher-shell computation. The norm condition matters: the index-five glue of the A24 Niemeier lattice admits 5ω1 of norm24 with the SAME perpendicular count 552.

For E8³ the norm-6 split types (6,0,0),(4,2,0),(2,2,2) yield root counts 554,450,378 using Section 1. None gives 552. For D16⁺⊕E8, the D16⁺ norm-2 mark has 366 perpendicular roots. Its norm-6 integer types are (2,1,1) or six ones with zeros elsewhere; the all-half type at norm6 has one 3/2 and fifteen halves. Hence D16⁺ norm6 has possible counts 314 or 210. Combined with its norm4 counts of Section 1, the product split (6,0),(4,2),(2,4),(0,6) gives exactly {554,450,546,402,366}; again no 552. D24⁺ norm6 has integer types (2,1,1), six ones, or the uniform half-magnitude type. Its counts are 842,642,552 respectively. All permitted half signs lie in one signed-permutation orbit (even sign changes and coordinate permutations), and this mark is primitive automatically by evenness. This completes the marked selection.

For completeness exact histograms with multiplicities of the four candidate lattices at norm6 (not necessary for the proof):
```
D24+         {552:8388608, 642:8614144, 842:48576}
E8^3         {378:13824000, 450:3110400, 554:20160}
D16+ x E8    {366:7864320, 402:6988800, 450:2073600, 546:7680, 554:20160}
A24 glue     {300:6537520, 336:6729800, 354:3542000, 426:101200, 464:13800}
```
For A24 the glue is the unique index-five subgroup of the order-25 discriminant group. Mark in class j∈{0,5,10,15,20} is t_i−j/25 with integer t_i, Σt_i=j, Σt_i²=6+j²/25; enumerate integer multiplicities. This is an exact profile enumeration with no full lattice point scan.

## 3. A5 pilot: the actual marked root shell does not require golden eigenvalues

The source's 85 unmarked near-regular classes are not the 70 marked half-roots. Also its printed unweighted spectrum lists −2.2360, within 0.01 of −sqrt(5), despite reporting no such numerical hits. We do not infer an exact eigenvalue from rounded data, nor adopt the stated negative filter as a proof. A clean intrinsic carrier is the graph on half-roots with inner product +1. Identify root v_A by its set A of four positive coordinates in eight; v_A·v_B=|A∩B|−2. Therefore the graph is exactly J(8,4), edges exchanging one label. It has an explicit A5 action by permuting five of the eight coordinates, leaving the other three fixed; on the 70 roots the orbit sizes are two orbits of 5 and six orbits of 10 (choose j=1,2,3,4 labels in the active five and 4−j in the fixed three). This is an actual marked action on weight vectors, not a nonsolvable automorphism group of one tournament. The Johnson eigenvalues are 16,8,2,−2,−4 with multiplicities 1,7,20,28,14, all integral: the spaces spanned by j-subset incidence indicators form a nested filtration, adjacency maps each j-level modulo lower to (4−j)²−j. Indeed for fixed j-set S, count neighbors containing S: 4(4−j) if S already contained, 5−j if exactly one of S absent, else zero. Dimension of the j-th cumulative span is binom(8,j): the ordinary subset up operator is injective below rank4 over R, since its adjoint down operator obeys D U−U D=(8−2j)I; iterate up to rank4. This gives the multiplicities. Thus an actual A5 action need not give any golden spectral values. A5 monodromy on the separate class-family graph remains a different question.

## Exact replay

Doubled coordinates; enumerate only absolute multiplicity types up to norm6. Signed-permutation orbits have n! divided by multiplicity factorials and by appropriate sign parity (2^(number of nonzero coords) in integer sector, 2^(n−1) in half sector). Generate roots literally. The A24 enumeration uses integer multiplicities with sum/square-sum constraints. This yields the tables above without enumerating billions of marked vectors. 
```python
from itertools import combinations,product
from collections import Counter
from math import factorial,isqrt
def roots(n,half=False):
 out=[]
 for i,j in combinations(range(n),2):
  for a,b in product((-2,2),repeat=2):
   v=[0]*n;v[i]=a;v[j]=b;out.append(v)
 if half:out += [s for s in product((-1,1),repeat=n) if s.count(-1)%2==0]
 return out
def shapes(n,N,parity):
 # absolute doubled coordinates, nondecreasing
 def rec(pre,remain,lo):
  k=n-len(pre)
  if not k:
   if remain==0:yield pre
   return
  for a in range(lo,isqrt(remain//k)+1,2):
   yield from rec(pre+[a],remain-a*a,a)
 return rec([],4*N,parity)
def hist(n,N,half_roots=False):
 R=roots(n,half_roots);counts=Counter();records=[]
 for parity in (0,1):
  for a in shapes(n,N,parity):
   if sum(a)%4:
    if not parity:continue
    sign=a[:];sign[0]*=-1;assert sum(sign)%4==0
   else:sign=a[:]
   mult=factorial(n)
   for c in Counter(a).values():mult//=factorial(c)
   mult*=2**(n-1 if parity else sum(t!=0 for t in a))
   r=sum(sum(x*y for x,y in zip(v,sign))==0 for v in R)
   counts[r]+=mult;records.append((tuple(sign),r,mult))
 return counts,records
E={N:hist(8,N,True)[0] for N in (0,2,4,6)}
D16={N:hist(16,N)[0] for N in (0,2,4,6)}
D24={N:hist(24,N)[0] for N in (0,2,4,6)}
def sumhist(*families,N):
 out=Counter()
 def gen(i,rem,r,m):
  if i==len(families):
   if rem==0:out[r]+=m
   return
  for k,H in families[i].items():
   if k<=rem:
    for q,x in H.items():gen(i+1,rem-k,r+q,m*x)
 gen(0,N,0,1);return out
print('E8',E)
print('D16',D16)
print('D24 norm6',D24[6])
print('E8^2 norm4',sumhist(E,E,N=4))
print('E8^3 norm6',sumhist(E,E,E,N=6))
print('D16+E8 norm6',sumhist(D16,E,N=6))
# A24 glue classes j multiples 5, reps t integer vector sum=j, sum squares=6+j^2/25
A=Counter()
for j in range(0,25,5):
 Q=6+j*j//25
 # norm sum squares constraint, t_i within [-sqrt(Q),sqrt(Q)]
 V=list(range(-isqrt(Q),isqrt(Q)+1))
 def rec(i,left,s,q,counts):
  if i==len(V):
   if left==s==q==0:
    yield counts
   return
  a=V[i]
  for k in range(left+1):
   if k*a*a>q:break
   rr=left-k;ss=s-a*k
   if rr and (i+1==len(V) or ss<rr*V[i+1] or ss>rr*V[-1]):continue
   if not rr and ss:continue
   yield from rec(i+1,rr,ss,q-k*a*a,counts+[k])
 for c in rec(0,25,j,Q,[]):
  m=factorial(25)
  for a in c:m//=factorial(a)
  A[sum(a*(a-1) for a in c)]+=m
print('A24 norm6',A)
assert set(D16[4]).isdisjoint(sumhist(E,E,N=4))
assert 552 in D24[6] and 552 not in A and 552 not in sumhist(E,E,E,N=6) and 552 not in sumhist(D16,E,N=6)
assert sum(D16[4].values())==sum(sumhist(E,E,N=4).values())==61920

```

## Active archive and translation lenses

- [Fermat dessin harmonic carry](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/fermat_dessin_metagraph_harmonic_carry_20261209.md): three marked directions retain integral extra information despite equal unmarked sizes. Here a single normed normal and perpendicular root statistic separates otherwise isospectral lattices. No arithmetic shtuka comparison.
- [Pythagorean corner packing and untouched Leech coordinates](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/dehn_corner_packing_leech_zero_sections_20261201/README.md): equal volume does not preserve Dehn invariant; untouched coordinate marks distinguish directional sections. Here the common ambient theta is not the marked root count. No theorem on packing density follows.
- [Zeckendorf/aliquot permutohedron ribbon](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md): primitive runs require actual marked endpoints rather than a bare conflict graph or equal integer count. The E7 Johnson graph is a true marked root shell; it must not be identified with the original tournament metagraph. 
- Peer [Paley–Golay three-block glue](https://github.com/eliottcassidy2000/each-problem/commit/bb08c7c81063a5601bc65229f05ef3b9db9de61b) distinguishes the 48-root Construction-A lattice from direct E8³ and the rootless Leech. Our marked theorem isolates the D24⁺ lattice using its primitive score-normal length, not just its root total. The requested explicit Paley23 octad-coordinate glue is a separate construction.
- [Abstract structures Golay centroids](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/golay-affine-centroids/archive-notes.md) insists a centroid projection carry actual residue data; [Numerology 24](https://github.com/eliottcassidy2000/numerology/blob/main/24/README.md) distinguishes the Golay word length and Tate discriminant exponent from rank24; [A5 proper-coset register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-a5-twenty-one-label-register.md) uses exact marked permutation characters, not a golden eigenvalue heuristic. The Johnson shell provides a concrete action but no arithmetic Frobenius or RH test.

Next: can a signed root contact histogram at norm6 distinguish the *remaining* Niemeier classes after coarse root counts, especially same-Coxeter-number families, and can the Paley23 Golay cycle introduce an actual mark on that histogram? Neither the selection theorem nor the explicit A5 action is a solution of a global counting or quintic problem.

Rotation receipt: 295/5047, manifest index 3859, opus:2026-07-15:S319; next index 3860.