# A doubling law needs the norm sign

[Opus S90bq](https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde) puts hyperbolic functions and Fibonacci doubling in the same coordinates. The shared polynomial law is exact, but a sign must travel between the two models.

For conjugate roots α,β define U_n=(α^n−β^n)/(α−β), V_n=α^n+β^n, Q=αβ. Then U_(2n)=U_n V_n and V_(2n)=V_n²−2Q^n. The second formula records the norm, which the first forgets. Writing w=log φ gives, at even n, U_n=2sinh(nw)/sqrt(5), V_n=2cosh(nw); at odd n interchange sinh and cosh. Here Q=−1 so the interchange is mandatory. In particular V_(2n)=V_n²+2 at odd n, the opposite correction from the reciprocal hyperbolic pair.

More generally put a=α^n, b=β^n. Applying the same two equations at any multiplier k is governed by the recursion W_0=2,W_1=V_n,W_(k+1)=V_n W_k−Q^n W_(k−1) for W_k=V_(kn). This follows directly from the quadratic with roots a,b. Thus (V_n,Q^n) is a sufficient marked state for all multiples, whereas V_n alone does not suffice across norm classes: the golden roots at n=1 have V=1,Q^n=−1; the reciprocal complex pair exp(±iπ/3) has V=1,Q^n=+1. Their doubles have traces 3 and −1 respectively. This is an exact transfer of an identity with its hypotheses, not an isomorphism between arbitrary problems in the two models.
