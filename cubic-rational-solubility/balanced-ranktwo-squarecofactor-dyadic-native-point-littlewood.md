# Balanced rank-two square-cofactor chart: explicit native dyadic ambient point

A positive **local** slice under the stated all-one square guard, not a global genus-one decision or a claim that every actual transitive form meets this guard. It complements the [balanced rank-two integrality theorem](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec), [rank-two sextic gate](https://github.com/eliottcassidy2000/each-problem/commit/c5b1e2f82f8ddd12117d24f3089ed863289e4084), and [separate-orbit native founder point](https://github.com/eliottcassidy2000/each-problem/commit/0be9054940611b7a4610991fdf9f65547609dcbf).

## Setup and weighted projection

Let K/E be a cyclic cubic field, characteristic zero. Work in the actual balanced equivariant gauge V diagonal t_i (conjugates of t), offdiagonal ones, assumed totally nonsingular. The squared-coordinate map is invertible. Put e_j the elementary symmetric functions of t_i, a=e3−e1, Δ=det V=a+2, d=t−1, r=1+t, α=a+2t, R=N(r). For the unsigned complementary cofactor matrix B, diagonal entries t_jt_k+1 and offdiagonal t_l+1, one has the exact native formula
```
B(z)=(α/r) z+(R/r) Tr(z/r).
```
Indeed subtract the rank-one matrix with entries R/(r_i r_j): the offdiagonals cancel, leaving diagonal α_i/r_i by multiplication by r_i. If t is not scalar then α≠0; rank drop of B is equivalent by the determinant lemma to 1+R Tr(1/(rα))=0. The kernel is then k=1/α, and for z=k w the graph norm equation becomes
```
Bz=(w−m)/r, m=−R Tr(w/(rα)),
N(w−m)=η N(w), η=Δ² N(r)/(2N(α)).
```
This is a weighted projection removing a literal native trace, not a generic circulant ansatz.

The parent cubic in the balanced chart is
```
F(x,z)=N(x)+Tr(x q(z))+κ(Tr(z Bq(z))+2N(z)),
κ=2/Δ,
q solves z²=(1−t)q+t Tr(q).
```
The graph plane x=−κ Bz has norm ratio N(Bz)=(Δ²/2)N(z) and may fail locally.

## Rank-two and squareclass identity

Rank B=2 gives the symmetric identity e3²−4e3+4e2−e1²=0. Put h=e1+e3−2. Then
```
e1=(h+4−Δ)/2, e3=(h+Δ)/2,
e2=1+(4−Δ)h/4, D=N(t−1)=Δ h/4.
```
In the normalized inverse cofactor matrix of the [balanced six-cycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/ca87267dab786115589b6a374c26df8bd99ce5ec), the three diagonal squares are
```
A_i=1−Δ d_i/D=(h+4−4t_i)/h.
```
Here D,Δ,h are nonzero by the full-spark guards. Write S_A=Tr(A), P_A=s2(A), T_A=N(A). Direct substitution gives
```
S_A=1+(4+2Δ)/h,
T_A=−1+(4−2Δ)/h,
P_A=−1+8/h+16Δ/h².
```
Consequently S_A²−2P_A−T_A²=2, or Tr(A²)−N(A)²=2. In the all-one normalized cofactor-square branch, explicitly assume A=s² for some s∈K*. Then the exact additional native arithmetic condition is
```
Tr(s⁴)−N(s)^4=2.
```
In particular if p=Tr(s), q=s2(s), r0=N(s), it becomes
```
(q−p²)²=(p r0−1)²+(p²−r0²)²/2.
```
This equation is derived from actual balanced diagonal normalization and rank loss, not from generic rank-two cyclic linear maps. No inference is made that every physical cofactor squareclass pattern implies A=s²; the guard is explicitly part of the theorem.

## Dyadic rigidity under the square guard

Now specialize locally to E=Q₂ and K its unramified cubic field, with 2-adic valuation normalized by v(2)=1. Assume A=s² as above. The equation Tr(s⁴)−N(s)^4=2 forces s a unit: if v(s)<0 the norm-fourth-power term has valuation 12v(s), strictly smaller than the trace's lower bound 4v(s), and if v(s)>0 both terms have valuation at least four. Both contradict v(2)=1.

Write s=ω+2a0 with ω a Teichmüller seventh root of unity. Modulo 8, s⁴=ω⁴ and N(s)^4=1, so Tr(ω⁴)=3 mod8. If ω≠1 its trace is one of the two period sums ω+ω²+ω⁴ satisfying X²+X+2=0 (the complementary period sums to −1 and their product is 2). The two roots modulo8 are 2,5, neither 3. Thus ω=1, s≡1 mod2. Write A=1+4b with b=a0+a0². Modulo 2, Tr(b)=0. Expand the rank-drop identity for A=1+u b, denoting S=Tr(b), P=s2(b), N=N(b):
```
P+(u/2)(N+SP)+(u²/4)(P²+2SN)+(u³/2)PN+(u⁴/4)N²=0.
```
With u=4 this yields P≡0 mod2. If b mod2 were nonzero in F8 and had trace and second symmetric function zero, its characteristic polynomial would be X³+1; so b³=1. As F8* has order7, this forces b=1, contradicting trace zero. Hence A≡1 mod8.

A≠1 by Δd/D nonzero. Put k=v(A−1)≥3 and write A=1+u b, u=2^k, b a unit. The displayed expansion first gives P even and then v(P)=k−1: N is a unit, the term (u/2)(N+SP) has exactly that valuation, and all later terms have strictly greater valuation. Also
```
S_A+T_A=4+2u S+u²P+u³N,
S_A−T_A−2=−u²(P+uN).
```
Thus h=8/(S_A+T_A) has valuation one, and Δ=(h/4)(S_A−T_A−2) has valuation 3k−2. In particular the graph norm scalar Δ²/2 has valuation 6k−5≡1 mod3. No nonzero graph point exists over Q₂ because all field norms have valuations multiples of three.

## Uniform positive ambient slice at z=1

Despite that obstruction, the parent cubic has a smooth Q₂ point on the native specialization z=1, with x a scalar multiple of the field unit 1. Here are exact valuations and the univariate Hensel compiler.

Let e=1−t=h(A−1)/4. Hence v(e)=k−1 and v(r)=1. Put T=Tr(1/e), U=Tr(1/r). Since N(t−1)=D and s2(t−1)=Δ−D,
```
T=1−Δ/D=1−4/h.
```
It is a unit with v(T−1)=1. As r/2≡1 mod2, Tr((r/2)⁻¹)≡1 mod2, so v(U)=−1. Meanwhile R=N(r) has valuation three.

The diagonal map q=q(1) solves 1=e q+t Tr(q). Write S=Tr(q). Solving gives
```
S=T/(T−2), q=S+(1−S)/e.
```
Thus S is a unit, v(1−S)=1, and v(q)=2−k<0. Because B symmetric, B(1)=R/r+2, and Tr(Bq)=R Tr(q/r)+2S. The reciprocal identity 1/(er)=(1/e+1/r)/2 gives
```
Tr(Bq)+2 = [ R((T−1)U−T)+4(T−1) ]/(T−2).
```
The first bracketed term has valuation at least four: (T−1)U and T are both units with odd residue, hence their difference is even. The second has valuation exactly three, and the denominator is a unit. Consequently
```
v(c(1))=v((2/Δ)(Tr(Bq)+2))=6−3k.
```
Set q'=2^(k−2)q and c'=2^(3k−6)c(1), both integral units. On the one-dimensional scalar slice x=2^(2−k)y·1 with y∈Q₂, divide F(x,1) by 2^(6−3k). The equation becomes the **native univariate polynomial**
```
y³ + 2^(k−2) Tr(q') y + c' = 0.
```
Its reduction is y³+1 over F2, with simple root y=1. Hensel gives an actual scalar x in Q₂, and the derivative along that scalar direction is nonzero. This is a smooth ambient Q₂ point on z=1, not merely an unproved point on the locally impossible graph. For finite local precision the root can be produced by ordinary bounded Hensel lifting of this single cubic. The argument is specific to the unramified cubic over Q₂; arbitrary local E/Q₂ with larger residue field or ramification is not asserted.

For reference the z=1 scalar cubic is even simpler symbolically:
```
S=(4−h)/(h+4),
c(1)=4(h²+2h+16)/(Δ(h+4))−(h²+16)/(2(h+4)).
```
Indeed R=4+(8−Δ)h/4 and R U=(8−Δ)(h+4)/4, which reduce the previous trace expression to these coefficients. This exact scalar formula holds generally under the balanced rank-two guards and supplies an additional fixed-degree rational-root gate; locally above the square guard makes its dyadic Newton/Hensel branch automatic.

The result handles one genuine bad-place ambient check for the stable-triple arithmetic approach when its supplied field has a Q₂ place and the square guard holds there. Other bad places, a global E-point, descent to Q, the δ-diagonal squareclass case and the arbitrary transitive realization remain open. Neither graph critical sextic is expected to yield a low-degree point in this inert-2 case, since the graph is locally insoluble while the ambient scalar section is proved locally soluble.
