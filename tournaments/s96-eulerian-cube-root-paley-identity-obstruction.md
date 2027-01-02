# S96: cube-root Eulerian read cannot equal maximal Hamilton counts at larger Paley orders

AI-assisted transfer 1033; actual [S96 receipts](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49), [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/euler_identity_tournaments.py), and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/euler_identity_tournaments.out) read in full. Output actually aborts in part 5 (unescaped f-string name ij), not all advertised later Gaussian census is a completed source run.

Let E_n(z) denote the ordinary Eulerian polynomial counting ascents in all permutations. Let H_max(n) be the maximum Hamilton-path count on n vertices. The source notes |E_6(omega)|=189=H_max(7) for omega=exp(2 pi i/3). **For every prime p=3 mod 4, p>=11, |E_(p-1)(omega)| > H_max(p)**. In particular the proposed Paley-order identity cannot extend. This proof does not require an extremal tournament theorem at any large n.

Elementary upper: partition every ordered permutation into successive disjoint blocks of sizes b_i. For each fixed assignment of its unordered vertex subsets to the marked blocks, at most product H_max(b_i) internal orders can extend to a Hamilton path. Hence H_max(p)/p! <= product [H_max(b_i)/b_i!]. In particular b_i=2 (and one singleton) gives H_max(p)<=p!2^-((p-1)/2). Literal subset-DP census of all 1,024 five-site and 32,768 six-site boards gives H_max(5)=15, H_max(6)=45. Thus at p=11 using 5+6, H_max(11)<=311850; at p=19 using 6+6+6+1, H_max(19)<=29698510842000. Exact Eulerian coefficient recursion E(n,k)=(k+1)E(n-1,k)+(n-k)E(n-1,k-1), with E(1,0)=1, gives E_10(omega)=-448821 and E_18(omega)=-173331882039141 omega. Both strict inequalities follow.

For all larger p use the exact nearest-pole estimate. The Eulerian exponential generating function is

    sum_{n>=0} E_n(z) t^n/n! = (1-z)/(exp((z-1)t)-z).

It follows by summing (1-z)^(n+1) sum_{j>=0}(j+1)^n z^j for |z|<1 and continuing analytically. At z=omega the poles are t_j=(2 pi i/3+2 pi i j)/(omega-1). Each residue is -1/omega. For n>=1, cotangent partial fractions give

    E_n(omega)/n! = omega^-1 sum_{j in Z} t_j^(-n-1).

For clarity, set u=-i(z-1)t, theta=2pi/3. The reciprocal denominator is z^-1[-1/2-(i/2)cot((u-theta)/2)]; the cotangent's simple-pole expansion, differentiated once or more for n>=1, gives the absolutely convergent coefficient formula, since the constant subtractions do not contribute. Put rho=|t_0|=2pi/(3sqrt(3)). Since t_j/t_0=1+3j, the tail is bounded by sum_{k>=2} k^(-n-1)<=2^(-n-1)+2^-n/n. Thus

    |E_n(omega)| >= n! rho^(-n-1) [1-2^(-n-1)-2^-n/n].

For p>=23 use n=p-1, divide by p!2^-((p-1)/2): the lower ratio is
    (sqrt(2)/rho)^p/(sqrt(2) p) [1-2^-p-2^(-(p-1))/(p-1)].
We have sqrt(2)/rho=3sqrt(6)/(2pi)>7/6 using pi<22/7 and sqrt(6)>2449/1000, and sqrt(2)<3/2. The bracket exceeds 999/1000. At p=23 the rational lower bound (999/1000)(7/6)^23/(3*23/2)>1 by integer comparison; it increases thereafter because (7/6)p/(p+1)>1. Done. In fact any fixed nontrivial root z on the unit circle except -1 has a unique closest pole (take principal theta), giving its exact factorial-exponential rate (|theta|/[2|sin(theta/2)|])^-n for all n. At -1 the two equal closest poles explain parity cancellation, not all-order vanishing: the source output already gives E_3(-1)=-2.

Other source distinctions: its actual F(T,z) is the sum over valid Hamilton paths weighted by z^(ascents of the fixed label order). F(T,1)=H(T), not n!, and F(T,2) is generally not H(T), contrary to the later unexecuted prose. Summing F over all labeled tournaments is 2^(binom(n,2)-n+1)E_n(z), at every z, by the n-1 required independent arcs. Random relabeling of a FIXED T gives mean F=H(T) E_n(z)/n!: each particular Hamilton path sees a uniform permutation of new labels. This distinguishes the root-of-unity phase of the permutation ensemble from the unmarked tournament path count. The all-circle function is a labeled polynomial, not automatically a faithful decoder of the unlabeled board. Gaussian integer evaluation follows trivially from F's integer coefficients. No general Chan-Pak result or Sierpinski prime occurrence follows.
