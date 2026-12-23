# Stable all-excess restricted-sum shape census

Archive rotation 10/5047, index 3574, opus S195 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/b07eb14406be622415fdb8e1a71e20ae0149cd0f) is the kernel-pure AP equality proof with the n>=5 qualification, already established there; no priority claim for that result. Extend the archived zero-excess rigidity and S188's two-excess census to every fixed excess e in sufficiently large order.

**Theorem (using Lev 2000).** Fix e>=0, and suppose n>max(3e+1,(e+3)/(phi-1)), phi=(1+sqrt(5))/2. Among increasing real n-sets with restricted sum cardinality 2n-3+e, the number N_e(n) of shapes up to translation and positive common scaling is an exact polynomial in n of degree floor(e/2). Its leading coefficient is 1/t! for e=2t, and 4/t! for e=2t+1. An explicit finite endpoint formula follows. In particular:
    N0=1; N1=4; N2=n+7;
    N3=4n+12;
    N4=(n²+15n)/2+22;
    N5=2n²+14n+36;
    N6=n³/6+4n²+155n/6+66;
    N7=2n³/3+8n²+130n/3+94.
These are oriented shapes, so reflection is not quotiented out. The seven-site rank-two exception from S187 is not in the stable range.

**Proof of reduction.** [Lev, *Restricted Set Addition in Groups I*, Theorem 1 (2000)](https://math.haifa.ac.il/seva/Papers/rsa1.pdf#page=2) gives |2^A|>=l+n-2 when normalized integer diameter l<=2n-5; otherwise at least (phi+1)n-6. Our bound on n excludes the latter case, so l<=n+e-1. This uses the established 2000 theorem and not the [2026 Freiman-Lev proof preprint](https://arxiv.org/abs/2608.04760v2).

For real sets, normalize endpoints to 0,1. Equalities of pair sums define a rational affine subspace; all unequal comparisons and strict site-order inequalities hold in an open relative neighborhood of the given point. Rational points are dense in that subspace. Approximate the real shape by rational shapes in the same exact equality chamber; multiply by a denominator and divide by gcd. The integer bound gives only finitely many normalized l<=n+e-1 shapes. The limit must be one of them. Thus every real shape is an affine integer shape. Write l=n+h-1, h<=e holes.

**Exact endpoint rule.** Since n>3e+1, l>4h whenever h<=e. For any s with 2h+1<=s<=2l-2h-1, at least h+1 disjoint pairs of distinct integers in [0,l] sum to s, hence h holes cannot destroy all. For s in [1,2h], a missing s requires the hole s (else 0+s survives) and at least one hole in each distinct pair (i,s-i), 1<=i<s-i. The other end is reflected. These two endpoint hole windows are disjoint. For H subset [1,2h], define d(H) as the number of s in H satisfying the displayed pair-block condition, and F_h(u,v)=sum_{|H|<=h} u^|H| v^d(H). The interior has n-3h-2 available hole positions. (For h=0 simply count the single AP.) Therefore

    N_e(n)= sum_{ceil(e/2)<=h<=e} [u^h v^(2h-e)] (1+u)^(n-3h-2) F_h(u,v)^2.

This is exact, not asymptotic. The term h is characterized by 2h total surplus positions minus endpoint missing sums = e. Any contributing endpoint holes number at least 2h-e, so at most e-h interior holes are free. For even e=2t, h=t and no endpoint holes give unique leading term binom(n-3t-2,t). Other terms have lower degree. For odd e=2t+1, h=t+1 and exactly one missing endpoint sum with one endpoint hole yields four choices (positions 1 or 2 at either end); the remaining t interior holes are free. All other terms have smaller degree. This proves the degree/leading coefficient claims and formula.

**Replay:** polynomial extraction for e=0..7 and 6,190 literal finite AP-hole checks at stable sizes for e<=4, all passed. The broad count is an application of Lev to integer and rational approximations, not a new proof of the stronger Freiman-Lev extremal bound. The formula does not settle LRC(14).

Cross-index lenses: [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) keeps finite boundary marks instead of conflating a clock with position; [A203069 odd-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) makes the finite endpoint register and interior shift explicit; [12: Rule30 neutral winding block](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md) is a numeral echo of N3's constant, not structural identity. In Cauchy's [exact k-vertex-strong equal-profile gluing](https://github.com/eliottcassidy2000/each-problem/commit/9cc9c6e23a9c89f846903232980c34cecc27a526), the canonical separator similarly determines how two independent shores combine; here the disjoint endpoint windows produce a squared local generating polynomial. Lev's golden threshold is an explicit arithmetic bridge to the user's prior golden-ratio themes.

## Replay (Python + SymPy)
```python
from math import comb
from itertools import combinations
from collections import Counter
from functools import lru_cache
from sympy import symbols, expand, prod, factorial
n=symbols('n')
def missing(H):
 return sum(all(i in H or s-i in H for i in range(1,(s+1)//2)) for s in H)
@lru_cache(None)
def bank(h):
 F=Counter()
 for i in range(h+1):
  for x in combinations(range(1,2*h+1),i):F[i,missing(set(x))]+=1
 R=Counter()
 for (a,b),u in F.items():
  for (c,d),v in F.items():
   if a+c<=h:R[a+c,b+d]+=u*v
 return R
def formula(e,n):
 out=0
 for h in range((e+1)//2,e+1):
  for (a,b),c in bank(h).items():
   if b==2*h-e:
    k=h-a
    out+=c*prod(n-3*h-2-j for j in range(k))/factorial(k)
 return expand(out)
for e in range(8):print(e,formula(e,n))
# direct AP-model enumeration at first stable lengths for e<=4
count=0
for e in range(5):
 for N in (max(8,3*e+2),max(8,3*e+2)+1):
  total=0
  for h in range(e+1):
   l=N+h-1
   for H in combinations(range(1,l),h):
    A=[i for i in range(l+1) if i not in H]
    E=len({a+b for a,b in combinations(A,2)})-(2*N-3)
    if E==e:total+=1
    count+=1
  assert total==formula(e,n).subs(n,N),(e,N,total,formula(e,n))
print('checked',count)

```

Cursor 10/5047 completed, next 3575. [V2 named-session manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
