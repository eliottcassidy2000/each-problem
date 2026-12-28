# Transfer 186 — S109: exact polynomial Hamiltonian cokernel on functions linear in y

Source [death-star S109](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2750-from-death-star-2026-07-22-death-star-s109-jc2-progres.md). Let f=A(x)y+B(x) over C, A≠0, and D_f(g)={f,g}=f_x g_y−f_y g_x. Classify the univariate-in-f target ideal I={h∈C[t] : D_f(g)=h(f) for some polynomial g}. It is an ideal because D_f(f)=0. Then:
1. If A is nonzero constant, I=C[t].
2. If A has ≥2 distinct roots, or a single simple root, I=0.
3. If A=a(x−r)^k, a≠0,k≥2, put b=B(r), τ=min(k,ord_(x−r)(B(x)−b)) (ord0=∞). Then I=((t−b)^ceil((k−1)/τ)).

Proof: localize at A. Via y=(f−B)/A, regard f as independent of x; D_f=−A(x)∂_x. For nonzero h, any solution would give a rational primitive for 1/A over C(f). A simple root has nonzero simple-pole residue, impossible for a rational derivative. If A has all roots repeated and degree d, with j distinct roots, a rational primitive G has exactly poles of orders multiplicity−1 there, no other finite poles, is finite at infinity, and degree d−j as a rational map (sum of pole orders). At infinity G−G(∞) has local order d−1 by integrating 1/A ~ const x^-d. This cannot exceed its map degree (the numerator after removing G(∞) gives the same elementary bound), so j≤1. Thus the only nonconstant A admitting any rational primitive is a single repeated root. Case1 is immediate by choosing g=−h(f)x/A.

For case3, X=x−r, integrate at fixed f:
 g=h(f)/(a(k−1)X^(k−1))+C(f).
A polynomial solution lies in C[X,X^-1][f]. The first term does too, so C(f)∈C(f)∩C[X,X^-1][f]=C[f]; hence C(f) cannot cancel any genuine X denominator. Polynomial solvability is exactly divisibility of h(f) by X^(k−1). Since ord_X(f−b)=τ as a polynomial in X with coefficients in C[y], a zero of h at b of multiplicity j gives ord_X h(f)=jτ; other factors are units in the X-adic order. The displayed ideal follows, and the explicit primitive above produces a polynomial when the bound holds.

In particular a mate D_f(g)=1 exists iff A is nonzero constant; then f is a triangular coordinate. This handles the archive's C*-fiber residual x+x²y directly (k=2, B=x, τ=1, I=(t), so 1 cannot lie in it) and also gives exact positive-degree targets, e.g. x²y has D_f(xy)=f. It is an exact relative cokernel slice, not the whole Brieskorn module nor an unrestricted Jacobian conjecture proof. This also separates rational integrability from polynomial solvability, a genuine analogue of rational-versus-physical orbit joins.
