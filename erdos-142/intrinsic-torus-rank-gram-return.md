# The fine-return deadline uses intrinsic character rank

The [Gram return](https://github.com/eliottcassidy2000/each-problem/commit/907639acf6793b4608dc95ceae45131654973427) retains the necessary fine cancellation in the actual completion correlation. Its bound still has a factor 3^k even when the measured Gram has rank d≪k. This factor can be removed without tightening the physical aperture. The same body also counts positive return times available to the [irregular packing lemma](https://github.com/eliottcassidy2000/each-problem/commit/cc32d307ce3cfe4a97f1891b88b38b875bfb6bbf).

Let E be the integer matrix whose row e_f is the chosen signed vector for retained frequency f:
```
f = e_f·Λ + j_f (mod P),   e_f in {-1,0,1}^k.
```
Keep only positive normalized weights w_f, with sum 1. Let d=rank E. Select any d independent **columns** S of E and write E_S for the restricted matrix. Put G_S=E_S^T diag(w)E_S. The case d=0 needs no generator returns.

**Exact reduction.** For any original generator phase ω in T^k there is some y in T^d with E_S y=Eω in T^m. Indeed the two real images are identical, and taking their images modulo Z^m gives the same connected subtorus. Take one lift y for ω, before multiplying by t. For *every* t the marked phases then agree as E_S(ty)=E(tω). The residual j_f is unchanged and is added in the same named output coordinate. A finite kernel of E_S is harmless: this does not require rational coefficients, a canonical lift, or a globally continuous section.

Use the previous Gram body in this d-dimensional domain. For a tolerance τ>0, choose λ≥0 such that tr[G_S(I+λG_S)^(-1)]≤τ²/8. There is a measurable body Q in [−1/4,1/4]^d with y^TG_S y≤τ²/4 and volume
```
v > [2·3^d sqrt(det(I+λG_S))]^(-1).
```
This is precisely the Gaussian strip-and-ellipsoid lower bound in the linked proof, now with d strips. Alternatively a uniform cube of radius a=min(1/4,τ/(2sqrt(tr G_S))) gives v≥(2a)^d/2 by Markov, since its mean quadratic cost is a² tr G_S/3. The signed column restriction still has tr G_S≤d, and one may optimize the measured trace or determinant over independent column sets.

If H+1>1/v, two of the translates Q+jy overlap. Their difference gives a lift x of ty with x^TG_Sx≤τ² for some 1≤t≤H. More generally their multiplicity M(z)=Σ_(j=0)^H 1_(Q+jy)(z) satisfies ∫M²≥((H+1)v)². The diagonal contributes (H+1)v, while a good positive time t can contribute at most 2(H+1−t)v. Thus the number of positive times with a lift of cost at most τ² is at least
```
max(0, ((H+1)² v − (H+1))/(2H)).
```
A large count alone is not a spacing theorem.

If 2π|j_f|_P H/P≤ρ/2 and τ=ρ/(4π), the retained weighted angular norm at every such t is at most ρ by the triangle inequality, in the *original* output phases. With the prior retained/discarded masses W,V this gives T(t)+T(−t)≤P²Wρ²+4P²V without reducing H. When all signed rows agree up to sign, d=1 even with a very long original vector, so the geometric deadline is of order 1/ρ, not exponential in the number of displayed generators. This is a rank-sensitive criterion, not an argument that actual near-extremizers have small rank or that their cheap shifts are sufficiently separated. The fixed-length equivalent and both signed means remain open.

Three archive comparisons: the [Y555 tree and chord gauge](https://github.com/eliottcassidy2000/math/commit/a3ba4157de135e72878977d99f8900081465bbe6) motivates retaining the marked operator after changing coordinates; the [wired polarization hexagon](https://github.com/eliottcassidy2000/math/commit/330c78fad82890eb3f2026e0e567236eaae27b73) cautions against choosing different lifts for different rows; and the [dyadic clock cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) distinguishes the finite kernel from the observable torus image. The proof uses only a surjection onto the common image.
