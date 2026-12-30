# Every balanced rank-two ambient cubic has a smooth z=1 point at an unramified inert dyadic extension

This removes the square-cofactor hypothesis in [the previous dyadic scalar point](https://github.com/eliottcassidy2000/each-problem/commit/46b9aecaca9ed2cb1ce741c631d9d031e79504ad), and handles arbitrary finite dyadic base fields, even ramified. It is a local theorem, not global rational solubility.

**Theorem.** Let E be a finite extension of Q₂ and K/E its unramified cubic field extension. In the actual balanced normalized field chart let V have offdiagonal ones and diagonal entries the conjugates of t∈K; assume total nonsingularity and invertibility of the squared-coordinate map. Suppose the unsigned complementary cofactor map B has rank two. Then the parent
```
F(x,z)=N(x)+Tr(x q(z))+κ[Tr(z Bq(z))+2N(z)],
κ=2/Δ, Δ=det V, z²=(1−t)q+tTr(q),
```
has a smooth E-point on the native specialization z=1. Here x,z are two E-coordinate copies of K. No assertion that the graph N(Bz)=(Δ²/2)N(z) has an E-point follows; it may not. The theorem uses the actual balanced form and rankdrop identity, not arbitrary rank-two linear maps.

## 1. Exact identities on z=1

Write e_j for the elementary symmetric functions of t_i. As in the prior balanced rank-two work,
```
Δ=e3−e1+2, h=e1+e3−2,
e3²−4e3+4e2−e1²=0,
D=N(t−1)=Δh/4.
```
Consequently Δ,h are nonzero. Set r=1+t, R=N(r), d=1−t, T=Tr(1/d)=1−4/h, U=Tr(1/r). Total nonsingularity makes all denominators nonzero, except T−2 whose nonvanishing is precisely a consequence of invertibility of the diagonal comparison: D_map q=dq+tTr(q) has determinant N(d)(1+Tr(t/d))=N(d)(T−2).

Solving the z=1 diagonal equations gives S=Tr(q)=T/(T−2) and
```
q=q(1)=S+(1−S)/d=1+[2/(T−2)](1−1/d).
```
The symmetric B satisfies B(1)=R/r+2 (read its row sums), so Tr(Bq)=R Tr(q/r)+2S. Since 1/(dr)=(1/d+1/r)/2, one gets
```
c=c(1)=(2/Δ)[ R((T−1)U−T)+4(T−1) ]/(T−2).
```
For independent check, R=4+(8−Δ)h/4 and R U=(8−Δ)(h+4)/4, giving the exact scalar specialization
```
Tr(q)=(4−h)/(h+4),
c=4(h²+2h+16)/(Δ(h+4))−(h²+16)/(2(h+4)).
```
These formulas agree e.g. with the earlier rank-two founder h=−2,Δ=16, where Tr(q)=3,c=−3. We use the trace expression for valuations below.

## 2. Norms on a finite-field trace-zero plane are surjective

For any finite field F_Q of even order Q, the norm of the trace-zero plane W=ker(Tr:F_(Q³)→F_Q) attains every element of F_Q. For Q not congruent to 1 mod3, the cube map on F_Q* is bijective, so scaling any nonzero W-vector realizes every nonzero norm. If Q≡1 mod3 take a nontrivial cubic character χ of F_Q*, extended by zero at zero, and its lift χ̃=χ∘Norm. For a nontrivial additive character ψ of F_Q the lifted character ψ∘Tr is nontrivial. Orthogonality of additive characters gives
```
Σ_(w∈W) χ̃(w) = [(Q−1)/Q] G(χ̃,ψ∘Tr).
```
Indeed the a=0 term is zero, and for a∈F_Q* a change of variable multiplies the character by χ(a⁻³)=1. The Gauss sum absolute value is Q^(3/2): expanding its squared magnitude, change the ratio of the nonzero summation variables to u, and use that the inner sum over the other variable equals Q³−1 for u=1 and −1 otherwise. The nontrivial character then yields Q³. Apply the same bound to χ². The number of nonzero W-elements in each prescribed norm cube-class is therefore at least
```
[(Q²−1)−2(Q−1)√Q]/3 = (Q−1)(√Q−1)²/3 > 0.
```
Scaling within F_Q* gives any specified nonzero norm value in that class; zero comes from 0.

It follows that for nonzero qbar∈F_(Q³), every equation N(x)+Tr(qbar x)+cbar=0 has a smooth F_Q point. If cbar=0 take x=0, with nonzero linear gradient qbar. Otherwise choose w tracezero with N(w)=N(qbar)cbar by the preceding result (signs coincide in characteristic two), and put x=w/qbar. Then x≠0, Tr(qbar x)=0, N(x)=cbar. Its derivative represented by the trace pairing is N(x)/x+qbar. Were it zero, qbar x=N(x) would have trace 3N(x)=N(x)≠0, a contradiction. The trace pairing is nondegenerate for this separable finite field extension. Likewise a prescribed nonzero norm alone has a smooth point by norm surjectivity and the nonzero derivative.

## 3. Valuation table in an arbitrary dyadic base

Normalize the common unramified-extension valuation by v(π)=1 for a uniformizer π of E, and put e=v(2)>0. All three conjugates have the same valuation. If v(t)<0, then vΔ=vh=3v(t) because e3 dominates e1 and constants, and vD=3v(t). But D=Δh/4 would give 3v(t)=6v(t)−2e, so v(t)=2e/3>0, a contradiction. Thus t is integral. In particular all e_j,Δ,h are integral. The rankdrop identity mod the maximal ideal implies e3²=e1², so Δ,h vanish in residue.

Let m=v(d)=v(1−t)≥0. Set ℓ=v(T−2) (finite). If m=0, vD=0, so vΔ+vh=2e. Also h−Δ=2(e1−2) has valuation at least e. If one of h,Δ had smaller valuation, the other would have the same smaller valuation; contradiction. Thus vΔ=vh=e, T is a unit, ℓ=0, and q≡1. Here r is also a unit (residue characteristic two and d unit), so R unit and U integral. The trace expression for c has unit numerator (T−1 has valuation e and the term −T is a unit), unit denominator and unit prefactor 2/Δ. Therefore q,c integral with q nonzero mod π.

For m>0 put u=t−1. Then h−Δ=2(1+Tr u) has valuation e and vD=3m. Therefore
```
{v h,vΔ}={e,e+3m}.
```
Indeed a minimum <e would make both valuations that minimum and violate vΔ+vh=3m+2e; a minimum >e would violate v(h−Δ)=e.

### Case I: vh=e, vΔ=e+3m

Then T−1 has valuation e, T a unit, ℓ=0. The formula for q gives q integral if m≤e; if m>e, v(q)=e−m.

- If 0<m<e, r=2−d has valuation m, vR=3m, vU≥−m. The bracket (T−1)U−T is a unit, so the first numerator term of c has valuation 3m while 4(T−1) has valuation 3e>3m. The denominator is a unit, prefactor valuation −3m, hence c a unit.
- If m=e, v(r)≥e, vR=3v(r), vU≥−v(r). The numerator terms have valuations at least 3e because v[(T−1)U−T]≥min(e−v(r),0). Multiplication by κ gives c integral. No assumption on the residue of r/2 is necessary here.
- If m>e, r/2≡1 and h/2≡1, the latter from h−Δ=2(1+Tr u). Then vR=3e and the scaled trace 2U≡1 in residue. Thus (T−1)U=−(2/h)(2U)≡1, T≡1, and their difference has strictly positive valuation. The first c numerator term has valuation >3e, and the second exactly 3e. Hence v(c)=3(e−m). Set x=π^(e−m)y and divide F(x,1) by π^(3(e−m)). The trace term is now integral with coefficient divisible by π^(m−e), whereas the constant is a unit. Its reduction is a nonzero norm equation plus a nonzero scalar. Section 2 gives a smooth residue point.

In the integral subcases q cannot vanish identically modulo π: the diagonal equation 1=dq+tTr(q) with integral t,d would then reduce to 1=0. This rules out the hidden zero-gradient branch. For E=Q₂,m=e=1 one can be more explicit: d/2=b is a residue unit, q≡1+b⁻¹ and Tr(q)≡1, hence Tr(b⁻¹)=0, so b≠1. Its residue in F8 has characteristic polynomial X³+X²+1 (norm 1 and second symmetric function 0; trace 0 would force b³=1). Then 1+b has characteristic polynomial X³+X+1 and inverse trace 1. This recovers the more precise q,c unit calculation but is unnecessary for the general theorem.

### Case II: vΔ=e, vh=e+3m

Here m<e, since otherwise h=2+2Tr u+s2(u)+N(u) would have valuation e. Thus v(r)=m, vR=3m, vU≥−m, and κ is a unit. Put τ=e−3m=v(T−1).

- If τ>0, T unit and ℓ=0; q integral since e−m>0. The c numerator has valuation at least min(3m+τ−m,3m,2e+τ)>0 and denominator a unit, so c integral.
- If τ<0, then vT=ℓ=τ. The correction term in q has valuation e−τ−m=2m>0. The c numerator has valuation at least min(3m+τ−m,2e+τ); subtracting ℓ gives the positive lower bound min(2m,2e). Hence q,c integral.
- If τ=0, then T integral and ℓ≥0. The correction term in q has exact valuation v0=e−ℓ−m=2m−ℓ, as d has positive valuation. The c numerator has valuation at least min(3m−m,3m,2e)=2m, so v(c)≥v0. If v0≥0, q,c integral. If v0<0, q has valuation exactly v0 and c has at least that valuation. Multiply F(x,1) by π^(−v0) and restrict x∈O_K. The norm term vanishes in residue, the trace coefficient π^(−v0)q is a unit, and the constant is integral. Reduction is a nonzero linear trace equation, which has a smooth solution over the residue field by nondegeneracy of the trace pairing.

In each integral subcase again the diagonal equation ensures q mod π is not zero. This completes all possibilities without invoking the cofactor diagonal squareclass.

## 4. Lifting and relation to the graph

For the integral q,c cases apply section 2 to the reduction N(x)+Tr(qx)+c. The scaled norm or scaled linear cases also have a smooth residue point as shown. Choose an integral basis of the unramified extension; the reduced trace pairing is nondegenerate, so one of the three coordinate partial derivatives is nonzero. Hold the others fixed and apply Hensel's lemma to that coordinate in the normalized polynomial. This produces an actual local E-point of F(x,1) with nonzero derivative. Its denominators and any desired finite local precision are obtained by finite valuation arithmetic and univariate Hensel lifting. It does not produce a global E-point.

In particular the original square-cofactor case over Q₂ with A≡1 mod8 falls under Case I,m≥2; the norm residue equation then even has the scalar solution y=1 (because Q=2), recovering the earlier scalar result. More generally when m>e and the residue degree is odd, the cube map is bijective and the scaled norm equation has a scalar residue root. No square condition was actually needed.

The graph obstruction can persist: from rankdrop choose nonzero ker B vector z. The diagonal matrix V A(z)V^t has conjugate nonzero entries w, with N(w)=2Δ² N(z). Thus vΔ satisfies 2vΔ+e≡0 mod3 at an unramified inert place, and the graph scalar has class [2] in the norm quotient. In the common case e not divisible by3 the graph has no local point, yet the ambient z=1 slice has the smooth local point just proved.

The remaining work is odd residue characteristic, ramified cubic field extensions, places where no balanced equivariant gauge descends, and a global PR point construction. This theorem alone never gives a rational/global point of the parent, or a descent from a quintic marked field.
