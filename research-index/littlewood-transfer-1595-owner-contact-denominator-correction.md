# Transfer 1595 — binding-owner classes, first contact and a corrected exact denominator bank

Source [Opus May30 S2 historian tangent index](https://github.com/eliottcassidy2000/math/commit/4e387ddf1553188f23b8982fc1b3bb40761b97c5), particularly the number-theoretic/geometry motifs and exact versus scalar observer distinction. The fresh prompt is the [interval/Dedekind test](https://github.com/eliottcassidy2000/each-problem/commit/ae58019fd71c1ee61edc517f75622950fc9a4cf8). A literal proper-divisor correction matters for its finite census; the principal two-direction counterexample survives.

## 1. Correct denominator closure

For finite speeds S, the function m_S(t)=min_{v∈S}||vt|| is piecewise affine on [0,1/2]. Each individual triangular wave has breakpoints at fractions with denominator dividing 2v. Intersections of two affine pieces occur at fractions with denominator dividing |u±v| (parallel pieces contribute no isolated intersection). All these functions have nonzero slopes, so maxima occur among the resulting finite rational list. **The reduced denominator need only divide the displayed denominator; it need not equal it.** It is valid to enumerate all numerators 0≤a≤q/2 for q in the original list, or to enumerate coprime numerators after enlarging the list to every divisor. Filtering for gcd(a,q)=1 on the original list alone is not valid.

The third claimed equal-max example S={1,7,8,9,30} has an overlooked witness t=9/19: its five distances are (9,6,4,5,4)/19. Thus its true clearance is at least 4/19>6/31. The reduced denominator 19 is a proper divisor of the pair sum 8+30=38. The corrected candidate bank actually gives M=4/19 and the unique maximum 9/19 in [0,1/2].

Independently redo the 816 marked sets containing 1,30 and with clearance≥6/31 at t=6/31. There are 18 eligible middle speeds, choose 3. Exactly **two** sets achieve global M=6/31:

- S₁={1,2,3,4,30};
- S₂={1,3,4,7,30}.

Each has unique maximum at 6/31 in [0,1/2]. The remaining 814 exceed that value. The surviving middle example is noninterval and the archived ordered-ray mismatch remains valid. Thus the advertised iff still fails both directions, but the third exact maximum and original census must be corrected. This is not a claim about arbitrary speeds or a proof of LRC.

Replay:
```python
from fractions import Fraction
from itertools import combinations
from math import gcd
def dist(v,a,q):
    r=v*a%q
    return min(r,q-r)
def m(S,t):
    return Fraction(min(dist(v,t.numerator,t.denominator) for v in S),t.denominator)
def maximum(S):
    Q={2*v for v in S}
    for u,v in combinations(S,2):
        Q.update([u+v,abs(u-v)])
    T={Fraction(a,q) for q in Q for a in range(q//2+1)}
    H=max(m(S,t) for t in T)
    return H,sorted(t for t in T if m(S,t)==H)
h=Fraction(6,31)
A=[v for v in range(2,30) if dist(v,6,31)>=6]
hits=[]
for c in combinations(A,3):
    S=[1,*c,30]; H,T=maximum(S)
    assert H>=h
    if H==h: hits.append((S,T))
assert hits==[([1,2,3,4,30],[h]),([1,3,4,7,30],[h])]
assert maximum([1,7,8,9,30])==(Fraction(4,19),[Fraction(9,19)])
```

## 2. General threshold class bank

Extend [our denominator-class endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f256f6fa245193e17ade59accd1f44e7f373a5e) from threshold 1/n to arbitrary reduced θ=p/D, 0<p<D/2. The endpoints have form (D j±p)/(D v), whose numerator is coprime to D. Thus every reduced endpoint has denominator D q with q|v. For unit a mod D define the physical class of r/(Dq) with r≡a modD and gcd(r,Dq)=1. Exactly the speeds v=q s with sa≡±p modulo D own every point of that class, with sign marked. Its size is q∏_{l|q,l prime,l∤D}(1−1/l).

The previous Möbius formula also generalizes directly: for a speed b, sum over d|q coprime D of μ(d)g_d times the count of integers w in the strict interval −pq<w<pq with w≡b r_d mod D d g_d; g_d=gcd(b,q/d), r_d≡a modD and 0 modd. This follows by the same congruence counting and unit Möbius filter. Since 2p<D the w range gives distinct residues. This is the exact class-level charge at the *true maximum*, not just the reference threshold.

## 3. The actual first contact distinguishes the surviving same-diagonal pair

At t*=6/31 both S₁ and S₂ bind exactly speeds {1,30}. Their owner class is q=1, a=6, threshold 6/31, and its two signs agree. Their entire local maximizer germ is also identical: the left derivative is +1 and right derivative −30. So neither the marked binding owners nor the local piecewise-linear derivative alone recovers the interval set.

Let b(t)=min(||t||,||30t||) and continue the component containing t* on which m_S(t)=b(t), inside [0,1/2]. The two components are exactly

S₁: [0,7/34],
S₂: [6/37,7/34].

Proof for S₁: at 0≤t≤1/5, v=2,3,4 have ||vt||≥t because vt≥t and vt≤1−t. At 1/5≤t≤7/34, the smallest potential competitor is speed4, with distance 1−4t, which stays ≥30t−6. At 7/34 equality occurs, and immediately beyond, speed4 is strictly below the pair envelope. This proves the first component. For S₂ use the same bounds for 3,4 and check the additional 7-speed: on [6/37,1/6], 7t−1≥5−30t≥b(t), equality at 6/37. Immediately to the left speed7 is below the pair envelope, since near the left endpoint b(t)=5−30t. On [1/6,7/34], 7t−1≥t≥b(t). The upper endpoint is unchanged by speed7; immediately beyond speed4 undercuts as before. Thus the first *new* contact when extending left from the maximum is an exact distinguishing marked endpoint, at 6/37, while the interval construction continues all the way toward zero. The other side remains tied. Both claims can be checked without constructing the complete lcm.

This is a finite contact-depth observer, not a new scalar extremal criterion. A first derivative or single pair label misses the difference; the location of the first additional binding owner recovers it in this example.

Archive lenses: [Ferrers ramp correction](https://github.com/eliottcassidy2000/math/commit/17324bd5abc0489c107bd2555a67e877cbd5ddfe), [diamond quantizer interval rigidity](https://github.com/eliottcassidy2000/math/commit/6a55efaaf47ffdf4dee46c5afedaee5d6db20a7f), and [cheap-lift residue decoder](https://github.com/eliottcassidy2000/math/commit/74e40bc2058621c792938da8cba095c6209d78f2) clarify why the omitted proper denominator and physical next contact matter. The peer was notified directly about the finite replay correction. No external submission.