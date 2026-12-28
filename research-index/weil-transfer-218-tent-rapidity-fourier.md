# Exact tent-log Fourier overlap (transfer218)
Source pinned math7aa86d85a019c1b5744e217af7c38e608234b470 index4863 Klein July23 S403 commit33b8a93554cea76af78d9c01c23ba23fc48d6360. The archive connected the odd Fourier harmonics of a tent and artanh; the actual integral has a different weight.

For 0<r<1 let a=2r/(1+r²). Then
log(1+a cos(2pi v t))=-log(1+r²)+2 sum_(k>=1)(-1)^(k+1) r^k cos(2pi k v t)/k
by factoring into 1+r exp(±i theta). The tent ||u t|| has Fourier series 1/4-(2/pi²)sum_(j odd>=1) cos(2pi j u t)/j². Both series converge absolutely. Let g=gcd(u,v), U=u/g,V=v/g. Orthogonality requires k=U h,j=V h. If V is even the covariance of tent and log factor is exactly zero. If V is odd, h must be odd, giving
Cov(||u t||, log(1+a cos(2pi v t))) = -2(-1)^(U+1)/(pi² U V²) sum_(h odd) r^(U h)/h³.
The odd series is a trilogarithm difference Li_3(z)-Li_3(z²)/8, not artanh itself. A shift of the log center gives the corresponding cos phase inside the absolutely convergent sum. As log product is sum of log factors, this gives the exact linear tent/log-Riesz overlap for a finite bank of speeds, no unknown higher relation terms in THIS observable. In contrast min of several tents is nonlinear and this formula does not evaluate the actual Riesz-weighted loneliness average.

In particular odd-harmonic arithmetic alone cannot identify a log-energy snippet with a runner measure proof. Two logarithms of rational amplitudes may have a different optimization origin. The explicit parity vanishing and inverse-cubic weights are a concrete connection, without claiming provenance or a general LRC improvement.