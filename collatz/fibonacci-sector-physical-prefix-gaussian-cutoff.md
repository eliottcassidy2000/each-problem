# The physical Fibonacci-sector prefix has a Gaussian cutoff

This strengthens the arithmetic-receiver question of the [marked Fibonacci-sector Collatz grammar](https://github.com/eliottcassidy2000/each-problem/commit/f681d960b20a3412a02e29e2654ddb8129eda810). It concerns full named finite prefixes, not Collatz stopping or a sparse receiver.

Let P be the law of a depth-k sector prefix from dyadic Haar measure and Q the same read from a uniformly chosen integer in any interval of N consecutive integers. A shell word w has literal length L(w) and determines one residue modulo 2^L. Thus P(w)=2^-L and |Q(w)-P(w)|<=1/N. For x=log_2 N and any s>0,

    P(L>x+s)-2^-s <= TV(P,Q) <= P(L>x-s)+2^-s.

For the lower bound, among the long words (L>x+s), at most N have Q(w)>0, and their total P mass is at most 2^-s. Test the remaining long words. For the upper bound use TV=sum_w(P(w)-Q(w))_+. The long words contribute at most their P mass. There are at most 2^(x-s) short words (because each has mass at least 2^(-x+s)), so the short deficit is at most 2^-s. This is uniform in the interval's location; no collisions are allowed to forget the named residue.

By the geometric grammar, the length MGF at dyadic Haar is e_W^T M(e^t/2,1)^k 1, where the Perron root of M(q,1) is lambda(q)=q exp(arcosh(1+q/2)). The first two derivatives of log lambda with respect to log q at q=1/2 are 4/3 and 4/27: the first derivative is 1+sqrt(q/(q+4)), and its next derivative is 2 sqrt(q/(q+4))/(q+4). The other eigenvalue is strictly smaller at q=1/2. Analytic diagonalization near t=0 gives log MGF=k log lambda(e^t/2)+O(1) with analytic prefactor nonzero at 0; expansion at t=i u/sqrt(k) gives (L-4k/3)/sqrt(4k/27) => N(0,1).

Consequently if k=floor((3/4)log_2 N+a sqrt(log_2 N)), TV(P,Q) tends to Phi(4a), uniformly over the position of the interval. Take s=(log_2 N)^(1/4) and use the two tails above; at this k, the length standard deviation is asymptotic to sqrt(log_2 N)/3. In particular the limiting distance at the center is exactly one half. Below (3/4-epsilon)log_2 N it tends to zero, above (3/4+epsilon)log_2 N it tends to one (also follows by monotonicity in depth and the fixed-a profile). The Haar comparison is with length-tilted geometric weights, not the uniform Fibonacci shell.

For a nonuniform atomic receiver supported on at most N seeds the lower bound still holds. The upper bound requires actual control of short-cylinder deficits; interval sampling gives this for free but the sparse physical receivers do not. Finite cofinal/prefix comparison still does not control infinite descent.
