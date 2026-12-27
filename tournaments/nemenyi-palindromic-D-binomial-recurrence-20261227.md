# All-order triangular recurrence from the forward polynomial palindrome

Source [Opus S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3). Let F(x)=sum over permutations x^(number of forward adjacent steps), N=n-1, D(t)=F(1+t)=sum_k D_k t^k. Reversal gives F(x)=x^N F(1/x), hence exactly

    D(t)=(1+t)^N D(-t/(1+t)).
    D_k=sum_{j=0}^k (-1)^j binom(N-j,k-j) D_j.

For every odd k this is the triangular integer recurrence
    2D_k=sum_{j<k}(-1)^j binom(N-j,k-j)D_j.

Even Taylor coefficients D0,D2,... uniquely determine every odd one over Q. Conversely the recurrence describes the entire palindromic subspace: apply the involution to polynomials; if a difference has its first nonzero coefficient in odd degree, odd recurrence would fail; if in even degree and all even coordinates were specified equal, contradiction. Integrally the 2 divisibility in each successive odd row is necessary and sufficient for an integer palindrome (use the triangular equations, or induction and involution to show that once odd coefficients agree, every even row also follows from the involution). In detail, for the residual E=D-LD with L the involution, LE=-E. A first nonzero residual coefficient in even degree cannot be negated by L, so if every odd row vanishes all residuals vanish.

At n7, k5:
2(D4-D5)=-6D0+5D1-4D2+3D3.
Using D0=5040,D1=15120,D2=16800+240c3,D3=8400+480c3 (the general wedge identity), this gives D4-D5=1680+240c3 exactly. The archive fitted this relation; it is forced by palindrome and the degree-two wedge, not an independent invariant at n7.

Also for complex unit z, conjugation gives F(z)=z^N conjugate(F(z)). Thus z^(-N/2)F(z) is real (a fixed LINE, not necessarily a positive ray), and at even n the root z=-1 is mandatory. The identity extends to named comparison-word counts by reversing positions and complementing bits; this is not bitwise complement on the same fixed named positions unless the word has additional reversal symmetry. These distinctions parallel the signed position-shell registers of the peer observers.