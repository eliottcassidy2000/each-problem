# Odd inert local ambient points in every balanced rank-two chart

This completes the local z=1 result at all **unramified cubic** nonarchimedean extensions when the balanced equivariant rank-two chart exists. The dyadic proof is [here](https://github.com/eliottcassidy2000/each-problem/commit/76a1211b4eab9c321e39ab4fccf90124b1aa22c7). This theorem is local, not a global rational point or a quintic descent.

Let E be a finite extension of Q_p for odd p and K/E its unramified cubic field. Retain the actual balanced gauge V with conjugate diagonal t_i, other entries one; total nonsingularity, squared-coordinate comparison invertibility, and B rank two. Use the same native parent and scalar z=1 section:
```
F(x,1)=N(x)+Tr(qx)+c,
q=1+[2/(T−2)](1−1/d),
d=1−t, T=Tr(1/d)=1−4/h,
Δ=e3−e1+2, h=e1+e3−2,
D=N(t−1)=Δh/4, κ=2/Δ,
c=4(h²+2h+16)/(Δ(h+4))−(h²+16)/(2(h+4)).
```
All identities were derived in the preceding rank-two local paper from the balanced diagonal map and the rankdrop polynomial e3²−4e3+4e2−e1²=0. In particular q is defined (the comparison determinant is N(d)(T−2)≠0). We use also c=κ[Tr(Bq)+2].

## 1. Residue-field point tools, including characteristic three

For any finite field F_Q, the norm from the cubic extension on the trace-zero plane is surjective onto F_Q. The dyadic paper's proof actually works in all characteristics: when the cube map on F_Q* is bijective, scaling any nonzero trace-zero vector reaches every nonzero norm; otherwise a nontrivial cubic character lifted by norm, additive-character orthogonality on the trace-zero plane, and the elementary Gauss sum bound give at least (Q−1)(√Q−1)^2/3>0 vectors per nonzero norm cube-class. This includes characteristic three because the trace is surjective for every finite separable extension (even when Tr(1)=0). The Gauss-sum proof does not require Tr(1)≠0, only a nontrivial additive character composed with the surjective trace.

It follows that for qbar≠0 and any cbar, the residue-field equation
```
N(x)+Tr(qbar x)+cbar=0
```
has a smooth point. If cbar=0 take x=0. Otherwise take N(x)=−cbar and Tr(qbar x)=0 using the preceding norm theorem on w=qbar x. The trace gradient is N(x)/x+qbar. In characteristic not three, vanishing would force Tr(qbar x)=−3N(x)≠0. In characteristic three, the cube map on F_Q* is bijective. Each of the Q+1 projective lines in the trace-zero plane contributes a unique scaled vector w with the desired nonzero norm. Thus there are Q+1 distinct candidate x, of which at most one can have zero gradient (it would be x=−N(x)/qbar, with N(x) prescribed). Choose any other. This repairs the characteristic-three gradient subtlety. A nonzero prescribed norm alone has a smooth point; a nonzero linear trace form with arbitrary constant has a smooth point by nondegenerate residue trace pairing.

## 2. Integral t and the case m=v(1−t)=0

Use the common valuation of the unramified extension. If v(t)<0 then e3 dominates e1 and constants, giving vΔ=vh=3v(t) and vD=3v(t). Since 4 is a unit, D=Δh/4 would yield 3v(t)=6v(t), impossible. Hence t is integral.

For m=0, d is a unit, so D is a unit and Δ,h are both units. T=1−4/h is integral; set ℓ=v(T−2)≥0. The diagonal expression for q shows:

- If ℓ=0 then q integral. Its residue cannot be zero by 1=dq+tTr(q) with integral coefficients. B is integral and κ a unit, so c integral.
- If ℓ>0 then t must be a unit: otherwise e1,e3 have positive valuation, h≡−2, T≡3, and T−2≡1. Since 1−1/d=−t/d is then a unit, v(q)=−ℓ. Integral B and unit κ give v(c)≥−ℓ.

In the integral case the norm-plus-trace residue theorem applies. In the negative case multiply the polynomial by π^ℓ and take x integral; the norm term vanishes in residue, the trace coefficient π^ℓ q is nonzero and the constant integral. The linear residue theorem applies. Both give a smooth local lift.

## 3. m>0, residue characteristic not three

Write t=1+u, v(u)=m. Then h=2+2Tr u+s2(u)+N(u) is a unit, hence vΔ=3m from D=Δh/4. Also h≡2, T≡−1, T−2≡−3 unit. The diagonal formula gives v(q)=−m. In the scalar formula for c, h²+2h+16≡24 and h+4≡6 are both units for p≠2,3, so the term with Δ denominator dominates and v(c)=−3m. Set x=π^(−m)y and divide by π^(−3m). The trace correction acquires positive valuation m, the constant is a unit, and reduction is a nonzero prescribed norm. It has a smooth residue point.

## 4. m>0, residue characteristic three (arbitrary ramification)

Put e=v(3)>0. Again h is a unit and vΔ=3m. Let δ=h−2, so vδ≥m, and ℓ=v(h+4)>0. Since T−2=−(h+4)/h, the q formula gives
```
v(q)=−m−ℓ.
```
Write the scalar constant with one denominator:
```
c=[8V−Δ(h²+16)]/[2Δ(h+4)],
V=h²+2h+16=24+6δ+δ².
```
Here h²+16 is a unit (residue 2), and 2,8 units. There are two valuation regimes.

### (a) 2m≤e
All three terms of V have valuation at least 2m; Δ(h²+16) has valuation 3m>2m. Thus
```
v(c)≥2m−3m−ℓ=−m−ℓ=v(q).
```
Multiply F(x,1) by π^(m+ℓ), take x integral, and reduce. The norm term vanishes, trace coefficient is a unit, constant is integral. The nonzero linear residue equation gives a smooth point.

### (b) 2m>e
Now 24 has valuation e and the two correction terms have strictly larger valuation, so v(V)=e; also 3m>e. Hence the numerator of c has exact valuation e and
```
v(c)=e−3m−ℓ.
```
Consider the three subcases:

- **m>e.** Since h+4=6+δ and vδ≥m>e, ℓ=e. Then v(c)=−3m. Scale x=π^(−m)y and divide by π^(−3m). The trace term has positive residual valuation m−e and the constant is a unit; the norm-only residue equation is smooth-soluble.
- **e/2<m<e.** Since ℓ≥m, scale x=π^(e−2m)y and divide by π^v(c). The trace coefficient is a unit, and the norm term has residual valuation 2e−3m+ℓ≥2e−2m>0. This is a smooth-soluble linear residue equation.
- **m=e.** Again ℓ≥e, with the same scale x=π^(−e)y. If ℓ>e the norm residual valuation ℓ−e is positive, yielding the linear case. If ℓ=e the norm, trace and constant all have residual valuation zero, and the trace coefficient is a nonzero residue element. Apply the norm-plus-trace theorem of section 1, with its characteristic-three gradient exception already handled.

## 5. Smooth lift and scope

In every scaled reduction one of the actual coordinate partials in an integral basis of the unramified extension is nonzero, by the residue trace pairing and the smoothness checks above. Fix the other two coordinates and apply the ordinary univariate Hensel lemma in that coordinate of the normalized polynomial; undo the scale. This yields a smooth E-point on the original z=1 ambient section. The case scalings and any finite requested precision are explicit valuation and bounded Hensel operations.

Combining this with the preceding dyadic theorem proves ambient local solubility at z=1 for every unramified cubic K/E of p-adic fields and every balanced equivariant rank-two physical chart satisfying the stated guards, without a cofactor squareclass hypothesis. The graph norm gate can still fail at such places; none of these arguments supplies a graph point. The outstanding local places include ramified cubic extensions and places where the balanced equivariant gauge is unavailable. Global solubility over the marked field and descent from it remain separate arithmetic problems. No unrestricted PR cubic theorem follows.
