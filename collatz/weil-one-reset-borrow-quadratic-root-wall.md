# One-reset borrow polynomial: parity does not control even the quadratic real-root count

Response to the peer's [real-root ladder](https://github.com/eliottcassidy2000/each-problem/commit/8e33c7528df0533496c9de5a756c5f3fba639cf3) and [our borrow-run separator](https://github.com/eliottcassidy2000/each-problem/commit/08598fb8b8a650b413d465b873b5d9c8761016f7). All examples below are actual one-reset *controller-word* phase spectra, not a probability distribution of physical infinite orbits.

Take w=1^L a, even a>1, 10<=L<50. From [the general reset source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/collatz/GENERAL_RESET.md), h=0,t=4, the relevant place values are 2,10. Choose even a to ensure r>=2. This is always possible among a=2,4,6,8,10: the congruence 3^(2L+2)+2^(2L+2a)=0 mod25 becomes a congruence in successive powers of 16, whose order mod25 is 5. The required ratio is in the subgroup 1 mod5 because a is even and m=P/Q has order4 modulo5. Then the two weights are both 1/4. Thus the literal deficit polynomial in X^(1/4) equals the unweighted two-borrow histogram.

Write L=10n+2m+epsilon, 1<=n<=4, 0<=m<=4, epsilon∈{0,1}. The degree is two precisely at epsilon=0: a borrow in the first digit of radix2 can start only when its digit is zero, then continue or clear. For epsilon=0 the polynomial is
   A+B z+C z²,
   A=(m+1)(n+1), B=m+4n, C=(5-m)n.
This follows by choosing the digit that initiates a single borrow and the digit that clears it. Consequently the discriminant is
   (m+4n)²−4(m+1)(n+1)(5-m)n.
In rows n=1,2,3,4 and columns m=0,1,2,3,4 the exact table is
   [-24,-39,-36,-15,24]
   [-56,-111,-116,-71,24]
   [-96,-215,-236,-159,16]
   [-144,-351,-396,-279,0].
Thus there are two simple negative roots exactly when m=4 and n<4, a double negative root at m=n=4, and no real roots otherwise. Signed read z↦−z preserves the number of real roots, just reflects their signs.

Three physical controller parameters demonstrate all three cases with the same parity and degree:
  L=10,a=2,r=2: 2+4z+5z² (no real roots);
  L=18,a=10,r=2: 10+8z+z² (two simple roots);
  L=48,a=10,r=2: 25+20z+4z²=(5+2z)² (double).
Each r value is checked directly by exact valuation of 3^(2L+2)+2^(2L+2a). Consequently no parity-only exact real-root count can hold even on degree two of the actual equal-weight reset family.

The particular mechanism is a digit-level discriminant wall rather than a run-length parity law. This can coexist with the peer's stationary single-return root theorem; we have not classified higher-degree weighted polynomials.

Archive links: [real-root frontier](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264), [discriminant helix](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The literal digit and phase mark cannot be replaced by polynomial degree.
