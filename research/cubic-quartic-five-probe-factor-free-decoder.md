# Five-probe, factor-free quartic-point descent on a smooth cubic surface

**Scope.** Given a smooth cubic F over Q and a supplied noncoplanar closed point p of degree 4 (coordinates in a presented quartic field L), produce a rational point by fixed-size rational linear algebra and multiplication in L and L⊗L. Polynomial height in the supplied data. This is not a bound for finding the quartic point.

Source: Alexeev–Schreieder, [§4, Lemmas 4.2/4.6 and Proposition 4.8](https://arxiv.org/html/2609.15930v1#S4). Credits: Hadamard's skew tangent and matching quartic, Euler's [matching-pencil classification and audit](https://github.com/eliottcassidy2000/each-problem/commit/f5914067a58567d499e8709dd46c5057c6d111e6). The new simplifications are that any pencil suffices (five probes, not 42), no Delta or maximal support evaluation is needed in the algorithm, and the matching branch uses an idempotent and trace, not field factoring.

## 1. Pencil
Choose homogeneous coordinates p∈L^4. Let P be the invertible matrix of four conjugate columns, G=Tr(pp^T)=PP^T. Solve ∇F(p)^T GMp=0 in L for rational skew M; four rational equations in six variables, hence kernel dimension ≥2. Pick ANY two independent solutions M0,M1.

For each t=0,1,2,3,4, set M=M0+tM1 and v=−GMp. In the conjugate frame the tangent rows are U=P^TMP, skew; each row nonzero since Galois transitively permutes them and M≠0. They are genuine tangent directions because their diagonal components are zero. The support graph is Galois-invariant regular, hence a matching, C4, or K4.

Find the quadrics Q through the doubled p by solving Q(p)=dQ_p(v)=0 in L. In conjugate coordinates, the four values Q(p_i) eliminate diagonal monomials. On six remaining edge coefficients, the tangent constraints are weighted incidence, rank 4−number of connected components. Thus dim of quadrics is 4 for a matching and 3 otherwise.

At dim 3, solve the 20×12 rational coefficient system F=Σ H_i Q_i, H_i linear. If soluble, take any nonzero common kernel vector of the H_i (≤3 rows). This is a rational point, regardless of whether the quadrics had finite base locus. If insoluble, try next t. At dim 4, use §3 immediately.

## 2. Why one of five probes always succeeds
If a pencil's generic support is not full, every rational nonzero member also has nonfull regular support. A matching works by §3; a C4 works by Proposition 4.8 and Lemma 4.2.

For full generic support, use the signed opposite-edge products X=U01 U23, Y=−U02 U13, Z=U03 U12 as binary quadratics on the pencil. Delta=−(XY+XZ+YZ) cannot vanish identically. For completeness, write X=gu,Y=gv with u,v coprime. Since u+v divides g, homogeneity gives X=h u(u+v), Y=h v(u+v), Z=−h uv, with degree(u)=degree(v)≤1. If constant, all products are proportional to a common quadratic. The two linear factors must be distinct (otherwise all six edge forms proportional, violating pencil injectivity). Their two classes each use one edge per matching, so they are a star and its complementary triangle; Galois must fix the star apex, impossible. In the linear case three distinct proportional edge pairs each meet at an apex. Those apices form a Galois-invariant multiset of total size three on a transitive four-set, impossible. (All statements after scalar extension; equivalence classes are intrinsic and Galois permuted.)

Hence Delta(1,t) is a nonzero polynomial of degree ≤4. One of five probes has Delta≠0. It either has C4 support, which works as above, or full support, where Lemma 4.6 gives a finite net. A matching has Delta=0. In either connected success case Lemma 4.2 guarantees the 20×12 solve. We need neither compute Delta nor locate its roots nor force all six edge forms nonzero. Any five distinct rational projective pencil coordinates suffice.

## 3. The matching branch without factoring
Set B=L⊗_Q L (dimension 16) and w=(p⊗1)^T M(1⊗p)∈B. Over a splitting field, its coordinates are U_ij (including zeros on the diagonal). Because B is finite étale, B=ker(m_w)⊕im(m_w) where m_w denotes multiplication by w. Obtain the support idempotent e as the projection of 1 to im(m_w) along ker(m_w), by a fixed linear solve. Over the splitting field e is one precisely on the four ordered matched pairs, zero elsewhere.

Define σ(a)=Tr_{B/L}(e(1⊗a)), where L acts via first tensor factor. On conjugate coordinates this is the unique partner permutation. Therefore σ is a Q-algebra automorphism of L, σ²=1, σ≠1. Solve for its fixed subspace K=L^σ, a quadratic field. No factoring, splitting-field formation or enumeration of automorphisms is needed.

q=p+σ(p) is nonzero by independent conjugate columns, lives in K^4, and is on the matched line contained in F=0: the line contains the two length-two tangent schemes, so its restriction of degree 3 vanishes identically. The conjugate line is disjoint; hence q and its K-conjugate are projectively distinct, so q is truly degree 2. Choose trace-zero α∈K nonzero, α²=D∈Q×, write q=u+α v with rational u,v. They are independent. The binary cubic F(su+tv) is divisible by t²−Ds². If zero, return u, otherwise the remaining homogeneous linear factor has a rational projective zero (including infinity); return that point. This uses only linear solves and polynomial division.

Every matrix size and number of probes is absolute. Fixed-degree input field multiplication, fixed-dimensional elimination, and rational arithmetic give a polynomial bound (absolute exponent) in the max input integer height. This closes the supplied noncoplanar quartic compiler entirely by linear operations; the coplanar branch of the cited source has its separate conic residual construction. The unconditional general PR seed-height gate remains open.

## Archive transfers
* [Binary idempotent tournament Witt spectrum](https://github.com/eliottcassidy2000/math/commit/91027f1a56b1f52d5e3b8dd6987f1778bf968db7): complementary kernel and image determine a projection. Here finite étaleness supplies exactly that complement, and the projection of 1 reads the literal matched edge.
* [Mixed Klein-secant product costs without rereads](https://github.com/eliottcassidy2000/math/commit/2d1a31d37227423cd96fcba1af520d7566ca4ae4): an adaptive certificate tests whether a particular report terminates, without reconstructing all hidden slots. Here the solve tests successful descent directly and avoids reading the six edges or discriminant.
* [Laurent Keller pencil and signed grading](https://github.com/eliottcassidy2000/math/commit/9851b87ee3264c82b5cb7f57ea080940d96df7fa): coefficient identities along a pencil eliminate an entire uncontrolled search. Here the quartic obstruction gives a bounded projective sampling bank, with no claim that the Keller theorem transfers literally.
