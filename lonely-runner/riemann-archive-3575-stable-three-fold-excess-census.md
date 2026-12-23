# Stable three-fold restricted-sum excess has an exact residue-three shape polynomial

Archive rotation 11/5047, index 3575, opus S196 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/615eef7384130a4c437d790073429ae5bf0850a0) transfers pair-sum equality from indexed sequences to literal finsets. [S195 stable pair census](https://github.com/eliottcassidy2000/each-problem/commit/e142800132d24065c0271ecf9f36cab5e77bbb95) counts every fixed pair excess using endpoint holes. Extend to restricted sums of THREE distinct sites.

**Theorem.** Fix e>=0 and n>=8e+8. Let A be an increasing n-element real set and let 3^A denote sums of three distinct elements. If |3^A|=3n-8+e, then A is affinely equivalent (translation, positive scaling) to an integer set in [0,n+h-1] containing both endpoints, with normalized gcd=1 and h<=e holes. The exact number T_e(n) of oriented affine shapes is a polynomial of degree floor(e/3). At e=3t,3t+1,3t+2 its leading coefficient is respectively 1/t!, 2/t!, 7/t!. Initial polynomials:
    T0=1, T1=2, T2=7,
    T3=n+5, T4=2n+15, T5=7n-5,
    T6=(n²+11n)/2+28.

**Proof of AP reduction.** Remove a0=min A. The translated pair sums a0+2^(A\{a0}) lie in 3^A, and there are n-3 strictly greater sums a_i+a_(n-2)+a_(n-1), i=1,...,n-3. Therefore the remaining n-1 sites have pair excess <=e above 2(n-1)-3. Reflection gives the same for the prefix excluding max. The 2000 [Lev integer bound](https://math.haifa.ac.il/seva/Papers/rsa1.pdf#page=2) and the rational equality-chamber argument from S195 imply each n-1-site interval lies in an AP with at most e holes, because (phi-1)(n-1)>e+3. The shared n-2 sites force common progression step: two unequal step lengths having at least two common sites are commensurate; their common lattice spacing is at least twice one of the steps. Then that interval's normalized span must be >=2(n-3), contradicting its <=n+e-2 span as n>e+4. The identical step and overlap put the entire set on a single lattice, with h<=2e holes (each hole belongs to at least one of the two ranges). The normalized gcd is one because each of the original subprogressions was normalized.

**Exact endpoint mass.** Put l=n+h-1. Missing triples can occur only at s=3,...,2h+2 from the left and their reflections about 3l/2. Indeed for 2h+3<=s<=2l-2h-3, there are at least h+2 disjoint unordered distinct integer pairs in [0,l] of sum s. At most h+1 missing slots from A\{0} cannot kill every pair, so add 0. Reflecting yields the interval l+2h+3<=s<=3l-2h-3; the two intervals overlap since l>=4h+6. The low missing sums depend only on H_L=holes in [1,2h+1]; the high ones on H_R reflected. These windows are disjoint. If m is the smallest positive present integer, at most 2m-2 missing low sums are below 2m+1; any greater missing low sum s requires a distinct hole s-m>m because 0+m+(s-m) would otherwise represent it. Hence left missing count <=2(m-1)+|H_L|-(m-1)<=2|H_L|, similarly right. Thus e=3h-d_L-d_R>=h, strengthening the initial bound to h<=e.

Define d_h(H) for H⊆[1,2h+1] as the number of s in [3,2h+2] having no representation by three distinct nonnegative integers outside H. Define G_h(u,v)=sum_(|H|<=h) u^|H| v^d_h(H). The interior has n-3h-4 available holes. Exact counting gives

    T_e(n)=sum_(ceil(e/3)<=h<=e) [u^h v^(3h-e)] (1+u)^(n-3h-4) G_h(u,v)^2.

Each contributing boundary hole accounts for at most two missing sums, so free interior holes <=h-ceil((3h-e)/2)=floor((e-h)/2). For e=3t only h=t can yield degree t; all t holes are interior, one leading coefficient. For e=3t+1 only h=t+1 can yield degree t, one boundary hole producing two missing sums: site 1 on either end, two choices. For e=3t+2, h=t+1 with one boundary hole producing one missing sum (site 2 or 3 at either end, four choices), and h=t+2 with two boundary holes producing four missing sums (initial boundary runs of lengths (2,0),(1,1),(0,2), three choices). The equality condition d_h(H)=2|H| forces all holes initial by the preceding bound, so no extra choices. There are seven leading patterns, establishing the coefficient.

2,718 direct triple-hole checks across e=0..3 in disjoint window sizes passed. The polynomial extraction is exact for e=0..6. This is a stable inverse shape theorem/count using established Lev, not a priority claim for classical small restricted sumsets or a proof of the LRC global residual.

Archive lenses: [triangle capacity saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md) distinguishes named triads from independent edge budgets; [cubic vs affine additive seam](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/64-row-cubic-and-affine-excess.md) has a different third-order visibility invariant; [seven triangle mark and Farey-order echo](https://github.com/eliottcassidy2000/numerology/blob/main/7/1797292928-triangle-mark-and-farey-order.md) records the independent seven-tool orientation-sensitive shadow. Fermat's [ownership correction for shared-cycle gluing](https://github.com/eliottcassidy2000/each-problem/commit/3aa78066fe52d2de9d7bc298691da4f2f0e874e3) motivates the exact disjoint two-boundary ownership argument. In particular the 1,2,7 leading pattern is different from the 1,4 pair-excess pattern; the additional arity changes the topology of the boundary register.

## Exact replay (Python + SymPy)
```python
from itertools import combinations
from collections import Counter
from functools import lru_cache
from sympy import symbols, expand, prod, factorial
n=symbols('n')
def dm(H,h):
 return sum(not any(a not in H and b not in H and c not in H and a+b+c==s for a,b,c in combinations(range(s),3)) for s in range(3,2*h+3))
@lru_cache(None)
def bank(h):
 F=Counter()
 for i in range(h+1):
  for x in combinations(range(1,2*h+2),i):
   F[i,dm(set(x),h)]+=1
 R=Counter()
 for (a,b),u in F.items():
  for (c,d),v in F.items():
   if a+c<=h:R[a+c,b+d]+=u*v
 return R
def formula(e):
 return expand(sum(c*prod(n-3*h-4-j for j in range(h-a))/factorial(h-a) for h in range((e+2)//3,e+1) for (a,b),c in bank(h).items() if b==3*h-e))
for e in range(7):print(e,formula(e))
ncheck=0
for e,N in ((0,8),(0,9),(1,10),(1,11),(2,14),(2,15),(3,18),(3,19)):
 total=0
 for h in range(e+1):
  L=N+h-1
  for H in combinations(range(1,L),h):
   A=[x for x in range(L+1) if x not in H]
   k=len({a+b+c for a,b,c in combinations(A,3)})-(3*N-8)
   total+=k==e;ncheck+=1
 assert total==formula(e).subs(n,N),(e,N,total,formula(e))
print('literal checks',ncheck)

```

Cursor 11/5047, next index 3576. [V2 source manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
