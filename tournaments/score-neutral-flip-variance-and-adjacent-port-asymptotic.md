# Score-neutral flips: exact variance and leading joint-port coefficient

Source [S175](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd), full source read. The central binomial fiber fraction is literal; a global two-sheeted branched surface does not follow. The score map is many-to-one, not generically degree two. The alleged genus applies Riemann-Hurwitz to a nonidentified covering of a simplex; no such surface is established. Earlier audit disproved the self-evacuating ordinary SYT identification. The numerator (2k-1)!! is unreduced. The true uniform class mixing scale is [quadratic-log](https://github.com/eliottcassidy2000/each-problem/commit/a6e41e7b558da7f1ddf8f1c54b29caa5085c7726), so its product with f(n)^2 diverges rather than converging.

## Exact joint law
Let B(T) count flips preserving the *sorted* score multiset. For the named arc u->v this happens iff d(u)=d(v)+1, i.e. their external scores tie. Uniform tournament gives p=Pr(B_e=1)=C(2n-4,n-2)/4^(n-2). Set m=binom(n,2). Then EB=mp.

There are two kinds of distinct ordered pairs of named edges. For adjacent edges 01,02, expose the internal triangle bits (u,v,w) indicating forward arcs 01,02,12. Its internal scores s=(u+v,1-u+w,2-v-w). Let a=2u-1-(s0-s1), b=2v-1-(s0-s2). Independent remaining exterior scores Z_0,Z_1,Z_2~Bin(n-3,1/2). The event is Z_0-Z_1=a,Z_0-Z_2=b. Thus with M=n-3,
q=2^(-3M-3) sum_{u,v,w} sum_z C(M,z)C(M,z-a)C(M,z-b).
For disjoint edges 01,23, expose cross bits x=(x00,x01,x10,x11) indicating orientation from pair01 to pair23; X=x00+x01-x10-x11, Y=x00+x10-x01-x11. The independent exterior differences of each pair have symmetric lazy-walk law h_L(d)=4^-L C(2L,L+d), L=n-4. Therefore r=1/16 sum_x h_L(X)h_L(Y).
The exact variance is
Var B = mp(1-p)+n(n-1)(n-2)(q-p^2)+(m(m-1)-n(n-1)(n-2))(r-p^2).
Independent enumeration of all labeled boards at n=3..6 confirmed means 1.5,2.25,3.125,4.1015625 and variances .75,1.6875,1.796875,2.68890380859375. Exact binomial evaluation n=4..12: 1.6875, 1.796875, 2.68890380859375, 3.8384857177734375, 5.1779022216796875, 6.697437286376953, 8.389152302406728, 10.248251942684874, 12.270941777096596.

## Asymptotics
The adjacent pair q~2/(pi sqrt(3) n). One-dimensional de Moivre-Laplace gives the binomial local mass ~sqrt(2/(pi M)) exp(-2(z-M/2)^2/M) uniformly for bounded standardized z; uniformly bounded offsets a,b do not change it. Sum the product of three such masses by a Riemann sum of step M^-1/2: (2/pi)^(3/2) integral exp(-6x^2) dx /M=2/(pi sqrt(3) M). Binomial Chernoff tail and max mass O(M^-1/2) twice give negligible omitted tail as the standardized cutoff tends to infinity. Meanwhile p^2~1/(pi n).
Disjoint pairs are subtler: h_L(d)/h_L(0)=1-d^2/L + d^2(d^2+1)/(2 L^2)+O(L^-3) for bounded d by the factorial ratio. Enumerating the 16 four-bit patterns gives E(X²+Y²)=2, E(X²(X²+1)+Y²(Y²+1))/2=7/2, E X²Y²=1/2. Thus r/h_L(0)^2=1-2/L+4/L²+O(L^-3). But p/h_L(0)=(2L+1)(2L+3)/((2L+2)(2L+4))=1-1/L+7/(4L²)+O(L^-3), so p²/h_L(0)^2=1-2/L+9/(2L²)+O(L^-3). Hence r-p²=-1/(2pi n³)+O(n^-4), not a generic independent-pair covariance of order n^-2.
The adjacent term dominates:
Var B ~ (2/sqrt(3)-1)n²/pi.
Indeed single-edge variance is O(n^1.5), disjoint contribution O(n), and adjacent count ~n³. Since EB~n^1.5/(2sqrt(pi)), relative variance ~4(2/sqrt(3)-1)/n. Therefore B/EB ->1 in probability. This is exact concentration of the neutral score layer, far more physical than the putative branch-genus analogy. It is not an assertion about Hamilton-neutral arcs or topology.

The [peer's exposed named port law](https://github.com/eliottcassidy2000/each-problem/commit/77781eee28775bdf618e74e91fa898ab8cf05fa0) also sees the three endpoints as the variance-driving structure. Here the marked star rather than the disjoint pairs supplies the leading fluctuation.
