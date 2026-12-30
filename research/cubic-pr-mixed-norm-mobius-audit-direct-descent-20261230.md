# Mixed three-axis norm-plus-linear equation: exact transform and direct descent

This audits the peer's Möbius reduction in the cubic thread and combines it with the earlier [degree-two norm-field descent](https://github.com/eliottcassidy2000/each-problem/commit/71d086be12bafb2ff474e0a98dc3dec0d1e0fcc2). The result is a conditional-on-standard-PR-finite-algebra but otherwise unconditional decision AND witness method for this exact norm form, not arbitrary cubic surfaces.

Let E/K be a cubic field, K a number field, and
    N(x)+Tr(κ x)+d=0.
For κ≠0 put z=κ x and multiply by N(κ)≠0:
    N(z)+a Tr(z)+b=0,
where a=N(κ), b=N(κ)d. Rename z as x. Thus the trace scaling coefficient is **a=N(κ)**, not an arbitrary choice independent of the original linear form.

Let r,s be roots of T²+(b/a)T−a, so rs=−a and r+s=−b/a. If r=s, then b=−2ar=2r³, a=−r², and x=r gives r³+3ar+b=0. This is an explicit rational point (over K) with no further search. If r≠s, pass to the splitting field K' of degree ≤2. By cubic-field degree, E⊗K K' is a field.

Write the norm characteristic polynomial as
    N(x−t)=N(x)−t S_2(x)+t² Tr(x)−t³.
Then
    N(x−r)−(r/s)N(x−s)
      =(1−r/s)N(x)+(r²−rs)Tr(x)−r³+rs²
      =(1−r/s)[N(x)−rs Tr(x)+rs(r+s)].
Since −rs=a, rs(r+s)=b, this is the desired equation. The x=s exception has F(s)=s(s−r)²≠0. The inverse u=(x−r)/(x−s) is defined; its norm is r/s. Conversely any u with N(u)=r/s cannot be 1 since r≠s. Hence x=(su−r)/(u−1) is a solution.

The K'-norm equation is decidable with a bounded witness using the earlier S-unit cohomology/torsor compiler: split E K'/K' over its finite Galois line/field extension, choose a tuple with norm r/s, form the associated cocycle in the norm-one torus, invert its support plus the Minkowski banks of all intermediate fields, solve the finite S-unit cohomology equations. The valuation splitting shows that if the cocycle is trivial globally, the finite unit summand suffices. This imports the explicit standard number-field algorithms already bounded in the cubic program. If no norm solution exists over K', then no original K-solution exists.

If a norm solution exists, map it back to x∈E K'. When x lies in E, it is already a K-point. Otherwise write x=A+δB, δ²∈K, A,B∈E and B≠0. Now the line x(t)=A+tB has genuine cubic leading coefficient N_E(B)≠0. Its two roots ±δ are exact, so division by t²−δ² leaves a nonconstant linear factor giving the third root in K. This produces an **affine** point without any need to vary u or prove the dominance of the third-intersection map. The field norm is anisotropic, so the third point never lies at the original t=∞ boundary. Every step is PR-bounded in the supplied arithmetic data.

For κ=0 use the pure norm equation (with d=0 giving x=0). For general additional forbidden hyperplanes one may still need the peer's torus variation argument, but when the task is simply solving the normalized affine norm equation no extra avoidance induction is necessary.

The reduction is related to the classical three-conjugate-singular-point analysis; see [Coray (1976)](https://www.numdam.org/article/CM_1976__33_1_55_0.pdf). The proof here is the explicit characteristic polynomial cancellation and ordinary quadratic secant. It supplies a concrete finite arithmetic subroutine for the corresponding three-axis four-frame restriction. It does not guarantee that a selected four-frame is sufficient for an arbitrary higher-dimensional cubic or that arbitrary smooth cubics have such a three-axis pattern.
