# Strong tournaments can hide Hamilton counts past any fixed odd-cycle packing depth

**Theorem.** For every h≥1 there are strongly connected tournaments of the same order ≤ (8(h+1)+3)·2^h+4 whose first h odd-cycle packing coefficients agree exactly but whose Hamilton path counts differ. In fact this holds at every sufficiently large common order.

The [ordered-sum construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/06989cdaa1edb890d4c13fe1eff62753b91b3a24) exploits disconnected conflict components. A naive strong extension can reveal them at coefficient one. Here a second evaluation statistic prevents that.

## Two-variable extension

Write P_T(s,z)=Σ s^u z^k over all unordered families of k disjoint directed simple odd cycles of length ≥3, with u unused vertices. The ordinary polynomial is P_T(1,z); H(T)=P_T(1,2) by [the odd-cycle formula](https://github.com/eliottcassidy2000/math/blob/f0db6967227491e316dbf91815ffe44d12e0a136/01-canon/theorems/THM-002-ocf.md). Ordered sums multiply P. Write S(T) for T→x→y→T, adding two singleton vertices. This tournament is strong for any nonempty T. Exactly

    P_S(s,z)=s²P_T(s,z)+(z/2)[P_T(s+1,z+2)−P_T(s−1,z−2)].

Every new cycle uses both singletons and an odd nonempty ordered path in T. For its vertex set U the choices number H(T[U]), leaving an arbitrary packing in the complement. Expand H by the odd-cycle formula. Color the cycle families in the combined packing by membership in U or its complement, and also assign the unused sites. The positive evaluation adds 2 to each cycle weight and 1 to each unused-site weight. Inserting (−1)^|U| changes both pluses to minuses since all cycles are odd. Taking the odd part proves the identity, including the empty-set cancellation.

## Two seed tournaments

Use the eight-site masks A=101771476 and B=210704234, with lexicographic pairs i<j, least significant bit first, bit 1 meaning i→j. In the display

    P=s⁸+z(a s⁵+b s³+c s)+z²(d s²+e),

the tuples are (17,56,68,26,14) and (17,54,66,27,20), respectively. Direct replay below. In particular

    P_A(2,2)=P_B(2,2)=2984,   P_A(3,4)=P_B(3,4)=33917.
    P_A(1,2)=443,             P_B(1,2)=463,
    P_A(2,4)=6656,            P_B(2,4)=6736.

The first two equalities, not just matching vertex counts, make the construction work.

## Finite differences survive two strong extensions

Set r=h+1. For 0≤i≤r form U_i as the ordered sum of i copies of A, r−i copies of B and one singleton. Put V_i=S(U_i). For a product F(t)^i G(t)^(r−i) with equal nonzero constant terms, its t^j coefficient is a polynomial in i of degree ≤j: expand G^r(1+(F/G−1))^i. The same conclusion holds for each of

    P_{V_i}(1,t),    P_{V_i}(2,2+t).

Indeed the first uses P_U(1,t), P_U(2,2+t) and zero (the singleton kills P_U(0,t−2)). The second uses P_U(2,2+t), P_U(3,4+t), P_U(1,t). Thus only the two displayed equalities and P_A(1,0)=P_B(1,0)=1 are needed. The two new constant terms are nonzero and independent of i, so the positive-degree coefficients of the formal logarithms after constant normalization also have degrees ≤j in i.

Let T₀,T₁ be the ordered sums of binom(r,i) copies of V_i for even and odd i respectively. Each has 2^(r−1) blocks. The r-th finite difference kills every polynomial in i of degree <r. Taking logarithms and exponentiating proves exact agreement through t^h at BOTH displayed charts for T₀,T₁.

Their Hamilton counts nevertheless differ. In fact

    H(V_i)=443^i 463^(r−i) + 2·6656^i 6736^(r−i).

After removing the second summand as a factor (its logarithm is affine in i), the signed difference of log Hamilton counts for T₀ minus T₁ is

    Σ_{j≥1} (−1)^(j+1) X^j (1−Y^j)^r / j,
    X=(463/6736)^r / 2,   Y=(443·6736)/(463·6656)∈(0,1).

This is positive: consecutive absolute term ratios are ≤ X·2^r <1, using (1−Y^(j+1))/(1−Y^j)≤2. Here r≥2 is needed for cancellation of the affine term.

Finally append l≥1 ordered singleton sites to each T and apply S once more. At (1,t) this gives P_T(1,t)+(t/2)2^l P_T(2,2+t), so equality through t^h survives. At t=2 the difference is the nonzero old H gap plus 2^l times one fixed scalar. At most one l can cancel. Choosing l=1 or 2 proves the stated bound; all sufficiently large l work. The strong tournaments do contain modules. No rigidity or high-connectivity condition is imposed.

## Direct seed verification

```python
from itertools import permutations, combinations
from math import comb
def bank(w):
 E=list(combinations(range(8),2))
 def ok(i,j): return (i<j)==bool(w & (1<<E.index(tuple(sorted((i,j))))))
 T=[]
 for k in [3,5,7]:
  B=[]
  for c in combinations(range(8),k):
   for p in permutations(c[1:]):
    x=(c[0],)+p
    if all(ok(i,j) for i,j in zip(x,x[1:]+x[:1])):B.append(set(c))
  T.append(B)
 a,b,c=map(len,T)
 d=sum(not x&y for x,y in combinations(T[0],2))
 e=sum(not x&y for x in T[0] for y in T[1])
 def P(s,t):return s**8+t*(a*s**5+b*s**3+c*s)+t*t*(d*s*s+e)
 print(w,a,b,c,d,e,[P(s,t) for s,t in [(1,2),(2,2),(3,4),(2,4),(1,4),(3,6)]])
 return P
A,B=map(bank,[101771476,210704234])
```
