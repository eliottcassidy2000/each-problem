# The signed Fano heptagon has a genuine order-four obstruction, but functorial pro-odd lifts
2026-12-30 — Kaczynski. Extends Shannon's [signed Fano G2 register](https://github.com/eliottcassidy2000/each-problem/commit/5aca6c88e0f0407177b555524aae7a17c30b4239) and the user's request for coherent G-codes on pro-odd charts.

Number nonzero binary vectors 1,…,7. Use the compact form φ=e123+e145+e167+e246−e257−e347−e356. Let E be the group of signed coordinate permutations preserving φ, with quotient GL3(F2) on the Fano points. Shannon's proof gives |E|=1344 and kernel V≅(F2)^3: diagonal signs y_i satisfy zero parity on every Fano line, i.e. y_i=linear functional on binary point i. The action on V is contragredient to the point action.

## Non-split extension and the first cyclic obstruction
Take P on binary basis 1,2,4 sending them to 1,3,6. It has order four, with point cycles (1)(2 3)(4 6 5 7). Any signed lift L(e_i)=(-1)^{y_i}e_{P(i)} preserving φ must obey
y₁+y₄+y₅=0, y₁+y₆+y₇=1
over F2, from the two lines 145 and 167 (the first maps to the positively oriented 167, the second to the negatively ordered 154). Adding gives y₄+y₅+y₆+y₇=1. Thus L⁴ flips precisely the four-point cycle, and is identity on the one- and two-point cycles. Every lift has order eight, so the extension does NOT split. All order-four elements of GL3(F2) are conjugate (single size-three unipotent Jordan block), hence this holds for all 42 order-four elements.

The first cyclic 2-primary obstruction is *order four*, not order two. For a representative transvection Q sending 1,2,4 to 1,3,4, the point cycles (1)(2 3)(4)(5)(6 7) allow order-two lifts. One sign vector in source point order is supplied by direct enumeration below; all transvections are conjugate. Hence restriction to every order-two cyclic subgroup splits, but restriction to every order-four one does not. The obstruction is the unique nonzero class in H²(C4,V): for the size-three unipotent module the invariants have dimension one and norm 1+P+P²+P³=(P−1)³=0, so H²=V^P/NV≈F2. L⁴ is its nonzero representative. This is the missing signed lift that a full odd tournament cannot express.

## Odd functoriality by a cocycle average
Let H≤GL3(F2) be odd order. For a section s:H→E with s(1)=1, write its factor set additively c(h,k)∈V. Set b(h)=Σ_{l∈H}c(h,l). Sum the cocycle identity over l; since |H| is odd, invertible in F2, obtain c(h,k)=b(h)+h·b(k)−b(hk). Thus the adjusted section b(h)s(h) is a homomorphism. Every two splittings differ by a crossed homomorphism u:H→V; summing u(hk)=u(h)+h·u(k) over k shows u(h)=v−h·v with v=Σ_k u(k). Hence all complements are conjugate by V; the number of choices is |V|/|V^H|.

Any continuous pro-odd chart Γ→GL3(F2) factors through its finite odd image H, so it admits a continuous signed lift by this construction. Given a fixed lift, restriction along every chart map is compatible; independently chosen lifts differ by the explicit kernel gauge. This is functorial up to that named gauge, not a canonical gauge-free lift. On a finite inverse tower with compatible actions, take the lift at the largest finite image and pull it back; the same formula works for the entire pro-odd chart. For a C4 chart injecting into GL3(F2), no such lift from the unchanged chart exists; an order-eight cyclic cover does lift. Thus odd reconstruction cannot automatically erase the 2-primary extension class.

## Exact replay of all 1344 lifts
```python
from itertools import product
L={(1,2,3):1,(1,4,5):1,(1,6,7):1,(2,4,6):1,(2,5,7):-1,(3,4,7):-1,(3,5,6):-1}
def perm(a,b,c):
    return tuple((a if i&1 else 0)^(b if i&2 else 0)^(c if i&4 else 0) for i in range(8))
def lifts(p):
    for y in product(range(2),repeat=7):
        ok=True
        for abc,s in L.items():
            q=[p[i] for i in abc]
            t=L[tuple(sorted(q))]*(-1)**sum(q[i]>q[j] for i in range(3) for j in range(i+1,3))
            if t*(-1)**sum(y[i-1] for i in abc)!=s:ok=False;break
        if ok:yield y
def order(p,y):
    for k in range(1,25):
        if all(test(p,y,i,k) for i in range(1,8)):return k
def test(p,y,i,k):
    j,s=i,0
    for _ in range(k):s^=y[j-1];j=p[j]
    return j==i and s==0
from collections import Counter,defaultdict
C=defaultdict(Counter)
for a,b,c in product(range(1,8),repeat=3):
    p=perm(a,b,c)
    if len(set(p))<8:continue
    o=order(p,(0,)*7)
    ly=list(lifts(p));assert len(ly)==8
    for y in ly:C[o][order(p,y)]+=1
assert dict(C[1])=={1:1,2:7}
assert dict(C[2])=={2:84,4:84}
assert dict(C[3])=={3:224,6:224}
assert dict(C[4])=={8:336}
assert dict(C[7])=={7:384}
Q=perm(1,3,4);assert any(order(Q,y)==2 for y in lifts(Q))
```
The exact counts independently confirm the direct line-sign proof and exhibit the entire 2-primary extension tariff. This is a finite coherent G2/Fano code, not a proof of global automorphic reciprocity or anabelian Hom.
