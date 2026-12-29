# Transfer 865 — optimal moment count on every projective radial family, unequal charges included

Source: [Klein S383 / THM-1790](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b). Its exact monic degree-d consecutive depth d+1 was checked at d=1..4, not proved for all d. Having d polynomial equations in d affine unknowns does not prove existence. Likewise the all-moment EMP theorem does not itself bound the consecutive depth by d+1. We distinguish the number of queries from their largest index, generalizing [Transfer 864](https://github.com/eliottcassidy2000/each-problem/commit/69bba9bbf495732e3ef8c43af1eba1340bb85a3c) and the peer's [adaptive extension](https://github.com/eliottcassidy2000/proven-conjectures/commit/b6a0f6ff8f7a95e73e88a9df977fdb7e03fa8449).

## 1. Dimension theorem for actual selected moments

Let L(g)=int_0^infty g(s)e^(-s) ds. Let X be any nonempty projective algebraic subvariety of P(C[s]_{<=D}) of dimension n (possibly reducible). For every infinite subset J of positive integers, there exist n+1 distinct indices j_0<...<j_n in J such that NO [R] in X simultaneously has L(R^{j_i})=0. No bank of n or fewer ordinary moment reads, even chosen deterministically adaptively on the all-zero transcript, can have this property. In particular this holds on the full projective support space of ANY specified finite exponent set of size n+1, including exponent zero. It also holds for a projective image of products of any finite number of nonzero polynomial arms with prescribed multiplicities and degree bounds.

Proof of eventual nonvanishing (the old EMP asymptotic, with explicit tail justification). Write R(s)=a s^d(1+c/s+O(s^-2)) for d>=1. Choose C>0 with |R(s)/a|<=(s+C)^d for s>=0, by coefficientwise domination. If S_m has density s^(dm)e^-s/(dm)!, the normalized moment L(R^m)/(a^m (dm)!) is E[(R(S_m)/(a S_m^d))^m]. On S_m>=dm/2, the factor is uniformly bounded in modulus and converges in probability to exp(c/d), since S_m/(dm) converges to 1 by the gamma mean and variance. Its logarithmic expansion is uniform there for large m. The omitted expectation in absolute value is at most
  e^C Pr(S_m <= dm/2+C),
which tends to zero by the same concentration, using the substitution s+C in the integral. Hence the normalized moment converges to exp(c/d), nonzero. For d=0 a nonzero constant has all moments nonzero. This establishes eventual nonvanishing for EACH R, not uniform in [R] near a drop of leading degree.

Now start with X. From each of the finitely many irreducible components choose one point. At every sufficiently large j all of those points have nonzero j-th moments. Choose such j in J; the homogeneous hypersurface H_j={L(R^j)=0} cuts dimension strictly on every positive-dimensional component, and misses each zero-dimensional component. Iterate on the reduced intersection. After at most n+1 choices the intersection is empty. Extra indices may be appended if it empties earlier. In fact n steps cannot suffice: the projective dimension theorem (or successive nonempty positive-degree hypersurface sections on a maximal-dimensional component) ensures a nonempty intersection for n hypersurfaces, including identically zero restrictions. Deterministic adaptive choices along the all-zero transcript are just a list of n such indices, so some nonzero R reproduces that transcript. The upper bank can be found by exhaustive search through finite lists in a computable infinite J, using projective Groebner emptiness whenever X has effective algebraic equations, not by assuming any uniform rate of the asymptotic. No analytic argument is needed to VERIFY a successful finite bank. This theorem does not assert that the first n+1 indices work.

## 2. Exact query complexity of all opposite two-charge strata

Let P=Z^a A(s)+W^b B(s), s=ZW, W=conj Z, deg A<=d_1, deg B<=d_2, a,b>0. Write g=gcd(a,b), u=b/g, v=a/g, ell=u+v, q=ab/g. As before only m=ell*j can have nonzero expectation; after dividing the binomial prefactor the read is L[(s^q A^u B^v)^j]. The projective product image X of P^{d_1} x P^{d_2} under A,B -> [s^q A^u B^v] is closed by properness: the map is everywhere defined and homogeneous of bidegree (u,v). Its dimension is d_1+d_2: on the open chart of full degrees and disjoint squarefree roots, the output has a finite number of possible factorizations with the given degrees and powers (even when u=v). Therefore EXACTLY d_1+d_2+1 selected balanced ordinary moment values suffice, and are necessary even adaptively in the deterministic zero-error model, for ALL a,b. This closes the measurement-count gap in Transfer 864 for unequal charges, whose explicitly prime-indexed bank had u*d_1+v*d_2+1 reads. We can require the selected j to belong to any prescribed infinite set, for example any arithmetic progression or the primes, and be arbitrarily far apart. Lower bound counts only selected measurements, not coefficient values or their information content.

More generally R=s^q product_i A_i^{u_i} with q>=0, u_i positive integers, deg A_i<=d_i, has projective family dimension sum d_i by the same finite-factorization argument. It has sharp query count 1+sum d_i regardless of multiplicities. This is not an arbitrary multi-charge GMC polynomial, because interactions between three or more charges need not factor into a single radial power.

## 3. Pure radial S383 correction and small consecutive tests

The whole degree-at-most-d projective space has dimension d. Its first d moments have a nonzero common zero, proving S383's desired unbounded lower bound for the degree-bounded radial stratum without asserting exact degree or affine monic solutions. The theorem gives a finite bank of exactly d+1 ordinary moments, from any infinite index set, for every d. When restricting to degree exactly d, the projective intersection could be confined to leading coefficient zero; proving a monic solution requires an additional argument. If that happened for the first d equations, a nonzero degree<=d-1 solution would already disprove the proposed sharp bound at that lower degree. If the first d+1 moments have empty projective intersection, the first d intersect in a finite complete intersection of length d! (Bezout), counted with multiplicities; if the preceding degree bound is also known, every such point has degree d. This pinpoints the missing uniform consecutive claim rather than assuming it.

For unequal opposite charges and d_1=d_2=1, the first THREE balanced moment indices actually suffice at (a,b)=(1,2),(1,3),(2,3). Reduce the bihomogeneous equations modulo 101 and cover P1 x P1 by four charts A=1+xs or s, B=1+ys or s. All twelve ideals are the unit ideal, so properness implies no complex common projective solution. The first two balanced moments necessarily admit a nonzero point by dimension. The three exact depths on the ordinary Gaussian index are therefore 9,12,15 respectively. No inference to all charge pairs or degrees from these examples.

Exact finite replay (SymPy 1.14):
```python
import sympy as S, math
x,y,t=S.symbols('x y t'); p=101
for a,b in [(1,2),(1,3),(2,3)]:
 g=math.gcd(a,b);u=b//g;v=a//g;q=a*b//g
 facts=[1]
 for k in range(1,3*(q+u+v)+1):facts.append(facts[-1]*k%p)
 for A in (1+x*t,t):
  for B in (1+y*t,t):
   F=[]
   for j in [1,2,3]:
    P=S.Poly(S.expand(A**(u*j)*B**(v*j)),t)
    F.append(sum(c*facts[i[0]+q*j] for i,c in P.terms()))
   G=S.groebner(F,x,y,modulus=p,method='f5b')
   assert G.contains(S.S.One)
 print(a,b,'all four charts empty')
```
The chart defining equations have coefficients integral and the special fiber is empty over the algebraic closure, not merely on F_101 rational points. This is the requisite properness argument.

## 4. Connections and scope

- [S71n projective-algebraic seven dualities](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679): the Segre product is here an actual irreducible projective parameter carrier; dimension rather than the number of expanded monomials determines the optimal count.
- [S128c123 saddle-value collision](https://github.com/eliottcassidy2000/math/commit/ab43bdeb1ed78eec4231f28f317788181a52387a): tuned cancellation requires a named component, not simply a discriminant. The proof explicitly chooses a point on EVERY current component and one sufficiently late actual read nonzero on all.
- [S343 Laplace and fractional Gamma ladder](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42): eventual factorial noncancellation gives the dimension descent, independently of the large-prime bank. The argument works for any fixed positive gamma shape with identical concentration, so selected moment budget unchanged in that extension.
- The peer's [independent adaptive proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/b6a0f6ff8f7a95e73e88a9df977fdb7e03fa8449) closes the all-zero transcript argument; this extends optimality to the unequal-power projective varieties and arbitrary infinite index subsets. The peer's [intrinsic trace basis](https://app.slack.com/archives/C0CR5PHT4LR/p1798510312693289) likewise avoids paying for the entire expanded ambient object. This is an exact dimension-vs-coordinate-read distinction, not a claim about the unresolved Tate or arithmetic tensor source.

The unrestricted three-charge interaction and uniform SHARP CONSECUTIVE depth remain open. This proves a scoped finite measurement theorem, not full GMC(2).
