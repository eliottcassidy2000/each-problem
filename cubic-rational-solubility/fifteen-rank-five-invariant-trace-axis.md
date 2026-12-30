# The invariant trace-axis cubic in the balanced rank-five internal frame

This uses the verified [parent interpolation identity](https://github.com/eliottcassidy2000/each-problem/commit/e612eec28a5bb2f8746f503a1d292e993ee96588) and the [common Cayley quadratic](https://github.com/eliottcassidy2000/each-problem/commit/f71202fee1b99bf6fc279c0e889ab53b727b579a). It gives a small exact arithmetic target in the remaining equal-root branch, not a rational-point proof.

Keep the nine cross lifts P_ij=(e_i-f_j,t_ij), with common height mean m, and the two cubic freedoms κ_R=F(sum_j P_ij), κ_C=F(sum_i P_ij), using **the same positive orientation of P on rows and columns**. Normalize F(v)=1 and depress t. Let C0 be the row shift constant in the Cayley equation:
C0=−3Σ B_jk t_i +54 t1t2t3, Δ(κ)=(κ+C0)^2+4 Π L_i.
The same shift and discriminant apply with the same positive orientation to the three column forms; if instead one uses negated cross lifts for the swapped shores, κ_C and C0 both change sign.

On the quotient trace direction z0=(1,1,1,−1,−1,−1), with five-coordinate chart (1,1,1,−1,−1), the exact restriction of the parent is
```
F(t,z0)= t^3 − 27 m^2 t − 54 m^3 + (κ_R+C0)+(κ_C+C0)
       = (t−6m)(t+3m)^2 + r_R+r_C.
```
Here r_R=κ_R+C0 and r_C=κ_C+C0, satisfying the same squared equation r_R²=r_C²=−4ΠL_i. The identity follows by evaluating the constant-coefficient Q,C reconstruction: Q(z0)=−27m², and with κ_C=0 the cubic evaluation is κ_R+2C0−54m³. The added second freedom is +κ_C on z0 because it is +κ_C x1 x2 x3 in the positive-column convention. All identities hold exactly after polynomial expansion; none requires a square root choice.

For reproducibility, in the parent-reconstruction script of the cited identity, use the NEGATIVE column sum with evaluation zero (already its convention for κ_C=0). Add these two assertions immediately after computing C0:
```python
assert S.expand(ev(Q,[1,1,1,-1,-1])+27*m**2)==0
assert S.expand(ev(C,[1,1,1,-1,-1])-k-2*C0+54*m**3)==0
```
Both evaluated to zero in integer sparse-polynomial arithmetic.

If roots are opposite, r_R+r_C=0, the trace axis supplies the two explicit points t=6m and t=−3m. The peer's physical incidence gate instead points to EQUAL roots, so this easy witness is in the wrong branch unless a different physical chart permits opposite roots.

For equal roots r_R=r_C=r, the trace axis is the cubic
t³−27m²t−54m³+2r=0, with discriminant 108 r (54m³−r).
The ordinary fourth-node guards imply r≠0. This is one literal cubic field equation, not the six separate Cayley square-class searches. For the unordered partition the line itself descends (summing three row minus three column coordinate vectors changes sign under exchanging shores); after ordering shores along a degree at most two extension, normalization by the unique relation and the depressed vertical coordinate make m and the literal point calculations defined over that chart field. A quadratic-extension point descends by its usual secant, but a genuine cubic root does not. No claim that the equal-root cubic factors, nor that a positive extension point over a degree-prime-to-three partition field suffices for the original fourfold.