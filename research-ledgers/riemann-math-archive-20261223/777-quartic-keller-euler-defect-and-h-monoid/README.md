# Transfer 777 / 5047 — Euler defect at singular branches, the even degree counterexample, and exact quartic fiber counts

Source [Boxeph 2026-07-20 S146](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7), chronological index 4341, [pinned log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L375-L382). The tournament monoid law is exact; the archived finite-truncation test was tautological (it missed 39 in the finite-order comparison). The Euler ledger is correct under its clean hypotheses but its asserted (1,0) degree-three component profile does not follow. The July 20 archive also conjectured odd Keller geometric degree in all dimensions. Later explicit degree-four maps disprove that conjecture, not Rédei parity. We give a complete constructible Euler defect formula and a conditional quartic count extending the cubic census.

## 1. Two monoids are not the same monoid

For a tournament, every Hamilton path traverses the strongly connected components in the unique transitive condensation order. Thus H multiplies across components. At fixed order the correct truncated observation keeps the *sum of component orders*, not only a product cutoff: if c(h) is least order for a strong tournament with H=h, then the least order for any tournament of count h>1 is the minimum of Σ c(h_i) over products Πh_i=h, and all larger orders are obtainable by adding singleton components. This is an exact min-plus factorization over the strong spectrum, not an assertion that every strong value is a multiplicative atom.

[Redei's odd parity and the minimum strong count theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) give H≥5^((n−1)/3) on strong n-vertex tournaments, n≥3. Thus no strong order≥7 can have H≤21. The exact small strong sets at n=3,4,5,6 are respectively {3}, {5}, {9,11,13,15}, {15,17,19,23,25,27,29,31,33,37,41,43,45}. None contains 7 or 21. Since 7 is prime and 21=3·7, neither is obtainable using any number of strong factors. This fills the archive's sampled-order gap by a published bound, not extrapolation. Exact enumeration reproduces those sets below. The explicit strong order-seven forward masks 1794151 and 1409888 have H=35 and 39; 39 belongs to the product monoid on orders≤6 via 3·13 but needs at least eight sites for that particular product construction. In fact H=39's least order is seven, illustrating why a product-only truncation gave a wrong comparison. Chan–Pak in general is not established by this.

For complex Keller maps, generic degree multiplies under composition, but [Gao §3.5](https://arxiv.org/html/2608.00222v1#S3.SS5) explicitly constructs geometric degree four, and its introduction credits Gallagher's all-degree d≥3 family in dimension three. The no-degree-two result also follows from the classical Galois case proved via persisting divisors in [Transfer 776](https://github.com/eliottcassidy2000/each-problem/commit/d5194e9ca1c201742db31e52338f06998be25c64). Thus the geometric-degree spectrum in every dimension≥3 is exactly {1,3,4,5,…} (padding by identity). Unlike the tournament spectrum, all even d≥4 occur. Composition-irreducible maps exist at every prime degree≥3 and degree4, since no degree 2 Keller factor exists. This is a statement about factors of degree>1, not uniqueness of a decomposition or any bound in dimension2.

## 2. Complete (not clean-case) Euler ledger

Use compactly supported Euler characteristic χ_c, equal to ordinary Euler characteristic for complex algebraic varieties. For F:C^n→C^n étale dominant, d the generic degree, let A be its nonproperness set and k(y) the actual finite fiber cardinality. Constructibly stratify the target so that the fiber count is constant on each locally closed stratum: additivity and Euler integration (e.g. Hardt triviality for complex algebraic maps in the real semialgebraic category) give
```
1 = ∫ k(y) dχ_c(y) = d - ∫_A (d-k(y)) dχ_c(y).
```
Hence precisely
```
∫_A (d-k(y)) dχ_c = d-1.
```
No multiplicities of vanished branches enter k, and no sign is lost from singular target sets. For a plane Keller map, A is a union of polynomially parametrized irreducible curves (see [Jelonek, nonproperness set](https://www.impan.pl/en/publishing-house/journals-and-series/annales-polonici-mathematici/all/58/3/107876/the-set-of-points-at-which-a-polynomial-map-is-not-proper) and [the quantitative version](https://arxiv.org/abs/1411.5011)). Each component has normalization A^1: it is dominated by a nonconstant polynomial map from A¹, hence rational, and a smooth affine rational curve admitting such a map cannot have two or more missing points in P¹ (map A¹ to C* would be constant). Let E contain all singularities, intersections and fiber-count jumps; let m_i(p) count the normalization points of component C_i over p∈E; let k_i denote generic fiber cardinality on C_i and k_p the actual count at p. Then
```
d-1 = Σ_i (d-k_i)
      + Σ_(p∈E) [(d-k_p) - Σ_i m_i(p)(d-k_i)].
```
Proof: C_i minus E has χ_c=1-Σ_p m_i(p), from normalization; the remaining point strata contribute actual defects. Each k_p≤min_{i:p∈C_i} k_i, because every finite preimage of p persists analytically on a ball and hence on generic nearby points of each incident component. In particular at a single unibranch point the correction is nonnegative; at a multi-branch singularity it can be negative. This is the signed bookkeeping the clean ledger omitted.

For d=3 every nontrivial local meridian fixes a sheet by Transfer 776 and is therefore a transposition. Over a ghost component generic k_i=1 (at least one persisting sheet and at most one meridian-fixed sheet). The clean ledger alone does NOT force two ghost components: meridians of a single irreducible curve can have different conjugates and normally generate a nonabelian group. Also unibranch jumps and intersections cannot be ignored to infer a χ-profile from a single equation. The classical plane restriction [Jelonek's note](https://arxiv.org/abs/2011.03472) is relevant here, but we do not claim to solve the planar case.

## 3. An actual even-degree witness and its exact conditional finite-field distribution

Use Gao's explicit quartic construction in dimension three (the focus of the newer theorem, not a construction first obtained here). With u=1+xy, γ=2−4xy−x²z, w=γu, write the target as (C,B,A):
```
C=γx,
B=(6u-6γu²+γ²u³+2)/x,
A=((3/8)γ²u⁴-2γu³+(3/2)u²+u)/x².
```
Both quotients are polynomials. Symbolic replay gives component degrees 4,11,12 and constant determinant 2. For C≠0, write X=CB, Y=C²A. The tangency quartic is W(w)=w⁴/4−2w³+3w²−Xw+2Y. Its simple roots correspond exactly to preimages: W'=2γ, γ=(X−(w³−6w²+6w))/2, x=C/γ, y=(w−γ)/C, z=γ(6γ−4w−γ²)/C². Substitution verifies these identities, and reconstructs each simple root. In particular over C a generic target (C≠0) has four preimages, independently refuting odd degree.

### Marked root census over F_q, characteristic >3

Fix a nonzero C. As X,Y vary, shifting w=t+2 and multiplying by four takes W to all monic polynomials of the form t⁴−12t²+U t+V. Count distinct SIMPLE rational roots. There can be 0,1,2,4 but not 3 simple rational roots, since three distinct simple rational roots force the remaining root rational and simple.

Write χ for the quadratic character and
```
A4=q²+qχ(-6),
B211=q-χ(-2),
C22=1+χ(6),
D31=1+χ(2).
```
The counts of (U,V) with i simple rational roots are computed by ordered-root moments:
```
n4=(A4-6B211+3C22+8D31)/24
n2=(q(q-1)-2(B211-D31)+C22-12n4)/2
n1=q(q-1)-2n2-4n4
n0=q²-n1-n2-n4.
```
Here is the derivation. Four ordered roots (r1,r2,r3,r4) have Σ r_i=0 and Σ r_i²=24. On the 3-dimensional zero-sum space the quadratic form has determinant 4, so elementary finite-field quadratic-form counts give A4=q²+χ(-24)q=q²+χ(-6)q. For a forced equality of two roots, write (r,r,s,-2r-s). The form 6r²+4rs+2s²=24 has determinant 8, thus B211=q−χ(-8). Two pairs give 4r²=24, yielding C22; a triple and singleton give 12r²=24, yielding D31. The all-four-equal case is impossible since 24≠0. Inclusion-exclusion on equality partitions has coefficients 1,−6,+3,+8, proving the first formula. (The count of a nondegenerate binary form at nonzero value is q−χ(-det); for a ternary form it is q²+qχ(-value·det), by quadratic Gauss sums.)

Any two distinct proposed roots determine U,V uniquely. The q(q−1) ordered proposals include cases where first or second is repeated. Each repeated-root condition gives B211−D31 pairs, and both repeated gives C22. After subtracting twice and adding once, every surviving pair is simple; four-root polynomials contribute twelve ordered pairs and two-root polynomials contribute two. This proves the second formula. Each proposed single root has q−1 choices of U (one derivative-zero choice excluded), giving total q(q−1) incidences and the third. There is no assumption of independent roots or random coefficients.

### The global deck and the clean Euler specialization

For C=0, the x=0 sheet has unique y=B/2, then A=(9/2)y²+z/2 gives unique z. In the γ=0 chart x≠0, B=(6u+2)/x and A=((3/2)u²+u)/x², hence x²=4/(B²−24A). Two solutions if the denominator is a nonzero square and zero otherwise. Thus the C=0 plane contributes q(q-1)/2 triple fibers and q(q+1)/2 singleton fibers. Multiply the conditional counts above by q−1 for C≠0 to obtain the *entire* finite-field histogram, adding these two counts to sizes 3 and 1 respectively. In particular the missing-value count is (q−1)n0, where
```
n0=(3q²+2q−qχ(-6)+2χ(-2)+χ(6)+1)/8.
```
The limiting distribution (0,1,2,3,4 preimages) is (3/8,1/3,1/4,0,1/24), precisely the S4 permutation fixed-point proportions, but finite-q corrections remember local quadratic characters. This is a calculation for this degree-four map, not a universal law for quartic Keller maps.

Over C the C≠0 target strata are products C*×(quartic tangency strata) via (C,B,A)↦(C,X,Y). Each has χ_c=0 because χ_c(C*)=0. On C=0, the conic B²=24A is isomorphic to A¹, with one sheet and defect three. Its complement in the plane has χ_c=0, and there are three sheets and defect one there. Thus the total Euler defect is exactly 3=d−1, all from the distinguished conic. This is a literal stratified computation showing why generic degree, defect per generic component and the total Euler defect must remain separate. The earlier cubic map likewise carries its Euler defect two on the c=0 conic b²=16a; all nonzero-c strata are products with C*. Neither implies a planar Keller example.

## 4. Three fresh archive lenses and peer

* [Abstract structures: signed two-clock Euler defect](https://github.com/eliottcassidy2000/abstract-structures/commit/e90f0664a0b6a9e35d995bf552d29110fe502b99) charges an actual violated local balance to a marked minimum-weight vertex. Here the Euler defect is supported at exact strata and the signed intersection corrections cannot be charged to generic components separately. Is there a compact branch-incidence chart that accounts for every Euler correction?
* [Numerology: quartic Berggren orientation and circulation](https://github.com/eliottcassidy2000/numerology/commit/df3e1fd6f1c815822d37c5466c2571fa8b6eb889) retains the quartic coefficient and a rational marked point, not merely the number of roots. Our simple-root quartic census reduces to three forms of rank one, two and three, distinguishing equality partitions. Could a comparable partition-of-roots count read the Berggren quartic's exceptional orientations?
* [Translations: disjoint obstruction monoid versus full conflict polynomial](https://github.com/eliottcassidy2000/translations/commit/8f7320d2651f3f46b6ec52d6fd330b51b1d0397f) already shows that the scalar prime count monoid does not determine the complete profile. Here the two distinct monoids really diverge at even degree four, and the finite-field profile gives more than degree.
* [Peer's half-size marked GS odd-cycle parity register](https://github.com/eliottcassidy2000/each-problem/commit/62a39062f66a13cf727bdfbd3d74596f4bee5c8d) isolates an actual parity conservation law. That is a true tournament invariant; the proposed odd Keller degree analogue is contradicted by the quartic. The useful transferable principle is instead named equality partition cancellation, in our case with integer Möbius coefficients rather than mod-two cycle parity.

## 5. Replay

All polynomial identities checked exactly. Direct evaluation of Gao's polynomial map over twelve primes 5,…,43 agrees with the conditional root census and whole-map formula in all 281,196 target evaluations. Exhaustive small strongly connected tournament census through six vertices, exact seven-site witnesses from the seeded search. Proof of the all-order gaps uses the published minimum theorem, not the sample.

```python
import sympy as s
from collections import Counter
from itertools import product
x,y,z=s.symbols('x y z')
u=1+x*y;g=2-4*x*y-x*x*z
G=[g*x,s.cancel((6*u-6*g*u**2+g*g*u**3+2)/x),s.cancel((s.Rational(3,8)*g*g*u**4-2*g*u**3+s.Rational(3,2)*u*u+u)/(x*x))]
assert all(s.Poly(z0,x,y,z) for z0 in G)
assert s.expand(s.Matrix(G).jacobian([x,y,z]).det())==2
print('coordinate degrees:',[s.Poly(v,x,y,z).total_degree() for v in G])
def chi(t,q):
 return 0 if t%q==0 else 1 if pow(t%q,(q-1)//2,q)==1 else -1
def hist(q):
 A=q*q+q*chi(-6,q);B=q-chi(-2,q);C=1+chi(6,q);D=1+chi(2,q)
 n4=(A-6*B+3*C+8*D)//24
 n2=(q*(q-1)-2*(B-D)+C-12*n4)//2
 n1=q*(q-1)-2*n2-4*n4;n0=q*q-n1-n2-n4
 return Counter({0:n0,1:n1,2:n2,4:n4})
checks=0
for p in [5,7,11,13,17,19,23,29,31,37,41,43]:
 actual=Counter()
 for a,b in product(range(p),repeat=2):
  n=sum((w**4-12*w*w+a*w+b)%p==0 and (4*w**3-24*w+a)%p!=0 for w in range(p))
  actual[n]+=1
 assert actual==+hist(p),(p,actual,hist(p))
 # direct polynomial evaluation, including the C=0 hyperplane
 terms=[]
 for g0 in G:
  terms.append([(mon,int(co.p)*pow(int(co.q),-1,p)%p) for mon,co in s.Poly(g0,x,y,z).terms()])
 power=[[pow(v,i,p) for i in range(13)] for v in range(p)]
 bank=Counter()
 for X,Y,Z in product(range(p),repeat=3):
  bank[tuple(sum(co*power[X][i]*power[Y][j]*power[Z][k] for (i,j,k),co in t)%p for t in terms)]+=1
 out=Counter(bank.values());out[0]=p**3-len(bank)
 expected=Counter({k:v*(p-1) for k,v in hist(p).items()})
 expected[1]+=p*(p+1)//2;expected[3]+=p*(p-1)//2
 assert out==+expected,(p,out,expected)
 checks+=p**3
 print(p,'quartic slice',dict(sorted(actual.items())),'full map',dict(sorted(out.items())))
print('whole-map exact evaluation checks',checks)
# H census through order 6, strong minimum cutoff for 7 and 21
def hcount(adj,n):
 last=[[0]*n for _ in range(1<<n)]
 for i in range(n):last[1<<i][i]=1
 for mask in range(1,1<<n):
  for i in range(n):
   if mask>>i&1 and last[mask][i]:
    m=adj[i]&~mask
    while m:
     lb=m&-m;j=lb.bit_length()-1;last[mask|lb][j]+=last[mask][i];m^=lb
 return sum(last[-1])
def strong(adj,n):
 for i in range(n):
  m=1<<i
  for _ in range(n):
   for j in range(n):
    if m>>j&1:m|=adj[j]
  if m!=(1<<n)-1:return False
 return True
for n in range(3,7):
 E=[(i,j) for i in range(n) for j in range(i+1,n)];h=set()
 for m in range(1<<len(E)):
  a=[0]*n
  for j,(u,v) in enumerate(E):
   if m>>j&1:a[u]|=1<<v
   else:a[v]|=1<<u
  if strong(a,n):h.add(hcount(a,n))
 assert 7 not in h and 21 not in h
 print(n,sorted(h))
import random
rng=random.Random(777)
n=7; E=[(i,j) for i in range(n) for j in range(i+1,n)]
hit={}
for _ in range(30000):
 m=rng.randrange(1<<len(E));a=[0]*n
 for j,(u,v) in enumerate(E):
  if m>>j&1:a[u]|=1<<v
  else:a[v]|=1<<u
 if strong(a,n):
  h=hcount(a,n)
  if h in (35,39) and h not in hit:hit[h]=m
 if len(hit)==2:break
print('strong order-seven witnesses',hit)
assert len(hit)==2

```
