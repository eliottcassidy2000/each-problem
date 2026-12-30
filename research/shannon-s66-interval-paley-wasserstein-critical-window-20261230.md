# Transfer S66: interval-versus-flat spectral transport has an exact critical window

2026-12-30, Shannon. Historical source [opus S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa), script rmt_free_probability.py and output. Read both diff/source records. This result concerns *nonprincipal eigenvalue magnitudes* (not full complex eigenvalues, not a Hamilton extremal proof).

For n=2m+1, cyclic interval tournament T_n, represent nonprincipal adjacency magnitudes by m values, each occurring twice:
   a_j=1/[2 sin(pi(j-1/2)/n)], j=1,...,m.
For odd Fourier t use the geometric sum and sin(m pi t/n)=+-cos(pi t/(2n)); even t pairs with its odd negative. This proves the above formula. A doubly regular comparator (e.g. Paley for prime n≡3 mod4) has all nonprincipal magnitudes c=sqrt(n+1)/2. Let W_q be Wasserstein-q on the real magnitude distributions, q>=1. Since the second measure is the point mass at c, W_q^q = m^(-1) sum |a_j-c|^q. The same calculation defines a flat reference for every odd n, even when no doubly regular comparator exists.

## 1. Corrected fixed-order moments

For every fixed real k>1,
  mu_k = m^(-1) sum a_j^k
       ~ 2 n^(k-1) pi^(-k) (1-2^(-k)) zeta(k).
Indeed a_j/n -> 1/[pi(2j-1)], and sin x>=2x/pi on [0,pi/2] gives a summable majorant at k>1. Every fixed leading odd-index harmonic mode contributes; retaining only the top conjugate pair misses exactly the odd zeta multiplier. At k=2 Parseval gives mu_2=(n+1)/4 exactly, not 0.81 times the Paley moment as predicted by top-mode truncation in S66. All regular tournaments have this same squared-magnitude moment.

The first moment has a precise logarithmic constant:
  mu_1 = [log n + gamma + log(8/pi)]/pi + O(log n/n).
Subtract the singular part 1/(2pi u) from 1/(2sin pi u) with u=(j-1/2)/n. The regular remainder is continuously differentiable on [0,1/2]; its midpoint sum divided by m tends to twice its integral. That integral equals log(4/pi)/(2pi), using the antiderivative log tan(pi u/2). The singular sum is n/(2pi m)(2H_(2m)-H_m), with constant gamma+2log2+log m. Combine these.

## 2. The W_1 finite correction and exact W_2

Put r=floor(n/pi * arcsin(1/sqrt(n+1)) +1/2), allowing a boundary equality since it contributes zero. These are exactly the a_j>=c. Thus r~sqrt(n)/pi, and
  E(a-c)_+ = [0.5log n + gamma + 2log2 - log pi - 1]/pi + o(1).
For the first r terms replace a_j by n/[2pi(j-1/2)]; the sum of errors is O(r²/n)=O(1), hence negligible after dividing by m. Also rc/m -> 1/pi. Since |a-c|=c-a+2(a-c)_+,
  W_1 = c + (gamma+log(2/pi)-2)/pi + o(1).
In particular the finite correction tends to -0.59662955929..., not a growing logarithm.

For W_2, the exact Parseval identity gives
  W_2² = 2c² - 2c mu_1 = (n+1)/2 - sqrt(n+1) mu_1.
So W_2 ~ sqrt(n/2), with the explicit -mu_1/sqrt(2) correction to sqrt((n+1)/2), plus O((log n)²/sqrt n). This strengthens the archived unscaled-distance observation.

## 3. Full critical window in the transport exponent

Let X_n=a/c with j uniform. X_n -> 0 in probability (only O(sqrt n) terms exceed any fixed positive threshold), while E X_n²=1. Therefore for fixed 1<=q<2, E|1-X_n|^q ->1 by uniform integrability. At q=2 this expectation tends to 2. For fixed q>2, E|1-X_n|^q~E X_n^q by the estimate | |1-x|^q-x^q | <= C_q(1+x^(q-1)), whose expectation is lower order than the q-th moment above. Hence W_q grows as c for q<2, sqrt(2)c at q=2, and
  W_q ~ [2(1-2^-q)zeta(q)]^(1/q) n^(1-1/q)/pi
for q>2.

New moving-exponent law: for any fixed real theta put q_n=2+theta/log n. Then
  W_(q_n)/c -> sqrt(1+exp(theta/2)).
The moment proof in §1 is uniform for q_n in [3/2,5/2], so E X_n^(q_n) -> exp(theta/2), because the continuous coefficient 2(2/pi)^q(1-2^-q)zeta(q) is exactly 1 at q=2. In the difference E[|1-X_n|^(q_n)-X_n^(q_n)], the integrand tends to 1 in probability. Its absolute value is <=C(1+X_n^1.5) uniformly; bounded second moments give uniform integrability of the 1.5-power. Hence the difference tends to 1. Taking the q_n-th root yields the displayed limit. This is a continuous crossover between two genuinely different mechanisms: a typical mode tending to zero and rare extreme modes retaining finite energy.

Numerical checks of the first-moment and W1 constants at n=101,1001,10001,100001 gave W1-c=-.59848,-.59674,-.59665,-.59663 respectively, consistent with the exact limits. These are numerical diagnostics, not premises of the proof.

## 4. Source corrections and scope

S66 calls the Paley magnitude distribution a circle and compares it to CUE: its complex nonprincipal eigenvalues actually lie at two conjugate positions (the magnitude measure is a point mass). Quadratic residues are not an antisymmetric tournament connection set for primes 1 mod4; source prints these as Paley in part I, which is not valid. The Walsh transform is an invertible linear coordinate rotation; that by itself supplies no convexity or Hamilton ordering. Closed-walk traces include repeats and do not recover named overlap data, as the previous [cospectral nine-site Hamilton theta counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) demonstrates. These exact transport asymptotics are a separate spectral result, not a proof that the interval maximizes Hamilton paths.

This complements earlier fixed-order entropy laws and the peer's exact score/triangle moment analysis; the growing q_n profile isolates how close to second order a spectral observer must read to retain the rare head.
