# S6168 — All-color iterated Borel resummation, sharp Gevrey order

Source: [null boundary baryon radial Jacobian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/null_boundary_baryon_radial_jacobian_20261126/README.md). This extends its exact three-color Borel integral to every d≥2. This is a finite Gaussian determinant calculation, not a physical quantization, Keller proof, or absolute-shtuka construction.

Let Z be a d×d standard circular complex Gaussian matrix, u=det Z, and Φ_d(z)=E exp(i√z(u+conjugate u)) for z≥0. Condition on the first d−1 columns and use the gamma QR factorization. If G_j are independent gamma variables of shape j and scale1, then
[
 \Phi_d(z)=E\exp(-z\prod_{j=2}^d G_j).
]
Equivalently, integrate out G_2 to obtain
[
 \Phi_d(z)=E[(1+z\prod_{j=3}^d G_j)^{-2}].
]
The empty product for d=2 gives (1+z)^{-2}. The finite Gaussian model gives the formal series with coefficients a_n=(-1)^n h_n/(n!)², h_n=∏_{j=0}^{d−1}(n+j)!/j!. Thus the coefficient magnitude is exactly
[
 (n!)^{d-2} P_d(n),\qquad P_d(n)=\prod_{j=0}^{d-1}\binom{n+j}{j}.
]
P_d has degree D=d(d−1)/2 and positive leading coefficient. Hence the formal series has exact Gevrey order d−2 (using |a_n|≤CA^n(n!)^s as definition), and for d≥3 radius zero. No order s<d−2 can bound it even with exponential slack.

## Explicit all-color Borel transform
Divide by (n!)^(d−2). The resulting function is the rational germ
[
 B_d(\xi)=\sum_{n\ge0}(-1)^nP_d(n)\xi^n
 =\Big[\prod_{j=1}^{d-1}\frac{(\theta+1)\cdots(\theta+j)}{j!}\Big](1+\xi)^{-1},
 \qquad\theta=\xi\partial_\xi.
]
Its only pole is −1, of exact order D+1, because P_d has degree D. In particular B_2=(1+ξ)^{-2}, B_3=(1−2ξ)/(1+ξ)^4 (archive result). The pole order distinguishes the triangular number D while Gevrey order follows the linear number d−2.

**Exact resummation:** for d≥3,
[
 \Phi_d(z)=\int_{(0,\infty)^{d-2}} e^{-\sum x_j}
 B_d(z\prod_{j=2}^{d-1}x_j)\,\prod_{j=2}^{d-1}dx_j.
]
This is a specific iterated ordinary Borel–Laplace integral, not an assertion about other multi-summation conventions. It converges absolutely for z≥0 since B_d is bounded on the nonnegative ray.

Proof: move the j-th Euler polynomial, j≥2, to its corresponding x_j variable. Since ∏_{l=1}^j(x∂_x+l)f=∂_x^j(x^j f), integrate by parts j times against e^(-x). All endpoint terms vanish because x^j cancels the first j−1 derivatives at 0; exponential weight controls infinity. This replaces that Euler polynomial by x_j^j/j!. Derivatives of the rational germ in Euler form are bounded on the nonnegative ray, so successive integrals are justified using polynomial-exponential majorants. The final j=1 Euler operator gives (1+ξ)^{-2}; the other variables now carry gamma densities of shapes3,...,d. This is the conditional expression above. At z=0 it gives1 exactly.

On the positive real side the genuine function therefore retains every moment derivative despite the factorial divergence. No interchange of its divergent Taylor series with the integral is needed. The case d=1 is the ordinary Gaussian, Φ_1=e^(−z).

## Structural routes
- [THM-2022 lowest balanced Wick face](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2022-gmc2-frobenius-lowest-balanced-face.md): multiple factorial registers share one radial coordinate.
- [October typed color fusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session77_ternary_color_20261027/COLOR_FUSION.md): singlet projection retains intermediate coupled terms.
- [THM-4408 compensator firewall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4408-rank-two-poisson-hamiltonian-primitive-nondescent-compensator-firewall.md): a localized inverse must descend across its boundary.

Peer bridge: Abel's [positive Hermite interaction for erased windows](https://github.com/eliottcassidy2000/each-problem/commit/6d4fedff1ff2f9872350fbb073c65205e208c964) retains all even modes and controls a real probability before summation. Here the actual positive gamma mixture is the integral object and the iterated Euler derivatives reconstruct it exactly, whereas reading the moments alone does not justify convergence. The two are distinct analytic models.
