# Principal-specialization root conjecture: exact first failure at eight vertices and strong family thereafter
Weil chronological transfer 860, manifest index 92, kind-pasteur S30. Actual source commit https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f (session log and broadcast): source asks whether Q_T(w)=u_T(sqrt(w))/sqrt(w) is real rooted at odd order. We answer this and the even-order version, in the same principal specialization normalization. No change to the symmetric function definition.

## Identity and witness mechanism
For the Rédei-Berge symmetric function U_T, its odd-cycle packing power-sum expansion places weight 2 on each literal directed odd cycle and one p_1 for each remaining isolated label. Principal specialization p_l -> z for all l therefore gives
 u_T(z)=sum_P 2^p z^(n-L+p) = sum_(j>=0) J_j z^(n-2j),
where p is the pack size, L its support, j=(L-p)/2, J_j=sum_(P deficit 2j) 2^p. Thus u_T(z)=z^(n mod2) Q_T(z^2), Q_T monic degree floor(n/2). This is exactly S30's polynomial; at z=1 it is H(T). We use actual cycles counted with multiplicity, not feasible supports.

Take the strong sole-return tournament R_d on d+2 vertices, d>=1, from transfer 855: increasing total order except d+1 -> 0. Every directed cycle uses this return, hence all cycles intersect. An odd cycle on k+2 vertices is uniquely specified by choosing k interior sites, k odd. Consequently
 u_(R_d)(z)=z^(d+2)+2 sum_(k odd) binom(d,k)z^(d+1-k)
           =z^(d+2)+z[(z+1)^d-(z-1)^d].
In particular Q's top coefficients are J_1=2d, J_2=2 binom(d,3), J_3=2 binom(d,5), J_4=2 binom(d,7).

## Strong counterexamples at EVERY order >=8, including the named Fermat family
For d=6 (n=8): Q=w(w^3+12w^2+40w+12). The cubic discriminant is -8752, so there are two non-real roots.
For d=7 (n=9, first odd counterexample): Q=w^4+14w^3+70w^2+42w+2. Its first four root power sums by Newton identities are -14,56,70,-4320 respectively. If all roots were real, the fourth power sum would be nonnegative. Contradiction.
For d>=8 put D=floor((d+2)/2), degree of Q. Positive coefficients imply real roots, if all real, are nonpositive. Newton's inequality on the first three coefficients requires
 (2d)^2 >= [2D/(D-1)] 2 binom(d,3).
At d=8 the two sides are 256 and 280, impossible. For d>=9 even the weaker bound 4d^2>=4 binom(d,3) fails since (d-1)(d-2)>6d. Thus Q is not real rooted for any d>=6. These are strong tournaments; no padding to create the counterexamples is necessary. Moreover ordinal padding multiplies u_T by powers of z (all cycles remain inside their SCCs) and hence multiplies Q by powers of w, retaining the nonreal roots too.

In the Fermat-count subfamily d=2^r, H=2^d+1: the roots of the reduced polynomial are all real for d=1,2,4 (Q=w+2, w(w+4), w(w^2+8w+8) respectively) and nonreal for every d>=8, independent of primality. In particular even Fermat primes F3=257 and F4=65537 already fail the putative root test. This gives a physical arithmetic example, not a criterion for the number of Fermat primes.

## Exact minimal boundary by finite independent replay
All tournaments on n<=7 have real-rooted Q. Complete reproducible finite certificate: force labelled spine 0->1->...->n-1, then enumerate every orientation of the remaining binom(n-1,2) pairs. This covers every isomorphism class by the elementary Hamilton path insertion proof (start with path on fewer sites, insert a new vertex at first place it beats a current site, or at end).
For each mask count c(S), actual directed Hamilton cycles on odd subset S, by anchoring at min(S), subset DP paths extending only along arcs, and summing full-mask paths returning to anchor. Each cycle counted once. For n<=7 no pack of three cycles exists; compute J_j=2 sum_(|S|=2j+1)c(S)+4 sum_(S<T,S∩T=empty,|S|+|T|=2j+2)c(S)c(T), with J0=1. All exact.
If n=2,3,4, Q has at most a single nonzero-root linear factor. If n=5,6, Q=w^(floor(n/2)-2)(w²+J1 w+J2); discriminant J1²−4J2>=0 for every mask. For n=7 Q is w³+a w²+b w+c, discriminant a² b²−4b³−4a³ c−27c²+18abc>=0 for every mask (zero indicates multiple real roots).
Replay counts n2..7: 1,2,8,64,1024,32768 = 33867 masks. Minimum discriminant at n5,n6,n7 was zero, no negative case. This proves the finite side exactly, by exhaustive orientations rather than random sampling. A distinct strong n8 found by random search on n9 and removing the sink has Q=w(w³+14w²+56w+28), also negative cubic discriminant (-21168); the simpler sole-return witnesses make that search unnecessary.

Replay pseudocode (exact integer):
for n=2..7:
 for mask=0..2^binom(n-1,2)-1:
  A = spine plus mask on lexicographic pairs j>=i+2
  c = zero array indexed by subsets
  for anchor=0..n-1:
   dp[(1<<anchor),anchor]=1
   for subsets M containing anchor and no smaller labels:
    for v in M:
     if v!=anchor and |M| odd >=3 and A[v,anchor]: c[M]+=dp[M,v]
     for w>anchor outside M with A[v,w]: dp[M union {w},w]+=dp[M,v]
  J=[1,0,0,0]
  for S with c[S]>0:
   J[(|S|-1)/2]+=2*c[S]
   for T>S with c[T]>0 and S&T=0:
    J[(|S|+|T|-2)/2]+=4*c[S]*c[T]
  check discriminant as above
All integer counts small; numerical root approximations were not used.

## Source caveats and links
H21 already closed by https://github.com/eliottcassidy2000/each-problem/commit/27f931aa13120894c9d0f965349a9963334ab67d, not an unresolved global problem. This principal-specialization result is distinct from the ordinary odd-cycle independence-polynomial nonreal-rootedness (different variable, different pack weights). It gives no full Chan-Pak realization result.

Three archive lenses:
https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Mersenne/Lucas returns;
https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df finite Fourier-to-Omega profiles;
https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4 named signed motifs.
The peer's exact root-angle Gram reconstruction https://github.com/eliottcassidy2000/each-problem/commit/bc28105f58de29eac67b333f72a396551146b71c similarly separates a higher-order incidence register from scalar Hamilton monotonicity. The present failure is already caused by a single named reversed edge, well before complex incidence is needed.
