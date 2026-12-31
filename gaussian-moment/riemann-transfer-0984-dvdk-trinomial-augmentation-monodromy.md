# Transfer 0984 — exact trinomial monodromy and root-packet degree

Source record mac-mini:2026-07-22:S162, [archived session](https://github.com/eliottcassidy2000/math/commit/655bff06e76ad0fe8660a433d16af869f7c7d76e). Read the complete [GMC2DvdKParameterIrreducible.lean](https://github.com/eliottcassidy2000/math/blob/655bff06e76ad0fe8660a433d16af869f7c7d76e/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKParameterIrreducible.lean). It proves irreducibility of Y^M-tR(Y) over F(t), for arbitrary field F, M≥1, R(0)≠0, by swapping the two variables, primitivity of the resulting degree-one polynomial (gcd(Y^M,R)=1), and Gauss. Its reported kernel status is a source assertion; we did not compile it here. This transfer extends the algebraic step, not a claim that the full DvdK proof follows from irreducibility alone. The earlier GMC2 deduction via Wilson has its separate attribution.

## 1. Inseparable multiplicities are exactly readable from support

Over characteristic p>0, put e=p^s where s is the minimum p-adic valuation of M and all positive exponents in the support of R (no positive support means use M alone). Then the irreducible polynomial Phi(Y)=Y^M-tR(Y) is H(Y^e), where H is irreducible, with nonzero formal derivative: the coefficient 1 or t of a positive exponent not divisible by p cannot cancel over F(t). Hence H is separable. In the algebraic closure each root of H has one e-th root, multiplicity e. There are deg(Phi)/e distinct roots; e=1 if and only if Phi is separable. For example Y^p-t(1+Y^(2p)) is irreducible but has only two distinct roots if p≠2 (indeed two distinct reduced roots for every p). Irreducibility alone must not be substituted for a full-size root-orbit permutation. This gives the exact support reduction needed before applying a separable root-packet argument in arbitrary characteristic.

## 2. The full geometric group for a two-term R

Take characteristic zero, R(Y)=a+bY^(M+N), where a,b are nonzero constants and M,N positive. Set g=gcd(M,N), m=M/g, n=N/g, D=m+n. Over algebraically closed constants, the splitting field of
    Phi(Y)=Y^(gm)-t(a+bY^(gD))
has Galois group exactly the complex reflection group
    G(g,g,D) = {v in (Z/g)^D : sum v_i=0} semidirect S_D,
of order g^(D-1) D!, in its natural action on gD roots. When g=1 this is the entire symmetric group. The augmentation condition is essential: a full wreath product would be too large by factor g.

Proof first over C. Put Z=Y^g. The reduced rational function t=Z^m/(a+b Z^D) has two points above t=0 (0 and infinity, with ramification indices m,n), D simple poles, and D other critical points given by Z^D=ma/(nb). These are nonzero, simple critical points, not poles. Their values are a nonzero common constant times Z^m, all distinct because gcd(m,D)=1. Thus the reduced monodromy at each of these D finite nonzero values is a single transposition; at infinity (the pole value) it is trivial. In the full Y cover the same branch values have g simple critical points apiece. Their local monodromy is g disjoint transpositions between the two corresponding blocks of g roots; all other sheets are fixed. A change of path from the base point conjugates this description but retains its support and involution property.

The full monodromy commutes with the global deck multiplication Y→ζ_g Y. Choose one reference root y_i over each reduced root z_i. Write any permutation respecting this rotation as (pi,v): (i,k)→(pi(i),k+v_i). The product of the references satisfies (prod y_i)^g=(-1)^D a/b, a nonzero constant; over algebraically closed constants it is itself constant under continuation. Therefore sum v_i=0. Each of the D branch generators has transposition pi=(ij), with phase shifts h on i and -h on j, zero on other blocks.

The punctured-sphere loop relation expresses the monodromy at t=0 as the inverse product of these D generators (the loop at infinity is trivial). Thus the D transpositions generate the whole projected group; their edge multigraph is connected since the reduced irreducibility gives transitivity. On D named vertices and D edges it has exactly one independent cycle, allowing parallel edges if D=2. Select a spanning tree. Rechoose reference phases along its edges to make all D-1 tree swaps pure. This is possible because no cycle condition occurs on a tree. They generate S_D with zero phase. The remaining swap has one phase h; multiplying it by its pure swap gives a translation h(e_i-e_j). All its permutations generate exactly the augmentation subgroup on the cyclic subgroup <h> of Z/g. Consequently these generators give group
    <h>^(D-1) semidirect S_D.
If h is not a unit mod g, phases modulo gcd(g,h) never change (after the tree gauge); the action on gD roots is not transitive. This contradicts irreducibility of the original parameter polynomial. Therefore h generates Z/g, proving the exact group and showing the single cycle voltage is primitive. This argument also proves the arithmetic order in the next section; it does not require coprimality of g and D or any assumption about unramified Kummer classes.

For any algebraically closed characteristic-zero coefficient field, scale Y and t to reduce to the map Y^M/(1+Y^(M+N)), defined over Q. Geometric finite separable cover monodromy is unchanged under extension of algebraically closed constants in characteristic zero, since the connected smooth projective splitting cover remains geometrically integral; thus the same group follows. The analytic proof is not asserted in positive characteristic without a tame comparison.

## 3. Exact arithmetic constant field

Let F be any characteristic-zero field with a,b in F nonzero, and L the splitting field over F(t). Then its algebraic constant field is precisely
    E=F(μ_g, ((-1)^D a/b)^(1/g)).
The roots of unity are ratios of roots in one block, and the product of selected representatives is a g-th root of the stated scalar; thus E is contained in L. This field is independent of which g-th root is chosen because it contains μ_g. Every E(t)-automorphism acts as above (it fixes μ_g and the product), so its group has size at most g^(D-1)D!. The geometric Galois group injects into this group after adjoining algebraic closure of F; its size is precisely that bound by section 2. Equality shows there are no further algebraic constants in L, and
    [L:F(t)] = [E:F] g^(D-1) D!.
The phase degree is not a full wreath product, and additional arithmetic multipliers live in the explicitly named constant field rather than a hidden geometric translation.

## 4. Root-packet product has exact degree

At a place over t=0 in the reduced splitting field, the m small z-roots have valuation 1/m and n large z-roots valuation -1/n, normalizing v(t)=1. This follows directly from the two local orders (or Newton polygon). Let S be the small subset of m roots. The corresponding M=gm small Y-roots are all g lifts of each z in S; product of one full block is (-1)^(g-1) z. Thus the full small-root product is a fixed sign times prod_{i in S} z_i. Because all permutations S_D act, its conjugates are exactly products of m distinct reduced roots.

Those products are pairwise distinct. For the chosen place, the product of S has valuation 1; a different m-subset containing k<m of those small roots has valuation k/m-(m-k)/n <1. To compare any two distinct subsets, conjugate the first to S and use this one marked valuation; the second remains different. This also proves that their nonzero positive powers remain distinct (multiply valuations by the exponent). It follows that the packet product and every positive power of it have exact algebraic degree binom(D,m) over the base F(t) as well as algebraically closed constants. Multiplication by t^(-1) does not change this degree. In particular, the normalized small packet cannot be constant, providing the explicit local/global obstruction in this two-term family without assuming a full symmetric action on all gD roots. The quotient packet has its own binom(D,m) clock; imprimitive inflation does not change it. This proves a genuine root-packet case, not the general one-variable DvdK theorem.

## 5. Exact finite replay and cross-archive lenses

For the graph/gauge generation proof enumerate tree pure swaps and a single phase-h swap, g=1..6 and D=2..4 plus g=1..3,D=5. Across 69 banks, 52,148 total group elements checked; each order was D!*(g/gcd(g,h))^(D-1), each phase sum zero, and the orbit of a named root had D*g/gcd(g,h) elements. Code:
```python
from math import factorial,gcd
from collections import deque
for g,D in [(g,D) for g in range(1,7) for D in range(2,5)]+[(g,5) for g in range(1,4)]:
 for h in range(g):
  I=tuple(range(D)); O=(0,)*D; gens=[]
  for i in range(D-1):
   p=list(I);p[i],p[i+1]=p[i+1],p[i];gens.append((tuple(p),O))
  p=list(I);p[0],p[-1]=p[-1],p[0];v=list(O);v[0]=h;v[-1]=(-h)%g
  gens.append((tuple(p),tuple(v)))
  seen={(I,O)};queue=deque(seen)
  while queue:
   p,v=queue.popleft()
   for q,w in gens:
    a=tuple(q[p[i]] for i in range(D));b=tuple((v[i]+w[p[i]])%g for i in range(D))
    if (a,b) not in seen:seen.add((a,b));queue.append((a,b))
  assert len(seen)==factorial(D)*(g//gcd(g,h))**(D-1)
  assert all(sum(v)%g==0 for p,v in seen)
  assert len({(p[0],v[0]) for p,v in seen})==D*g//gcd(g,h)
```

Three fresh lenses personally consulted:
- [Mixed cubic translates and full C₂³ wreath monodromy](https://github.com/eliottcassidy2000/math/commit/3f4ef69d31fecfbeacaed6f9fbfd200f613b2ceb): independent branch sets give full product there; the trinomial's product constraint forces a codimension-one augmentation group instead.
- [Same-depth Kummer comparison](https://github.com/eliottcassidy2000/math/commit/73601eb8b307fa5480cf730eb5809f551aac7e7b): separate conjugacies lose the relative origin phase; the tree absorbs gauges here, and the unique non-tree edge detects the exact common phase.
- [All-field Fano cross-product voltage extension](https://github.com/eliottcassidy2000/math/commit/17ac25d0d1562cd63bdd05b9688a226f73bfdab0): cycle voltages control connectivity; here one primitive cyclic voltage follows from irreducibility rather than a triangle-voltage bank.
- [Peer's regular completion of arbitrary named odd-cycle conflicts](https://github.com/eliottcassidy2000/each-problem/commit/f50fd58cc826c92ea23899b89d9d5e4d6ef76740) keeps named incidence and controls degree through Euler completion. The present connected transposition graph is already constrained to one extra edge, so its single cycle gives a complete monodromy correction; general tournament completion permits many unnamed cycles, and this proof does not settle Chan–Pak.

Next target: for R with more support terms, identify the marked ramification graph after exponent gcd reduction and determine when a genuine simple-branch subgraph still forces the augmentation group and distinct packet valuations. No global solution claimed.
