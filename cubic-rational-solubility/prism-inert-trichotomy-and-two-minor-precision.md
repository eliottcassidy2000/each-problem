# Inert places on cyclic cubic norm surfaces: the exceptional gate is exact

Let K be a nonarchimedean local field of characteristic zero and L/K unramified cubic, with uniformizer π of K, residue fields k⊂l. For a,b,c integral in L and d a unit, consider

    T₀T₁T₂ = N(aT₀+bT₁+cT₂+dT₃).

On the open T₀T₁T₂≠0 take the value v(T₁/T₀) mod 3. This is the unramified norm quotient (up to generator convention for the cyclic algebra). It also equals either of the cyclically shifted values because the valuation sum is zero mod 3. See [Elsenhans–Jahnel §§2–3](https://arxiv.org/pdf/1312.2572#page=3) for the global family, the Brauer class and the vanishing direction.

**Exact dichotomy.** If none of a/d,b/d,c/d reduces into k, the only possible value is 0. If at least one does, **all three values occur**, including over residue fields of size two or three. Moreover a single residue point then supports both nonzero values on different lifts. No global solubility conclusion is intended.

**Necessity.** Use primitive integral coordinates. A nonzero value forces the three valuations to be pairwise distinct mod 3, hence at most one coordinate among the first three is a unit. At least one is a unit, since otherwise the last would be a unit and the norm would be a unit. Reducing the linear form (its norm is not a unit) now puts the corresponding coefficient divided by d in k.

**Construction.** Cycle so a/d is the exceptional one. Take t₀ integral in K with a+d t₀=πA. Set T₀=1. For (i,j)=(1,2) or (2,1), put T₁=π^i u,T₂=π^j w,T₃=t₀+πs. The exact divided equation is

    u w = N(A+π^(i−1)b u+π^(j−1)c w+d s).

Fix the unit on the exponent-one coordinate to 1. Choose s mod π so the argument is nonzero mod π; at most one residue is forbidden. The unit on the exponent-two coordinate is now determined mod π and its equation has derivative 1 there. Hensel lifts it, proving both nontrivial classes at the very same raw reduction [1:0:0:t₀].

For zero, take T₁=T₂=t and T₃=t₀+st with b+c+ds a unit (again at most one excluded residue). Modulo π the equation is t²−t³N(b+c+ds)=0 with simple nonzero root 1/N(b+c+ds): derivative −t. Lift. The constructions work on the open, even if the surface has other singular points.

## An explicit depth at other nonsplit places

Allow any cubic local field extension of ramification index e, with coefficients cleared by a scalar η in K of nonnegative valuation. Write M for the 3×4 matrix of the integral coefficients η(a,b,c,d) in an integral basis, and δ_i=v(det M_{omit i}) for i=0,1,2. If a determinant vanishes, its kernel gives a K-point on T_i=0. Otherwise for primitive solutions we have

    v(T_i) ≤ 3δ_i + 3 − 3/e.

Indeed with s_i=v(T_i) and v extended with v(π)=1, v(ηℓ)=v(η)+Σs_i/3 for the original linear form ℓ. If s_i≥δ_i+1 and v(ηℓ)≥δ_i+1, then all three integral coordinates of ηℓ and the omitted-column term are divisible by π^(δ_i+1). Cramer forces all remaining T's divisible by π, impossible. Thus either s_i≤δ_i or Σs_i/3 ≤ δ_i+1−1/e by discreteness. No coordinate in the first three can vanish because of the boundary-kernel test.

Taking the **second smallest** of these three bounds and adding 2v(3)+1 suffices to read the norm class on any occupied projective residue cell: the two bounded coordinates give an oriented cyclic ratio and their relative errors are cubes by Hensel at 1. In the unramified case just one extra digit suffices. This is a precision bound on the value, not a test that truncated points lift. For occupied-cell counts see [the multiplicity argument](https://github.com/eliottcassidy2000/each-problem/commit/30836bddba39d6ef0c3e7baea2aa44602adba9f9).

## Rational example and replay

Take θ³+θ²−2θ−1=0, an irreducible cyclic cubic (discriminant 49) inert at 3. The columns of

    [  6/5  −1/10  −1/10  1 ]
    [−3/10  −1/10    2/5  0 ]
    [−3/10    2/5  −1/10  0 ]

in basis 1,θ,θ² have first three deletion determinants −3/20,3/20,−3/20. The three rational points (1,1,1,0), (1,3,9,0), (1,9,3,0) have linear forms 1,3θ,3θ² respectively. Thus all three classes occur already on global points and the latter two coincide modulo 3. Smoothness is certified by empty projective gradient locus modulo 11, equivalently the four unit ideals below.

```python
from sympy import Matrix, symbols, expand, groebner, Integer
x,y,z,t=symbols('x y z t')
A=Matrix([[0,0,1],[1,0,2],[0,1,-1]])
P=Matrix([[1,1,1],[1,3,9],[1,9,3]])
M=(Matrix.diag(1,3,3)*P.inv().T).row_join(Matrix([1,0,0]))
u,v,w=M*Matrix([x,y,z,t])
F=expand(40**3*(x*y*z-(u*Matrix.eye(3)+v*A+w*A**2).det()))
g=[F.diff(s) for s in (x,y,z,t)]
for s in (x,y,z,t):
    assert groebner([h.subs(s,1) for h in g],x,y,z,t,modulus=11).contains(Integer(1))
```
