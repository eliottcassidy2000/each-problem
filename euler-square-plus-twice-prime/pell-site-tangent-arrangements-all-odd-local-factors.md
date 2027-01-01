# The local Pell path count is a tangent arrangement, including nonprimitive cases

Fix an odd prime q, including 3. On triples (a,p,t) use Q=a²+2pt and the integral step S:(a,p,t)↦(2t−a,t,p+2a−2t) from the [prime forest](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d). S preserves Q and fixes (1,1,1). The site at index i is the linear form p∘S^i. Test any **nonempty finite set of indices**, consecutive or not. Let d be the number of distinct site rows modulo q, deleting repeats by ordinary equality. Since all rows evaluate to one at (1,1,1), distinct means nonproportional.

**Exact formula.** On Q=N in F_q³, the number for which every tested site is nonzero is

* (q−d)(q+1−d) for N a nonzero square;
* (q−1)(q+1−d) for N=0;
* q(q−1) for N nonsquare.

There is no generator hypothesis or special branch for split primes. This concerns the sites, not extra restrictions on the root labels. Compare [local arithmetic obstructions](https://github.com/eliottcassidy2000/each-problem/commit/60001cd6a8001a348aeb3c44b4ac79534a273eee).

**Proof.** Each forbidden plane is tangent to the isotropic cone: p=0 restricts Q to a² and transport preserves the form. Its unique projective contact point in the original chart is (0,0,1). Hence there are at most q+1 distinct such planes, since the projective conic has q+1 points (normalize p=1, plus the one point at p=0).

Any distinct pair intersects in a line on which Q is a unit square times the parameter squared. Indeed transform the first plane back to p=0. The intersection cannot be its contact line: every isotropic point in a tangent plane is its point of contact, and each contact determines only one tangent by the nondegenerate polar form. Thus a is nonzero at a generator. No three distinct planes share a nonzero vector: the polar plane of such a vector would contain three distinct projective points of the conic, impossible for a line meeting a nonsingular plane conic.

For N a nonzero square there are q(q−1)+2q points before exclusions (separate p=0); each plane removes 2q, each pair adds back two. For N=0 there are q² points, and the union removes the origin once and q−1 further points per plane. For a nonsquare there were q(q−1) to begin with and no plane hits.

## Local factors and repeated marks

Summed over N, the allowed count is

    q³ − 1 − d(q²−1) + binom(d,2)(q−1).

This computes every odd local numerator in the [fixed-length segment asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/100026f67d7f2d27d30a4395dddd54fbe880dea8) without enumerating triples. Divide by q³ and normalize by (1−1/q)^(−m), where m is the number of integer forms, **not** d. For consecutive sites iterate row vectors starting at (0,1,0), (0,0,1), with next = 2(1,1,1) − previous − 4 current. No diagonalization required. For a nonzero square, before exclusion each pair of distinct forbidden marks occurs at exactly two points, each single mark alone at 2(q−d+1), and no triple occurs. Thus even the labelled incidence law is explicit after identifying repeated forms.

For a fixed odd q and fixed h one can also restrict the global asymptotic to N≡b mod q by multiplying the unconditioned constant by the first displayed count at b divided by the summed numerator. Indeed partition the original triples into their finitely many residue classes mod q, discarding all classes with a vanishing site (actual sites tend uniformly to infinity with N). Each remaining class has the same prime-pattern density after substitution: other-prime factors are unchanged, the q factor is now universal, and volumes scale equally. If the numerator at b is zero there is no such path above 4q². This does not give an estimate for a single N or a growing product of moduli.

## Direct check

51,950 literal (q,N,length) comparisons for odd primes through 83 and 1 through q+4 sites. The enumeration advances the physical state, independent of the row update.

~~~python
from collections import Counter
from sympy import primerange
total=0
for q in primerange(3,86):
 rows=[(0,1,0),(0,0,1)]
 for i in range(2,q+4):rows.append(tuple((2-u-4*v)%q for u,v in zip(rows[-2],rows[-1])))
 cnt=Counter()
 for a in range(q):
  for p in range(q):
   for t in range(q):
    N=(a*a+2*p*t)%q
    u,v=p,t
    for k in range(q+4):
     if u==0:break
     cnt[N,k+1]+=1
     u,v=v,(2*(a+p+t)-u-4*v)%q
 sq={a*a%q for a in range(1,q)}
 seen=set()
 for d,row in enumerate(rows,1):
  seen.add(row);j=len(seen)
  for N in range(q):
   predicted=(q-1)*(q+1-j) if N==0 else (q-j)*(q+1-j) if N in sq else q*(q-1)
   assert cnt[N,d]==predicted,(q,N,d,j,cnt[N,d],predicted)
   total+=1
print(total)
~~~
