# The quenched size-profile law is universal over fixed positive activities

Let the Gibbs weight be \((2u)^j\) for a pack with j cycles, for a fixed \(u>0\), on a uniform tournament. Let \(\mu_u\) be its annealed size-profile law. Then
\[
 n^{3/2}\operatorname{TV}(p_{T,u},\mu_u)\ \Rightarrow\ 4e^{-2}|N(0,2)|,
 \qquad
 \mathbb E_T\operatorname{TV}(p_{T,u},\mu_u)\sim
   \frac{8e^{-2}}{\sqrt{\pi}}n^{-3/2}.
\]
The activity changes macroscopic component sizes but not the first fluctuation of this distance.

The [annealed EGF](https://github.com/eliottcassidy2000/each-problem/commit/1fe24c3c5bc9263d9dd7818329c95217d7d241e6) in rescaled w is
\[
 F_u(w)=\exp(2(1-u)w)\left(\frac{1+w}{1-w}\right)^u.
\]
Let \(c_n(u)=[w^n]F_u\). The leading singularity at +1 is \(2^u e^{2(1-u)}(1-w)^{-u}\); at −1 the function has a zero of order u (or is analytic there if u is integral). By [singularity transfer on the two boundary points](https://algo.inria.fr/flajolet/Publications/FlOd90b.pdf), \(c_n(u)\sim 2^u e^{2(1-u)}n^{u-1}/\Gamma(u)\): the −1 coefficient contribution is \(O(n^{-u-1})\) for nonintegral u and negligible. Marking unused singleton components multiplies the EGF by \(\exp(2(v-1)w)\), so their r-th factorial moment is \(2^r c_{n-r}/c_n\). Likewise \(C_3\) has r-th factorial moment \((2u/3)^r c_{n-3r}/c_n\). Thus K converges to Poisson(2), and K,C3 have bounded second moments.

The forced-shape likelihood of a fixed profile is independent of u. In the [centered likelihood expansion](https://github.com/eliottcassidy2000/each-problem/commit/8fad86b0dbe9c45a71c79088f12fbb35685f429f), the exact correction at degree four is also transparent: two wedges have \(m^2-5m+6C_3\) ordered starts, because a segment shares a vertex with exactly three starts on a triangle and five on a longer odd cycle. A four-edge single path has \(m-3C_3\) starts. The same centered square-norm estimate therefore applies for \(\mu_u\). The universal signed wedge variable \(X_n\) in that proof still has \(n^{3/2}X_n\Rightarrow N(0,2)\), since it is identified with the degree-two projection at u=1 and does not depend on u. The higher Walsh tail of \(L_u=\mathbb E_{\mu_u}L_s\) has square norm \(O(n^{-2})\) by the shape-uniform estimate, and its leading quadratic term has fourth moment \(O(n^{-2})\). Thus the same low-denominator estimate holds. If \(\bar K_u=\mathbb E_{\mu_u}K\), the proof in fact gives
\[
 \mathbb E_T\left|\operatorname{TV}(p_{T,u},\mu_u)
       -\tfrac12\mathbb E_{\mu_u}|K-\bar K_u|\,|X_n|\right|=O_u(n^{-2}).
\]
Since the mean absolute centered Poisson(2) count tends to \(8e^{-2}\), this gives both claims. This proof keeps u fixed; no estimate uniform as u goes to zero or infinity, nor any named-support concentration, is asserted.
