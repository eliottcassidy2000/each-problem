# S36 transfer: uniform Fourier window and the translated-bank limit
Source HYP-4072: https://github.com/eliottcassidy2000/math/blob/4f5dcf493f053415c3740fa0a7c02348f7129a81/05-knowledge/hypotheses/HYP-4072-lrc-safe-measure-lattice-theta-additive-bridge.md. Its additive-energy obstruction is valid. Refine the distinction: translation preserves affine-balanced relations, not the entire homogeneous relation lattice. The latter, as well as weights, is crucial. Here is a quantitative all-order bridge to the common-phase model rather than an unrestricted LRC proof.

Let f(x)=1[||x||>=eta] on R/Z, 0<eta<1/2. For r nonzero integral speeds v_i and arbitrary phases alpha_i let mu(v,alpha)=integral product f(v_i t+alpha_i). Haar measure normalized to 1.

For integer M>=1 let K_M(t)=(sin(pi M t)/sin(pi t))²/M be the Fejer kernel and J_M=K_M²/Z_M with Z_M=integral K_M²=(2M²+1)/(3M). The identity follows by Parseval, since K_M Fourier coefficients are (1-|j|/M)_+. J_M is a nonnegative probability trigonometric polynomial of degree 2(M-1). Set f_M=J_M*f. Then 0<=f_M<=1 and
    ||f_M-f||_1 <= 2 integral ||t|| J_M(t) dt <= 3/(2M).
Indeed f is one arc on the circle, so the L1 translation distance is at most 2||t||. On 0<t<=1/2, K_M<=min(M,1/(4Mt²)). Splitting at 1/(2M), one obtains
    integral ||t|| K_M² <= 2M² integral_0^(1/2M) t dt
       + (1/(8M²)) integral_(1/2M)^(1/2) t^(-3) dt
       = 1/2-1/(4M²).
Divide by Z_M>=2M/3 to get <=3/(4M). Telescoping the r factors and Haar invariance for each nonzero speed gives
    |mu(v,alpha)-mu_M(v,alpha)| <= 3r/(2M).
This is uniform over all speed magnitudes, repeated nonzero speeds and phases. The finite relation sum is exactly mu_M: replace c(m) by Jhat_M(m)c(m), where Jhat is the normalized discrete convolution of two triangular Fejer coefficient strings. For eta=1/14 the seven-vanishing remains exact. At fixed r>=2, absolute convergence of the original homogeneous relation sum also follows from Young convolution on Z: embed |c(k)| on multiples v_i*k, each embedded sequence belongs to l^{r/(r-1)} with unchanged norm, and their r-fold convolution has l-infinity bound. For r=1 only zero frequency survives. Therefore there is no ambiguous conditional rearrangement at fixed r, but this smoothing gives a much better uniform signed error than the absolute tail estimate.

For a translated speed bank a+v_i (all nonzero), define
    I(v,alpha) = integral_{t,u} product f(v_i t + u + alpha_i).
This is the genuinely affine-balanced observer: its Fourier constraints are sum m_i=0, sum m_i v_i=0. Let B=sum |v_i|. If a>2(M-1) B then every frequency in the finite support of the f_M bank satisfying sum m_i(a+v_i)=0 must satisfy sum m_i=0, because otherwise |a sum m_i|>=a while |sum m_i v_i|<=2(M-1)B. The converse is automatic. Thus mu_M(a+v,alpha)=I_M(v,alpha), EXACTLY. Smoothing each variable of the double integral costs the same 3r/(2M), by Haar in u even if some v_i=0. Hence
    |mu(a+v,alpha)-I(v,alpha)|<=3r/M.
Choosing M=1+floor((a-1)/(2B)) for B>0 gives an explicit O(r B/a) bridge to the common-phase model as a grows. The B=0 case is equality already (all speeds are a). The inequality also works for negative shifts with |a|. A common translation of the base v_i does not change I (shear u->u+ct), so center the offsets at a median to minimize B; reprice a accordingly.

The original translation-invariance claim for the additive energy sees only part of the affine-balanced lattice. Here the entire common-phase limit is fixed by that lattice, while the finite-shift correction has explicit magnitude control. This does not identify the extremal common-phase configuration or bound the positive clearance for arbitrary speed banks.

At eta=1/n and max positive integer speed V, if safe measure is positive, at least one open cell has length >=1/(n V²). Boundaries are rational points (nk±1)/(nv_i), and distinct endpoints differ by at least 1/(n v_i v_j). Consequently M>3rnV² suffices to distinguish zero from positive using the smoothed bank, with another rational accuracy margin for approximating coefficients. This is an exact finite-certificate route, not faster than a direct rational sweep at large V, and does not decide nonpositive strict clearance at an isolated point without the usual interpretation.

Three lenses: S36's actual all-order weighted lattice; adjacent shared phase versus released sampler https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50eddf7153c7fcf253c81b78a15f92a7047407b/notes/collatz-density-shared-transport-vs-released-selector-20261215.md; finite common support under subadditive marked cycles https://github.com/eliottcassidy2000/math/blob/27506dcf6700844a27f2546d7b1b1e872c9dd8ff/research/erdos600_catalan_cycle_decoder_logarithmic_support.md. The affine phase fence is related to the peer arithmetic triple bounds, but the rate proved here does not choose extremal gaps.
