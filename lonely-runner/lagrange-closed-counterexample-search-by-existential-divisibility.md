# Existence of a failed closed clock in a whole affine family is existential linear arithmetic with divisibility

Use the [closed rational face recursion](https://github.com/eliottcassidy2000/each-problem/commit/d92d12002a03ed61062f99af2bbe2113549ec39f). It gave a fixed list of operations on a velocity input. The following eliminates the input-dependent gcd and division as function symbols, **in both polarities**. This last point lets us ask for a velocity for which no real witness exists.

Fix an arbitrary rational polyhedral torus set S, allowing relatively open faces and points, and integer-affine velocities v=An+b with n in an integer domain given by Boolean combinations of linear inequalities and divisibilities. Then existence of a parameter with a hit, and separately existence of a parameter with **no** hit, both reduce effectively to existential Presburger arithmetic with divisibility (EPAD). The same holds for any fixed Boolean combination of these orbit tests, e.g. asking for an attained closed threshold but no strict improvement.

## 1. No normalized vectors are needed

At a face node, transformed speed z on the fixed coordinates must realize b'/Q mod 1. For every λ in {0,…,Q−1}^r with λ·b' not divisible by Q impose the test

    gcd(Qz₁,…,Qz_r) does NOT divide λ·z.

These finitely many tests together are equivalent to feasibility of the fixed coordinates. In fact if z≠0, put g=gcd(z), u=z/g. The test says every λ annihilating u mod Q also annihilates b'. This means b' is a multiple of u mod Q: choose a row c with c·u=1 by Bézout; each row e_i−u_i c annihilates u, so b'_i=u_i(c·b') mod Q. Conversely any multiple passes. This is precisely the original phase condition by taking t=(c·b')/(Qg). If z=0 the condition says b'=0 mod Q under the convention 0 divides only zero. For no fixed coordinates it is vacuous.

The remaining branch tests in the recursion are g dividing m·w, with w the other transformed speed, including the zero-gcd case interpreted as equality. Child phases are enumerated over a **fixed finite** set of walls, never formed by variable multiplication. Thus these and the preceding tests are all linear-form gcd predicates, combined by a finite Boolean formula.

## 2. Both signs are existential

For integer linear forms L_i and B,

    gcd(L₁,…,L_r) | B  iff  ∃x₁,…,x_r : Σx_i=B and each L_i | x_i.
    gcd(L₁,…,L_r) ∤ B  iff  ∃d>0 : every d | L_i and d ∤ B.

The first equality is the sum-of-ideals identity. For the second choose the positive gcd if nonzero; if every L_i=0 and B≠0 choose any d>|B|. Empty lists can be handled directly. If desired replace d ∤ B by ∃h with 0<h<d and d | B−h. A divisor that could be zero is handled by a separate linear zero branch.

Push all Boolean negations to atomic predicates **before** expanding, rename auxiliaries independently, then pull the existential variables out. No product of unknowns occurs as a term. In particular there is no requirement to express a variable gcd by a universal maximality clause.

## 3. Decision and certificate consequence

[Lechner, Ouaknine and Worrell, On the Complexity of Linear Arithmetic with Divisibility, Theorem 14 and Corollary 15](https://www.cs.ox.ac.uk/people/james.worrell/LICS-main.pdf) give decidability and a small-assignment bound for the resulting EPAD sentence. The geometry-to-formula expansion may be very large. **With fixed S, parameter dimension and fixed number of domain atoms**, the number of variables after expansion is constant, and the formula length is polynomial in the bit length of the varying integer coefficients. Theorem 14 therefore gives polynomial-bit witnesses for nonempty hit and miss families in that regime. This concerns the size of an integer parameter certificate, not necessarily a polynomial-time search.

Consequently each fixed-arity rational clearance problem on such a family has an algorithm to decide the universal closed claim by testing for a failed parameter. This is a structural reduction, not a novelty claim about decidability of the ordinary runner problem, nor an execution of the resulting huge formula for 13 speeds.

## Check of the normalized-residue elimination

The following compares the two phase tests on 7290 cases, including composite Q, negative and zero coordinates.

```python
from itertools import product
from math import gcd
for Q in range(2,7):
 for z in product(range(-4,5),repeat=2):
  g=gcd(*z)
  classes={tuple(a*v//(g or 1)%Q for v in z) for a in range(Q)}
  ann=[(h,k) for h,k in product(range(Q),repeat=2) if (h*z[0]+k*z[1])%(Q*g or 1)==0]
  for b in product(range(Q),repeat=2):
   assert (b in classes)==all((h*b[0]+k*b[1])%Q==0 for h,k in ann)
```
