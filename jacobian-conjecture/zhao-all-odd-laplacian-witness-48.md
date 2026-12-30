# Transfer S128c112 — explicit nonzero Zhao witnesses at every odd order on one fixed point

This is a deduction from the public 24-variable construction, not a priority claim for the underlying Jacobian map or the Vanishing Conjecture counterexample. It answers the archived [S128c112 explicit-m challenge](https://github.com/eliottcassidy2000/math/blob/40e1e20f9ee113245f8e4e4b22ecd798fa1ffbfc/agents/broadcast/MSG-2600-from-kind-pasteur-2026-07-20-kind-pasteur-s128c112-thm-143.md) at **unboundedly many explicitly specified m**, without expanding large powers. Use the exact pinned [24-variable cubic map](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt) and its [stable-equivalence derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md). Let H be its cubic nonlinear part, and let G_s=I+sH. The derivation proves det JG_s=1 for every s: the dehomogenized nonlinear Jacobian is nilpotent and homogenization preserves that (the last coordinate has zero nonlinear part).

Define in 48 variables (u,v), each in C^24,
```
T(u,v)=(x,y)=(u+iv,(u−iv)/2),
P(u,v)=y·H(x).
```
This P is homogeneous quartic. Since T^T S T=I for the block-swap matrix S, I+s∇P is T^−1 conjugate to (x+sH(x),(I+sJH(x))^T y); its Jacobian determinant is 1 for all s by block triangularity. Thus Hess P is nilpotent identically.

Choose the **single fixed point** z*=T^−1(ξ,e1), where ξ=(1,1,0,0,...,0,1) in the published 24-coordinate order (last coordinate the homogenizer), and e1=(1,0,...,0). For k=2,3,... put m=2k−3. Then
```
(Δ^m P^(m+1))(z*) = 2^m m! (m+1)! binom(2k,k) / 2^k  > 0.
```
For even m≥0, the same value at z* is zero (this is not a polynomial identity for those m). In particular m=1,3,5,7 give respectively 6, 2880, 12096000, 204838502400. No eventual vanishing is possible.

## Proof of the first inverse coordinate

The original F in the linked derivation, with inputs (x,y,z) and outputs (a,b,c), has u0=1+xy. Set the target a=0 in the formal inverse at zero. Since u0 is a unit, F1=0 forces z=−y²(4+3xy)/(1+xy)². Then F2=y=b exactly, and substitution into F3 gives
```
c=x(2+xy)/(1+xy)^2,
bc=1−(1+bx)^−2,
x=((1−bc)^−1/2−1)/b
```
with the branch of the square root whose constant term is 1. The apparent denominator b cancels formally.

The published normalized f has target (c/2,b,a). Seven literal BCW moves preserve the first three inputs of the inverse on the section where all auxiliary outputs are zero: a move changes only one old output by a product of the two new output coordinates, so that product is zero here. The new source shift adds only the two new auxiliary inputs. This statement remains true iteratively even where a later move changes an earlier auxiliary output, by backward inversion.

In the published 24-variable map with homogenizer fixed at 1, write X for the 17 low-degree variables and W for the six unipotent auxiliaries. The equations for G_s inverse at ξ are
```
X+sR2(X)+sBW=Y,  W−sγ(X)=0,
Y=(1,1,0,...,0).
```
Consequently X+sR2+s²Bγ = Y, or X=s^−1 f_low^−1(sY). Thus the original targets are a=0,b=s,c=2s and the first coordinate of G_s inverse is
```
g(s)=((1−2s²)^−1/2−1)/s²
    = sum_(k≥1) binom(2k,k) s^(2k−2)/2^k .
```
The expression is a formal power series with constant term 1, with every positive even coefficient nonzero and every odd coefficient zero. No singular division at s=0 occurs.

## Turn the inverse into literal Laplacian evaluations

Use Zhao's [Hessian Nilpotent Polynomials and the Jacobian Conjecture, Theorem 3.4](https://arxiv.org/abs/math/0409534): for HN P, the inverse of I−t∇P is I+t∇Q_t with
```
Q_t = sum_(m≥0) t^m Δ^m P^(m+1)/(2^m m!(m+1)!).
```
We use t=−s, so a coefficient of s^(m+1) has sign (−1)^(m+1). Project the inverse map to x1=u1+iv1, i.e. apply D=∂/∂u1+i∂/∂v1 to the displayed potential coefficient. This D is exactly ∂/∂y1 in (x,y) coordinates: D x=0 and D y=e1. In the same coordinates, Δ=2Σ_j ∂x_j∂y_j. Since P is linear in y, Δ^m P^(m+1) is also linear in y. Therefore its derivative D at z* equals its value at z* (where y=e1). The first x-coordinate of the inverse depends only on ξ, not on the choice of y. Substitution of g(s) now gives the stated exact evaluations; the sign is positive for odd m. Even m yields zero on this single point from the odd coefficient of g(s).

The proof supplies an actual point and exact nonzero values at arbitrarily large order, not merely an inference that a nonpolynomial inverse implies one unspecified obstruction. No huge dimension-dependent cutoff is needed.

## Independent literal coefficient replay

I independently parsed the pinned cubic_map.txt and recursively computed the first inverse coordinate through s^20 using exact integers, confirming all 21 coefficients. Multiply coefficient r by 6^r to avoid fractions (all cubic coefficients have denominator dividing 6); if A_r is this integer vector, the inverse recursion is
```
A_0=ξ;
(A_r)_i = − Σ_(c X_j X_k X_l in H_i) (6c) Σ_(a+b+d=r−1) (A_a)_j (A_b)_k (A_d)_l.
```
This is independent of the stable-equivalence simplification above. For example A_2[1]=54, A_4[1]=3240, A_6[1]=204120, A_20[1]=1259360918305910784; divide each by 6^r. The first four literal Laplacian values follow; additionally the binomial expansion can be verified coefficientwise by (1−2s²)(1+s²g(s))²=1 with the unit branch. All-order nonvanishing follows from the exact algebraic formula and Zhao's theorem, not finite extrapolation.

The external 24-coordinate map is reused verbatim by its pinned link, and the quadratic normalization and reduction chain are its authors' construction. The present derivation is a fixed-point all-order evaluation for its 48-coordinate symmetric lift. It makes no claim of dimension minimality. A separate user-mentioned 20-coordinate compression would require its own pinned formula and coefficient transport before claiming an analogous forty-variable result. No claim about the plane Jacobian problem.