# Full Smith law across all multipliers and intercepts for the unscaled cyclic Green operator

Extend the [fixed-conductor intersection](https://github.com/eliottcassidy2000/each-problem/commit/46955ad106c54c30eed52b72b4b148fe10adcc92) and the [mixed-column presentation](https://github.com/eliottcassidy2000/each-problem/commit/0181757cf65b58e447ad4adbed227a995271ba50). The intersection over different conductors is not computed by multiplying their indices.

Let C shift m cyclic coordinates, L=2I−C−C⁻¹, Q the constant averaging projection, k≥1 and G=(L+Q)^(−k). Define R_(a,b)z(t)=z(at+b) including constant maps a=0. Seek the largest lattice Λ in ℤ^m on which G⁻¹ R_(a,b) G takes integral values for **all** a,b. It is invariant because the maps compose. The normalization is unscaled; this is not the matrix with an extra 12^k on the mean-zero space.

## Answer

For each p^v exactly dividing m put n=m/p^v and e_j=φ(p^j) (including e₀=1). The m local Smith exponents of ℤ^m/Λ, including zeros, are the following multiset:

* One zero.
* For j=1,…,v and t=0,…,e_j−1, one copy of
  **v−j+floor((2k+1+t)/e_j)**.
* For j=0,…,v, **(n−1)e_j** copies of **v−j**.

All other primes have zero exponents. Sort each local list independently and multiply prime powers position by position. In particular

    v_p(index) = 2kv + n(p^v−1)/(p−1).

For m=12,k=2 the complete integral list is 1,1,1,1,1,2,2,12,12,12,72,1728.

## 1. A change of variables eliminates the multipliers

Write z=Gc. The constant maps force z integral. Conversely, for an integral z, the expression G⁻¹ R z = L^k R z + Q R z is integral exactly when the average on the affine image is integral. Every coset of every subgroup occurs, uniformly on its support. Include the identity map, so that c itself is integral. Hence

    Λ = (L^k+Q) U,
    U = {z integral : every coset average is integral}.

In particular the conditions on z do not involve k. At p only averaging along subgroups of the p-part is needed: averaging over any additional prime-to-p subgroup preserves p-integrality. Write the underlying cycle as C_(p^v) × C_n. In each of the n parallel copies, the successive averages onto periods p^j are the orthogonal projections onto the characters of orders dividing p^j. Differences of consecutive projections isolate exact orders. It follows that U locally is the direct sum of intersections of the input lattice with those exact-order spaces.

## 2. Dualize before counting layers

Work over ℤ_p with the ordinary dot product. Write R=ℤ_p[C_(p^v)] and O_j=ℤ_p[ζ_(p^j)] with O₀=ℤ_p. For each exact-order space, its intersection with R is saturated. Its dual inside that space is the orthogonal projection of R: a functional on the intersection extends to R by saturation, and R is self-dual. In cyclotomic evaluation coordinates this projection has image O_j because every polynomial in ζ is attained. Therefore U* is n copies of ⊕O_j, and the embedding of the ambient lattice is literal simultaneous evaluation, not independent choice of lifts.

The finite quotient has the same Smith factors as its dual. By self-adjointness, multiplying the dual lattice quotient by L^k+Q gives the presentation

    U* / (L^k+Q) ℤ_p^m.

Split off the constant direction on C_n using its integral averaging idempotent. On the complementary n−1 directions, L is an integral automorphism: modulo p the p-cycle is unipotent, while on the nontrivial C_n summands the shift has eigenvalues different from 1. Thus these give n−1 copies of the plain evaluation quotient. On the single C_n-constant direction write u=C−1. The target is ⊕O_j. The source's constant polynomial maps to a vector with order-1 component 1, so this pivot gives one zero exponent. The remaining source is the augmentation ideal uR. On it L^k is u^(2k) times a signed shift unit, and Q vanishes. Consequently the remaining map, up to units in the targets, is

    f ↦ (π_j^(2k+1) f(π_j))_(1≤j≤v),    π_j=ζ_(p^j)−1,

on polynomials in u of degree <p^v−1. The extra one in 2k+1 comes from the augmentation, not a choice of normalization.

## 3. Exact elimination of the cross-layer terms

More generally use weight π_j^s for j≥1, s≥0, including the j=0 target only in the plain case s=0. Start at the top layer v. Split the source basis into monomials u^t, 0≤t<e_v, followed by multiples of Φ_(p^v)(1+u) times the lower monomial basis. This is a unimodular division by a monic polynomial. The latter columns vanish at level v and evaluate to p times the old lower-level map everywhere else.

For the first e_v columns put h_t=floor((s+t)/e_v). Their top entries divided by p^h_t form an integral basis: the shifted cyclotomic polynomial is Eisenstein, and these entries have the e_v distinct uniformizer valuations 0,…,e_v−1 in some order. Modulo p their leading terms thus give a triangular basis after reordering. Crucially **every lower entry in column t is also divisible by p^h_t**, since e_j≤e_v and π_j has valuation 1/e_j. For the optional j=0 evaluation this holds because all positive powers vanish. Integral row operations now erase these lower entries, without changing the columns that vanished at the top. This proves the direct Smith recursion: retain h_t at the top and add one to every lower exponent. At j=0 plain evaluation is a unit. Iteration gives exactly the displayed lists, including the coupling shifts v−j. Summing uses Σ_t floor((s+t)/e)=s over 0≤t<e. For p not dividing m every average is integral and L^k+Q has determinant m^(2k), a p-unit.

## Independent rational check

For 2≤m≤23 and k=1,2,3,6 the following tests all 88 quotient lists by forming rational Green matrices and **every coset average**, without using the cyclotomic presentation to generate the test lattice. After clearing denominators D, Smith entries w of the stacked matrix give congruence factors D/gcd(w,D). Column Hermite reduction of the transpose only removes redundant rows; D^m is a multiple of the row-lattice index since the top square block has determinant D^m/m^(2k).

~~~python
from math import lcm,gcd
from sympy import ZZ,ones,Matrix,factorint
from sympy.matrices.normalforms import smith_normal_form
from sympy.matrices.normalforms import hermite_normal_form as hnf
from collections import Counter
count=0
for m in range(2,24):
 J=ones(m)/m
 L=Matrix(m,m,lambda i,j:2*int(i==j)-int((i-j)%m==1)-int((i-j)%m==m-1))
 Q=(L+J).inv()
 for k in [1,2,3,6]:
  G=Q**k
  rows=list(G.tolist())
  for d in range(1,m):
   if m%d:continue
   for t in range(d):
    rows.append([sum(G[i,j] for i in range(t,m,d))/(m//d) for j in range(m)])
  M=Matrix(rows);D=lcm(*(int(x.q) for x in M))
  vals=smith_normal_form(hnf(Matrix((D*M).T.tolist()),D=D**m),domain=ZZ).diagonal()
  observed=sorted(D//gcd(D,int(x)) for x in vals)
  exp=[1]*m
  for p,v in factorint(m).items():
   n=m//p**v
   a=[v]*(n-1)+[0]
   for j in range(1,v+1):
    e=(p-1)*p**(j-1)
    a += [v-j]*((n-1)*e)+[v-j+(2*k+1+t)//e for t in range(e)]
   exp=[x*p**y for x,y in zip(exp,sorted(a))]
  assert observed==exp,(m,k,observed,exp)
  count+=1
  if (m,k) in [(8,1),(12,2),(18,1)]:print(m,k,exp)
print(count)
~~~
