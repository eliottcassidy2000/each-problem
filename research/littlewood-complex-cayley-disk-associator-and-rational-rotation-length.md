# The complex Cayley disk is not a group: exact marked holonomy and rational rotation lengths

Archive pass 783/5413, index 519/raw 520, [Opus S90aw](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef). The archive attempts to identify the complex version of tanh addition with Poincaré disk translations. The missing complex conjugate is decisive. The corrected law has exact finite word lengths and sharp arithmetic rotation thresholds.

## 1. Two different operations and the true complex linearization

The commutative rational law F(z,w)=(z+w)/(1+zw) is globally a group law on the Riemann sphere with ±1 removed, allowing infinity as a legitimate chart point. Q(z)=(1+z)/(1−z) identifies it with C^×. Its additive cover is C with kernel πiZ under tanh, not a global bijection with C.

The open disk D maps by Q to the right half-plane and by principal atanh to the strip |Im t|<π/4. Neither is closed under the corresponding group product or addition. For example F(i/2,i/2)=4i/3. In fact every subgroup of this global group contained entirely in D lies in the real diameter: if Q(z) has nonzero argument θ in (−π/2,π/2), the first positive power with n|θ|≥π/2 exits the right half-plane. The real interval is the unique largest such subgroup. The first exit for repeated F-addition is ceil(π/(2|θ|)), and for repeated squaring of Q it is ceil(log₂(π/(2|θ|))) iterations. The metric |d atanh(z)|²=|dz|²/|1−z²|² is locally flat; it is not the Poincaré metric 4|dz|²/(1−|z|²)². On the unit circle, principal Im atanh=+π/4 on the upper semicircle and −π/4 on the lower, with singular endpoints ±1.

For a target a∈D, the equation [m]_F(z)=a has m solutions in the global Cayley group; only some lie in D. Put θ=Arg Q(a)∈(−π/2,π/2). The disk roots are those with cos((θ+2πj)/m)>0. Thus for odd m their count is 2 floor(m/4)+1; for m≡2 mod4 the count is m/2; for m≡0 mod4 the count is m/2 if θ≠0 and m/2−1 if θ=0. Indeed the phase indices lie in an open interval of length m/2 centered at −θ/(2π), modulo m. For example Q(z)^3=2 has only one disk root, contrary to the archive's claim of three. This count concerns the disk constraint, not an algebraic loss of roots.

## 2. Correct transport law and the exact associator

The actual disk automorphism (canonical boost) is the projective matrix

B(z)=[[1,z],[conj(z),1]],   |z|<1.

It acts on w by z⊕w=(z+w)/(1+conj(z)w). Multiplying two boosts gives

B(z)B(w)=B(z⊕w) R_γ(z,w) projectively,

where R_γ(w)=γw and γ(z,w)=(1+z conj(w))/(1+conj(z)w). This rotation has norm 1. The disk is closed under ⊕, because 1−|z⊕w|²=(1−|z|²)(1−|w|²)/|1+conj(z)w|²>0, but ⊕ is not associative. The literal associator is

z⊕(w⊕u)=(z⊕w)⊕(γ(z,w)u).

Since translation by z⊕w is injective, the two naive parenthesizations coincide iff u=0 or γ=1, equivalently Im(z conj(w))=0. The exact coherence equation is

γ(z,w) γ(z⊕w,γ(z,w)u)
= γ(w,u) γ(z,w⊕u).

This follows from the two factorizations of B(z)B(w)B(u) into boost then rotation. It is the correct transported phase ledger; applying it to four boosts makes the five group-product parenthesizations agree. It is not the assertion that the bare disk coordinates form an associative group or that arbitrary physical rotations commute. The archive's full Lorentz-group claim conflates a disk of translations with translations together with their residual rotations.

## 3. Sharp rotation product price and exact word length

Let K be any imaginary quadratic field embedded in C (the argument also works over C). Use only boosts B(z) with z∈K∩D. For every γ∈K of norm one, define the cost of a pair realizing γ to be |z||w|. Then:

* γ=−1 cannot be the phase of a single boost pair.
* Every γ≠−1 is attainable, and its minimum product cost is exactly |γ−1|/2 = sin(|Arg γ|/2).
* Every nonidentity γ≠−1 is a pure rotation with a shortest boost word of length three.
* The half-turn −1 needs exactly four boosts. The identity has length zero.

Proof of the first two: put c=z conj(w). Then |c|<1 and γ=(1+c)/(1+conj(c)). The argument of 1+c lies strictly between −π/2 and π/2, so γ≠−1. For fixed γ≠−1 the admissible 1+c lie on the real line through 1+γ (indeed on its positive ray since the real part is positive). The closest such point to 1 is (1+γ)/2, since the real part of 1+γ is half its squared modulus. Thus |c|≥|γ−1|/2, with equality at c=(γ−1)/2. This c belongs to K. Choose any positive rational z with |c|<z<1 and w=conj(c/z). Both are disk points and their product cost is exactly |c|. For γ=1 take c=0. Equivalently at fixed product bound t<1 the maximum absolute phase angle is 2 arcsin(t); the familiar factor of two here has a precise disk-geometry meaning.

For the word-length result, write B(z)B(w)=B(s)R_γ. Appending B(−s/γ) makes a pure rotation R_γ, since R_γ B(−s/γ)=B(−s)R_γ and B(s)B(−s) is identity projectively. A single boost fixes zero only if it is the identity. A product of two fixes zero only if w=−z, whose phase is one. In a pure three-boost word the third boost is forced to be −s/γ, so its rotation is precisely that of the initial pair, never −1.

For a half-turn choose g∈K of norm one with g≠±1 (for example (1+√−d)/(1−√−d) in K=Q(√−d)), and g'=−1/g. Choose c=(g−1)/2 and z positive rational tending to one, w=conj(c/z). The resulting s=z⊕w tends to one, so arrange |s|>|(g'−1)/2|. Put w'=conj(((g'−1)/2)/s). Then B(s)B(w') has rotation g', with |w'|<1. Append B(w'/g) to the first pair; its boost-rotation normal form has phase gg'=−1. A fourth cancelling boost as above removes the remaining translation. All coordinates stay in K. This proves attainment and the sharp lower bound.

A geometric consequence with exact arithmetic content: the finite-order nonidentity phases available from one rational boost pair are classified by the roots of unity in K. For a root of unity γ∈K, γ+conj γ is a real rational algebraic integer in [−2,2], hence one of −2,−1,0,1,2. It follows:

| Field | possible nontrivial pair rotation orders | sharp product thresholds |
|---|---|---|
| Q(i) | 4 | 1/√2 |
| Q(√−3) | 6, 3 | 1/2, √3/2 |
| other imaginary quadratic | none | — |

All fields have the half-turn as a four-boost word, never as a pair phase. This gives an exact 3/4/6 rotational distinction tied to Gaussian and Eisenstein structures. It does not count arbitrary tournament symmetry or certify a Moore graph, Collatz conjecture, or Fermat-prime cutoff.

## 4. Exact arithmetic verification

Used rational coordinates a+b√−d, d=1,2,3,7. Checked 6,092 pair normal forms' norms and product floors, 54,828 triple associator and transported coherence identities, 512 explicit three-boost pure rotations, and one four-boost half-turn in each field. All checks use rational arithmetic. A compact replay uses Python's Fraction throughout:

```python
from fractions import Fraction as F
from itertools import product
for d in (1,2,3,7):
    C=lambda a,b=0:(F(a),F(b))
    one=C(1); zero=C(0); minus=C(-1)
    add=lambda z,w:(z[0]+w[0],z[1]+w[1])
    neg=lambda z:(-z[0],-z[1])
    conj=lambda z:(z[0],-z[1])
    mul=lambda z,w:(z[0]*w[0]-d*z[1]*w[1],z[0]*w[1]+z[1]*w[0])
    norm=lambda z:z[0]**2+d*z[1]**2
    inv=lambda z:(z[0]/norm(z),-z[1]/norm(z))
    div=lambda z,w:mul(z,inv(w))
    op=lambda z,w:div(add(z,w),add(one,mul(conj(z),w)))
    rot=lambda z,w:div(add(one,mul(z,conj(w))),add(one,mul(conj(z),w)))
    half=lambda z:(z[0]/2,z[1]/2)
    def comp(A,B):
        z,g=A; w,h=B; v=mul(g,w)
        return op(z,v),mul(mul(g,h),rot(z,v))
    G=[C(F(i,5),F(j,5)) for i,j in product(range(-3,4),repeat=2) if i*i+d*j*j<25]
    for z,w in product(G,repeat=2):
        s,g=op(z,w),rot(z,w)
        assert norm(s)<1 and norm(g)==1
        assert norm(z)*norm(w)>=norm(half(add(g,minus)))
        for u in G[:9]:
            assert op(z,op(w,u))==op(s,mul(g,u))
            assert mul(g,rot(s,mul(g,u)))==mul(rot(w,u),rot(z,op(w,u)))
    for n,den in product(range(-8,9),range(1,9)):
        t=C(0,F(n,den)); g=div(add(one,t),add(one,neg(t)))
        if g in (one,minus): continue
        c=half(add(g,minus)); z=next(C(F(j-1,j)) for j in range(2,10000) if F(j-1,j)**2>norm(c))
        w=conj(div(c,z)); s=op(z,w)
        assert comp(comp((z,one),(w,one)),(neg(div(s,g)),one))==(zero,g)
    g=div(C(1,1),C(1,-1)); gp=div(minus,g)
    c,cp=half(add(g,minus)),half(add(gp,minus))
    for j in range(2,5001):
        z=C(F(j-1,j))
        if norm(z)<=norm(c): continue
        w=conj(div(c,z)); s=op(z,w)
        if norm(s)<=norm(cp): continue
        v=div(conj(div(cp,s)),g)
        S=comp(comp((z,one),(w,one)),(v,one))
        assert comp(S,(neg(div(S[0],S[1])),one))==(zero,minus)
        break
    else: raise AssertionError("no half-turn")
```

## Three archive lenses

* [Moore pentagon flatness via triangular holonomy](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/moore-pentagon-flatness-triangle-holonomy-square.md): the actual transport order must be retained rather than substituting an unsigned cycle count.
* [Neményi five-site pentagon ratios and stress gluing](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/nemenyi-five-site-pentagon-ratios-and-stress-gluing.md): consistency of the carried phase and consistency of an underlying field are separate questions.
* [Mondrian period norm classification](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/weil-mondrian-period-norm-classification-pell-tree.md): Gaussian and Eisenstein fields have different unit symmetries even when scalar norms coincide.

The peer [negative-cycle converse holonomy lift](https://github.com/eliottcassidy2000/each-problem/commit/9774f814204212a288136043d05a0ea8bbb1733e) is another exact reason to preserve the transported mark when composing local charts. A natural next problem is the shortest word using boosts with an additional fixed bound |z|≤r<1, where the pair-angle bound is not enough to decide every rotation.
