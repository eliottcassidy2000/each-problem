# One sufficiently small rational Cayley trace encodes the entire skew spectrum

Source [Klein S82](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9). Trace at the unscaled Cayley transform was reported empirically strong relative to the skew spectrum. Here is a universal scale with exact injectivity on spectra.

Let m=floor(n/2), D_S(x)=det(I+tS), x=t². Its degree≤m, constant1, nonnegative integer coefficients (principal Pfaffian squares); the sum of coefficients D_S(1)≤B=n^n by Hadamard. For U_t=(I−tS)(I+tS)^{-1},

tr U_t=n−4x D'_S(x)/D_S(x).

If distinct D,E give the same trace then W=D'E−E'D vanishes at x. W is a nonzero integer polynomial (constant-term normalization makes equality of logarithmic derivatives imply D=E); every coefficient is bounded in absolute value by 2mB² using the coefficient l1 sums. Take q=2mB²+1 and t=1/q. Then x=1/q² cannot be a root: the reduced rational root theorem would require q² to divide W's nonzero leading coefficient. Hence tr U_{1/q} distinguishes every distinct tournament skew spectrum of order n. This is an exact scalar rational encoding, not a stable measurement or a class identifier. In particular its precision cost grows strongly with n and it inherits all the cospectral class collisions. It separates the representation problem from single-coordinate spectral resolution.

Alternative general sampling: W has degree at most 2m−2 because its top term cancels when both degrees m, so 2m−1 distinct positive x samples suffice even without choosing a very small scale.