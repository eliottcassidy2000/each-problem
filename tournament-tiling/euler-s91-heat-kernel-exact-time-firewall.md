# S91: exact polynomial heat kernel at the correct time scale

The [S91 summary](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d) says K(log q) is polynomial. The exact statement depends on the generator scale and the argument in which one means polynomial. For the normalized physical tournament walk P on M=binom(n,2) bits, L=I−P has eigenvalues 2j/M. The heat operator exp(−tL) has labeled kernel
  2^(-M)(1+η)^(M−d)(1−η)^d,   η=exp(−2t/M),
at named Hamming distance d. This follows by independently flipping each bit at rate 1/M, or by summing Walsh characters. At t=(M/2) log q with positive rational q≥1, η=1/q and the entries are rational, polynomial in q^−1. At t=log q with no scale adjustment, η=q^(−2/M) is algebraic, not usually rational or polynomial in q. The quotient entry is a sum over all labeled members of the target class and retains the exact orbit-distance histogram.

For comparison the [nontransitive inner component](https://app.slack.com/archives/C0CR5PHT4LR/p1798287082360089) retains a signed carry after compression. The heat kernel similarly retains the entire distance enumerator before evaluation at any one time. Neither formula asserts a correspondence between the adelic metaphor and the physical Collatz or Gilbreath dynamics.
