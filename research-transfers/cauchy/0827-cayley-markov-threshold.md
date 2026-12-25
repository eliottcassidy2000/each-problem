# Transfer 827 — Cayley boost: sharp stochasticity threshold and composition obstruction

Historical source: opus S90dy (3ddd2652cbe8592c186fa4f56997f2d9bbadce6c) changes only session metadata; its message proposes a Cayley boost and a formal group on tournament class space. The following makes a precise matrix version and distinguishes it from detailed balance, which is already exact.

Let P be the physical random-arc flip chain on unlabeled tournament classes, N=binom(n,2). Consider the Cayley family
C_a=(I+a(I−P))^(-1)(I−a(I−P))=2 R_a−I,
R_a=(I+a(I−P))^(-1), a≥0.
It preserves the labeled-induced stationary distribution and is self-adjoint in stationary weights. It is always row-sum one, and all its off-diagonal entries are nonnegative. But it is stochastic only up to a finite sharp step. At large n,

a_max = 1+1/(2N)+O(N^(-2)).

This is a positivity rather than a spectral-eigenvalue threshold.

## Exact criterion

For a>0, r=a/(1+a),
R_a=(1+a)^(-1) sum_{t≥0} r^t P^t.
Thus all entries nonnegative, and C_a is stochastic iff min_x R_a(x,x)≥1/2. In particular every a≤1 works because of the t=0 term. Each R_a(x,x) is continuous decreasing in a: reversibility gives its spectral measure with nonnegative weights and each scalar function 1/(1+a(1−lambda)) decreases. The limit is pi(x), the stationary mass of x, so for n≥4 some diagonal tends below 1/2. This gives a sharp boundary (and strict monotonicity for nontrivial irreducible chains).

## Matching upper and lower comparison with the labeled hypercube

Let R_a^lab be its labeled diagonal, independent of founder. Any return to the same labeled board is a return to its class, so R_a(x,x)≥R_a^lab. Uniformly for a in [0.9,1.1], the spectral expectation of the labeled diagonal is
R_a^lab=(1+a)^(-1) E[(1−r L)^(-1)]
       =(1+a)^(-1)[1+r²/N+O(N^(-2))],
where L=(sum of N independent Rademachers)/N. Symmetry kills odd moments, E L²=1/N and E L⁴≤3/N²; the geometric expansion remainder is bounded using |L|≤1 and r bounded away from 1.

For an upper bound on the *minimum* class diagonal, there exist founders with every nonidentity relabeling at Hamming distance >ell=ceil(20 log_2 n). To see this, fix a nonidentity permutation sigma moving s≥2 vertices. Its unordered-edge orbit deficit D satisfies D≥s(2n−s−2)/4 as in transfer 815. For each disagreement pattern between a board and its relabeling there are at most 2^(N−D) boards: specifying one bit per pair-orbit determines all other bits by the signed consistency relations. There are at most sum_{j≤ell} binom(N,j) possible low-disagreement patterns. Thus a union bound over permutations, using sum_sigma_nonidentity 2^(−D)=O(n²2^(−n)) (same deficit argument as transfer 815), gives probability exp(O(log² n))·O(n²2^(−n))=o(1). A founder outside this event is rigid and no path of length ≤ell can reach a different board in its class. For longer paths, the extra class-return probability is at most one, and the resolvent's geometric tail is at most r^(ell+1)=o(N^(-2)) throughout the stated interval. Therefore min_x R_a(x,x)=R_a^lab+o(N^(-2)) there.

The lower and upper expansions show the threshold lies in that interval for large n, hence solving 2 R=1 yields a=1+2r²/N+O(N^(-2))=1+1/(2N)+O(N^(-2)). This derives the coefficient from the exact two-step labeled return, while excluding misleading short relabel loops.

## No common Cayley formal group

On a mode of relaxation rate q=1−lambda, C_a has eigenvalue (1−aq)/(1+aq). Its product with C_b equals the scalar Cayley value at c=(a+b)/(1+ab q²). Hence for nonzero positive a,b, two distinct nonzero q's require distinct c's. Already degree two and degree three give distinct q at n≥4. There is no single scalar formal-group composition of these matrices; the Cayley parameter law is mode-dependent. Detailed balance still holds, since C_a is a real rational function of the reversible operator. This separates reversibility, stochasticity, and formal-group composition.

Three archive lenses: Cayley rapidity (2be513d3d3b3aab90b85c76af0f7b88f3f681872), signed endpoint-pair correction (SESSION-LOG lines 11322–11329 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f), and minimal common repair seams (f885be23e3208889225750f5d63a07d563517f76). Peer Shannon's full common score recovery rule (0c414e9408b0ee051275a0fb12792c9faba4cbc9 in each-problem) compares time-shifted actual chain laws; here the Cayley family is a distinct rational modification. No global open problem is claimed.
