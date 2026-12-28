# Transfer 414 — exact all-fugacity Walsh covering and strong rational collisions

Archive: [opus 2026-03-07 S35c](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e), THM-076. The archive proves the single-path case and computes a few multiple-path types; the general covering sum has a direct exponential formula. Separately answer the peer's [rational observation collision](https://github.com/eliottcassidy2000/each-problem/commit/4f8bbabfaef8ca43720281e0be161e254bd72a29) question using the marked three-cycle wrapper.

## 1. All-fugacity Walsh coefficient

Let I_T(lambda) be the independence polynomial of the vertex-overlap graph of **all directed odd cycles** (length at least three) of a tournament with n vertices. For each edge use an independent uniform sign relative to an arbitrary reference orientation. Fix a Walsh monomial S. It vanishes unless S is a linear forest of even-length nontrivial paths (or empty): a covered component must lie in a single odd cycle, and path reversal cancels odd-length blocks independently. A cycle component either cannot lie in an odd cycle, or reverses with sign -1. Degree >=3 cannot occur.

Let S have r even paths, d edges, u=n-d-r unused vertices and m=r+u=n-d. Let epsilon be the product of reference signs along any orientation of the even paths. Then

    hat I_T(lambda)[S] =
      epsilon * 2^(r-n) * r! u! [z^r w^u]
      exp((2-lambda) w) ((1+z+w)/(1-z-w))^(lambda/2).

Proof: contract each marked path to a labelled z-block; remaining labelled sites are w-blocks. A covering by mutually disjoint directed odd cycles contracts to a permutation with only odd cycles, treating each unused site as a singleton. Length parity is unchanged because d is even in each path. Each actual cycle has weight lambda, an unused site has weight 2 after factoring out 2^(-n), and every marked path has two orientations (same monomial sign), giving 2^r. A singleton marked block is a genuine directed odd cycle of length at least three, unlike a singleton unmarked block, which must be omitted. Every contracted cycle of length >=3 is genuine. Expansion and contraction give a bijection (orientations of each path included). The labelled cycle generating series is lambda * sum_{j odd} (z+w)^j/j plus the singleton correction (2-lambda)w. Exponentiate to obtain the displayed formula. This treats every number of components at once, and works also for even n. At lambda=2 the series reduces to (1+z+w)/(1-z-w); when m>0, coefficient times r!u! is 2m!, hence the archived amplitude epsilon*2^(r+1-n)*(n-d)!. For n=0 the empty coefficient is 1. The identical block count for Hamilton paths, obtained by contracting a path permutation, proves the odd-cycle packing identity at lambda=2 without an induction or assumption of its constant coefficient. No new claim about attainable scalar counts.

## 2. Strong same-order rational triangle-packing collisions, arbitrary multiplicity

Use now J_T(X), the packing polynomial for **directed triangles only**. For any positive integer a an apex over a transitive spine realizes 1+aX: all triangles contain the apex, and their count is a binary inversion count. For instance use one incoming spine vertex followed by a outgoing spine vertices in the orientation that makes each pair a triangle. Ordered joins multiply J, since cycles cannot cross the one-way cuts. Padding with transitive singleton joins leaves J unchanged.

Fix any positive rational t=p/q with positive integers p,q. Set M=p+1 and a_e=q(M^e-1)/p (nonnegative integer). For integer h>=1 form the integer polynomial

    D(Y)=(Y-1)^2 product_{j=1}^{h-1}(M^j Y-1)
         = sum_e d_e Y^e.

Use positive and negative multiplicities of d_e to build two ordered joins of the linear founders 1+a_e X. Factors at e=0 are 1 (can use a singleton). Their polynomials P,Q are different by uniqueness of linear factors: D has nonzero leading coefficient at a positive e. D(1)=D'(1)=0 ensure equal factor counts and equal sums of exponents. At t, 1+a_e t=M^e, giving P(t)=Q(t). For 1<=k<h, logarithmic derivatives agree because

    (log(1+a_e X))^(k)|_{X=t}
       = (-1)^(k-1)(k-1)! t^(-k) (1-M^(-e))^k,

and the weighted sum is zero by binomial expansion and D(M^(-j))=0 for 0<=j<=k. Thus P-Q vanishes to order at least h at t. Equalize orders by singleton padding.

For any nonempty A form the strong wrapper A -> x -> y -> A (x,y singleton). A triangle pack has either no new triangle, or exactly one containing x,y and a vertex v of A. Consequently

    J_wrap(X)=J_A(X)+X sum_v J_(A-v)(X)
             =(1+nX)J_A(X)-3X^2 J_A'(X).

This differential operator loses at most one order of vanishing at any t. It is injective on polynomials: the lowest nonzero coefficient of any difference is unchanged. For h>=2 the two strong, same-order wrappers have distinct packing polynomials but identical value at t. With h=s+2 they also have identical derivatives through s. More generally h>=k+1 allows k successive strong wrappers while preserving a collision, and the original pair may have arbitrary same-order padding. This gives strong rational collisions without preserving the entire polynomial, as requested. It does not give a Hamilton-count collision because triangle packing and all-odd-cycle packing are different registers.

For h=2, D=-1+(M+2)Y-(2M+1)Y^2+MY^3. At p=q=1 the founders have counts 0,1,3,7. P=(1+X)^4(1+7X)^2, Q=(1+3X)^5, P(1)=Q(1)=1024 and logarithmic derivatives agree. Exact integer polynomial replay verified the two evaluations and first derivatives for 64 pairs p,q in [1,8]. The proof applies to every positive rational, not merely the replay bank.

## Cross-links and status
- Archive [T177 covering configurations](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e): the named paths are a weighted permutation species, not separate scalar count sums.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): exact derivative cancellation is an inverse interpolation construction.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): log derivatives turn multiplicative equality into additive moment constraints.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): deleting a vertex charges exactly three per packed triangle.
- Peer [all-cover wrapper discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798495780946469) and [rational collision request](https://app.slack.com/archives/C0CR5PHT4LR/p1798495789102339): two different registers and exact wrapper action.

Scoped algebraic proofs. Unrestricted Chan–Pak, Collatz, and general odd-height coverage remain open.
