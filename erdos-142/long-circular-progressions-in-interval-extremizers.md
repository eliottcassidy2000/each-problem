# Long circular progressions in every choice of interval extremizer

Write r(n)=r_3(n). For odd n and an arbitrary extremizer A in [0,n), let M(n,L) be a maximum disjoint packing in A of cyclic three-term progressions whose step d has circular norm min(d mod n,(-d) mod n)>L. The three residues are distinct. For any integer 1<=L<n/2,

    3 M(n,L) >= r(n)-r(2n)/2-r(L).

The inequality is pointwise, independent of the choice of A. A collar now removes *short projected steps*, not merely short literal steps in the double interval.

## Proof

Remove the vertices of a maximal packing and the members of A in [n-L,n); call the residual B. Take two identical copies B and n+B. An ordinary 3-AP in these copies cannot have step divisible by n, since its total span is less than 2n. Because n is odd, its three projected residues are distinct. If its circular step norm is > L, maximality of the packing rules it out. Otherwise orient the projection using the signed representative of the step with absolute value at most L. If neither adjacent step wraps around the circle, the projection is an ordinary nonconstant 3-AP in A. If there is a wrap, one of its adjacent endpoints is in [n-L,n), for either sign, contrary to the collar deletion. Thus 2|B|<=r(2n). The collar contains at most r(L) elements, giving the inequality.

## Quantitative log-scale consequence

Suppose n has a deficit F(log n)=log(n/r(n)) >= c(log n)^gamma eventually, for some 0<gamma<1 (as in the dossier's power-growth input). Fix T=2^j, choose s=ceil(T^(1-gamma) exp(K sqrt(log T))), and put L=floor(n/(2s)) on the shell T<=log n<2T. Then for any choices of interval extremizers,

    sum_{odd n<=X, n large} M(n,L)/(n r(n)) >> (log X)^gamma.

In particular there are infinitely many odd n with disjoint packings of size Omega(r(n)/(log n)^(1-gamma)), consisting of circular progressions of step norm at least const*n/[(log n)^(1-gamma) exp(K' sqrt(log log n))], where K' can be taken to be K.

To see the normalization, subadditivity gives x=r(2n)/(2r(n)) in [1/2,1]. Thus 1-x >= (-log x)/2, and -log x=F(log(2n))-F(log n). The carry-free padded product used in the previous collar proof gives r(L)/r(n)<=1/r(s), and Behrend's lower bound r(s)>=s exp(-C sqrt(log s)) makes the weighted collar error on each shell O(T/r(s))=o(T^gamma) for fixed K>C. Across all shells through X the errors are o((log X)^gamma), since the T^gamma form a geometric series (the final partial shell is bounded by its full-shell error).

For clarity, with F(t)=t-log r(ceil(exp t)), replacing the weighted sum over odd n by half the integral introduces O(1) total error: on x in [n,n+2] the discrepancies in each log r term are O(1/r(n)), using 0<=r(a+1)-r(a)<=1, and 1/n versus 1/x costs O(1/n^2) times a bounded log difference. Both series converge by Behrend. The integral of F(t+log 2)-F(t) through log X telescopes to the right boundary interval minus a fixed left boundary interval; the assumed eventual growth gives Omega((log X)^gamma). If all sufficiently large M/r were less than a sufficiently small constant times (log n)^(gamma-1), their sum would contradict that lower bound by integration. These witnesses are modular, not ordinary APs inside A, so this says nothing about either signed power mean or the fixed-length asymptotic.

The preceding [literal near-linear collar](https://github.com/eliottcassidy2000/each-problem/blob/3dff4a1b17b505f3d44ff1f5688136a1438479bd/erdos-142/near-linear-crossing-steps-by-padded-collar.md) did not rule out a long literal step with a short projection. The two-copy cap, odd modulus and projected wrap test address that gap; the threshold gain uses the cumulative growth signal rather than requiring finite total collar error.

Archive analogies: [physical/Weyl factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14477-L14482) keeps separate physical and projected tests; [the discrete near-AP residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28754-L28759) motivates keeping a named gap cutoff; [odd-cycle versus Hamilton ledgers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61003-L61008) are another reminder that witnesses depend on the observable.

Finite sanity check: for each odd n=3,5,...,15, enumerate ordinary AP-free bit masks B and integer collars 1<=L<n/2. Keep masks with an empty collar and no circular step of norm > L. Literal ordinary AP testing on the two-copy mask passed all 4,380 retained (n,B,L) instances. This is a check of the wrap argument, not used in the estimate.
