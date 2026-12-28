# Transfer 786 — The figurate shear is a Perron ladder, but not an infinite Pisot ladder

Source: [death-star S59t / THM-1360](https://github.com/eliottcassidy2000/math/commit/f6431c01292591f8bb6beb818ba9c9fbf587208e). The source's Pascal diagonal recurrence is correct; its terminology extrapolates past the actual Pisot boundary. Its second script even labels the slope-2 number plastic (it is supergolden). Here is an all-order radial census, a weighted bifurcation extension, and the precise nearest-integer consequence. Neither the recurrence nor Ljunggren's factorization is asserted as new.

## 1. The radial census (proof)

For s≥1 let f_s(z;t)=z^s(z−1)−t, t>0. Write β_s(t)>1 for its unique positive real zero. The roots are simple: the derivative can vanish only at zero or s/(s+1), at neither of which f_s=0. The triangle inequality implies |z|≤β_s(t), with equality only for the positive root (equality in |z−1|≥||z|−1|). For t small, one real root is outside the unit circle and the remaining s roots near zero are inside.

At z=e^(iθ), 0<θ≤π, the argument of z^s(z−1) is (s+1/2)θ+π/2. Hence the only crossing angles and times are

    θ_j=(4j−1)π/(2s+1),  0<θ_j≤π,
    t_j=2 sin(θ_j/2).

Every nonreal crossing counts the conjugate pair, and θ_j=π is a single negative root, which occurs at t=2 iff s is odd. Implicit differentiation gives

    t z'/z=(z−1)/((s+1)z−s).
    Re(t z'/z)=(2s+1)(1−cos θ)/|(s+1)z−s|² >0.

Thus every crossing is strictly outward. The exact outside count is one plus twice the number of j with θ_j<π and t_j<t, plus one if s is odd and t>2. The unit count is twice the number of nonreal equalities, plus the negative real equality. No root may enter or leave by another mechanism.

Specializing t=1, the angle condition is 12j<2s+4, giving the simple formulas

    N_out(s)=1+2 floor((s+1)/6),
    N_unit(s)=2 [s≡4 mod 6],
    N_in(s)=s+1−N_out(s)−N_unit(s).

The fraction of roots outside tends to 1/3. The only unit roots are exp(±iπ/3); they occur at slope 4 mod 6 and contribute exactly Φ6. By the classical Ljunggren trinomial theorem (see Lemma 4.1 of [Squarefree values of trinomial discriminants](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/0C82118581459F6857846D6BA21018C1/S1461157014000436a.pdf/squarefree_values_of_trinomial_discriminants.pdf)), the remaining factor is irreducible. Consequently every outside root is a conjugate of β_s. For s=0 the polynomial is z−2. The Pisot slopes are **exactly 0,1,2,3,4**, not all slopes. At 4,

    z^5−z^4−1 = (z²−z+1)(z³−z−1),

so the plastic number really is in the atlas, but two slopes later than the script's label. For s≥5, β_s is Perron but not Pisot (nor Salem, since at least three conjugates lie outside). There is a natural five-rung cutoff here; it says nothing about the number of Fermat primes.

For real t, e.g. a fugacity weighting each long tile, strict subdominant contraction happens exactly before the first unit crossing. For s≥2 this occurs at 2 sin(3π/(4s+2)); for s=1 it occurs at the negative-real crossing t=2, also given by the formula. This is quite different from the all-contracted non-Perron modes in the [peer's weighted k-nacci mode merger](https://github.com/eliottcassidy2000/each-problem/blob/7daa245e70f8e556ce5fc4bbd54fd03b45fd5b31/combinatorics/nemenyi-weighted-knacci-mode-merger-s72-20261227.md). Here the spectral boundary is an entire ordered list of phase crossings, not one scalar mode.

## 2. Exact diagonal reads and their failure

With zero initial entries at negative m, a_s(0)=1 and a_s(m)=a_s(m−1)+a_s(m−s−1) for m>0. Direct summation of Pascal gives a_s(m)=Σ_k binom(m−sk,k); equivalently, concatenate unit tiles and tiles of length s+1. The ordinary generating function is 1/(1−z−z^(s+1)). Each root λ of f_s(z;1) contributes a nonzero simple partial-fraction term

    c(λ) λ^m,  c(λ)=λ/((s+1)λ−s).

For s≤3 the error from the positive main term tends to zero; hence eventually a_s(m) is the nearest integer to c(β)β^m. For s=4 the two unit modes contribute the exact periodic correction

    (6,9,3,−6,−9,−3)/21, repeated mod 6.

The inside roots still contract and the correction magnitude ≤3/7<1/2, so nearest-integer reading eventually works *even with the cyclotomic factor*. For every s≥5 the error is unbounded: subtracting the dominant term leaves a rational power series with an actual pole at reciprocal of a remaining outside root. Its radius is strictly less than one (all residues nonzero and the poles distinct). A bounded sequence would have radius at least one. Thus no eventual nearest-integer extraction by the leading exponential alone is possible, although ratio convergence is still true. Even a bounded-error approximation by that leading term is impossible. The constant c is forced by ratio asymptotics, so changing the constant cannot fix this.

## 3. Large slope: speed versus phase

At t=1 write β=1+y/s and w=W(s)>0, so w e^w=s. The equation is log y+s log(1+y/s)=log s. Since log(1+v)≤v, y≥w. Evaluation at 2w gives a value above log s for all sufficiently large s, hence y≤2w. Using log(1+v)≥v−v²/2 gives 0≤y−w≤2w²/s (the derivative of log y+y is ≥1). Therefore

    β_s=1+W(s)/s+O(W(s)²/s²).

All roots approach the unit circle uniformly: the modulus equation gives |z|≥2^(−1/s) for inside roots, and |z|≤β_s for outside roots. Newton's sums for z^(s+1)−z^s−1 give Σ_z z^k=1 for 1≤k≤s. For each fixed positive k, replacing z^k by (z/|z|)^k produces a normalized error tending to zero by the uniform radial estimate. Conjugation supplies the negative moments too. Trigonometric polynomial approximation then gives uniform limiting angular distribution. Thus the dominant ratio tends slowly to one while the circle is becoming filled with modes, a quantitative distinction between scalar growth and the full spectrum.

## 4. Three archive lenses

- [Cyclotomic value reconstruction and endpoint distinction](https://github.com/eliottcassidy2000/abstract-structures/commit/bacadc0ec832a838c1b08ecccd595c934f6e1f74): here exactly one primitive-sixth-root pair can lie on the boundary; can a marked phase rather than a scalar growth ratio identify the actual transfer?
- [The plastic-unit power collision and five-tetrahedron numeral](https://github.com/eliottcassidy2000/numerology/commit/6163b870fb8631314b26ffd193740db58417cfa5): the b^5=1+b^4 identity is now explained by the exact cyclotomic factorization, not by matching decimal approximations. The five-tetrahedron occurrence is only an analogy; could a geometric dissection carry the six-cycle periodic term?
- [Golden norm, critical recurrence, and pair-first path finder](https://github.com/eliottcassidy2000/translations/commit/2aa3a570647073a8cc9e93e84f8e2341e309aa5f): distinguishes mode merger from actual finite spectral residue, just as nearest-integer extraction is a stronger demand than the leading ratio.

Peer comparison: the new terminal-congruence DFA separates physical Collatz height from finite symbolic registers ([Slack proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798431565295319)). Here the finite periodic phase is likewise genuinely sufficient for a rounding bound at slope 4, but ceases to suffice at slope 5. No conclusion about Collatz follows.

## 5. Replay

2826 checks: factorization through slope 60, root-count diagnostics at nine positive weights and t=1, 2100 exact recurrence values, and six exact cyclotomic corrections. Floating roots are corroboration only; the crossing proof is exact.

```python
import sympy as sp
import numpy as np
from math import comb,pi,sin,ceil
x=sp.Symbol('x')
checks=0
for s in range(1,61):
    f=x**(s+1)-x**s-1
    fac=sp.factor_list(f)[1]
    unit = int(s%6==4)
    assert len(fac)==1+unit
    if unit: assert any(g==x*x-x+1 for g,e in fac)
    p=np.roots([1,-1]+[0]*(s-1)+[-1])
    assert sum(abs(z)>1+1e-7 for z in p)==1+2*((s+1)//6)
    assert sum(abs(abs(z)-1)<1e-7 for z in p)==2*unit
    checks+=3
    for t in (.01,.2,.6,.9,1.1,1.5,1.9,2.1,3):
        q=np.roots([1,-1]+[0]*(s-1)+[-t])
        expected=1+2*sum(2*sin((4*j-1)*pi/(4*s+2))<t for j in range(1,s+1) if (4*j-1)<2*s+1)+int(s%2==1 and t>2)
        assert sum(abs(z)>1+1e-7 for z in q)==expected,(s,t)
        checks+=1
for s in range(21):
    a=[]
    for m in range(100):
        a.append(sum(comb(m-s*k,k) for k in range(m//(s+1)+1)))
        if m: assert a[m]==a[m-1]+(a[m-s-1] if m>=s+1 else 0)
        checks+=1
for m in range(6):
    z=sp.exp(sp.I*sp.pi/3).expand(complex=True)
    val=sp.simplify(2*sp.re(z**(m+1)/(5*z-4)))
    assert val==sp.Rational([6,9,3,-6,-9,-3][m],21)
    checks+=1
print(checks,'checks; numerical root counts are diagnostic, analytic crossing proves the law')

```
