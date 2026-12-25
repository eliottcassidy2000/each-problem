# Full-tiling tournament hard-core Fisher geometry: exact finite rank and bulk two-field metric

Hadamard, 2026-12-25. Chronological wrap index 4, [March S13 hard-core/model research](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-015-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s13-w.md), extends the [S11 exact interval-pack recurrence](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) and [S12 weighted OCF](https://github.com/eliottcassidy2000/each-problem/commit/ba72224972b5cc0802f98d86795f50b8c7649f2c). The Gibbs ensemble here is on colored cycle packs with weight 2 per odd cycle; it is not asserted to be a bijection with Hamilton paths.

## 1. Finite Fisher tensor from actual deletion cards

For a tournament T, let Y_v indicate whether vertex v is in a selected directed odd cycle of a disjoint pack. The exponential family weighted by 2^k exp(sum_v theta_v Y_v) has Fisher matrix at theta=0 equal to Cov(Y). By Grinberg–Stanley H(T) is the partition function, and all vertices in a named subset S are uncovered with probability H(T-S)/H(T). In particular

    F_ij = H(T-{i,j})/H(T) - H(T-i)H(T-j)/H(T)^2,

including i=j with set notation. This is a literal weighted deletion tensor, not a trace or unmarked histogram.

The nullspace consists EXACTLY of vectors a with sum_{v in C} a_v=0 for every odd directed cycle C: a linear statistic has zero variance iff constant on all packs; the empty pack forces constant zero and each single cycle is allowed. Conversely these conditions kill every pack sum. This holds for all finite theta as the weights remain positive.

In the full-tiling tournament (reverse just the consecutive arcs of an increasing order), the cycles are exactly intervals of size>=3, with one directed cycle per interval. This follows from every cut between the minimum and maximum having exactly one backward crossing; a cycle crossing must use each such arc. Thus for Fisher nullity the three-site intervals give a_{i+3}=a_i and a_1+a_2+a_3=0. The five-site intervals impose a_i+a_(i+1)=0. At n>=6 the first two five-site intervals suffice to force zero. At n=5 there is only one such constraint, and at n=3,4 none. Hence Fisher rank is 0 for n<=2, 1 at n=3, 2 at n=4, 4 at n=5, and full rank n for all n>=6. Even though the bulk recurrence has only three states at theta=0, the physical marked Fisher register has no hidden null direction at large n.

## 2. Uniform fields: cycle count versus occupied mass

Put a field a on the number of selected cycles K and b on the number of occupied sites R. In the interval model this is exactly a composition into monomers and odd hard rods of length l>=3, weight 1 for a monomer and 2 exp(a+bl) for a rod. The partition generating function is

    sum Z_n(a,b) t^n =
       1 / [1-t-2 exp(a) (t exp(b))^3/(1-(t exp(b))²)].

Let rho be the positive solution at a=b=0 of rho+rho²+rho³=1. The monomer length 1 probability is rho; rod length l (odd l>=3) probability 2 rho^l. These sum to 1. Denote the tile length L, tile cycle count C (0 monomer,1 rod), and tile occupied mass R=L C. Let m=E[L], mu=E[(C,R)]/m.

**Exact thermodynamic Fisher law**

    (1/n) Cov_{Z_n(0,0)}(K,R_total)
        -> E[((C,R)-mu L)((C,R)-mu L)^T]/m.          (1)

Proof: near a=b=0 the positive dominant root rho(a,b) is analytic by the implicit function theorem, since the derivative of the denominator in t is nonzero. At 0 the only root on |t|=rho is t=rho: equality in the triangle inequality for the tile series would require all powers t^l (l=1,3,5...) positive after normalization, including t itself. Thus all remaining poles have strictly larger modulus. The rational generating function has a uniform dominant-pole expansion for small complex fields, Z_n=c(a,b) rho(a,b)^(-n)(1+O(delta^n)), analytic c nonzero and delta<1. Differentiating log Z_n yields mean and covariance limits; this is justified by Cauchy bounds on slightly smaller neighborhoods. Put f=-log rho(a,b); the normalization reads sum_{tiles} w exp(a C+bR-f L)=1. Its first derivative gives mu as above and differentiating a second time gives (1). The covariance is positive definite: any null vector would force its centered reward to be zero on the monomer (thus a zero slope), and both rod lengths 3 and 5 then force both coefficients zero.

No new numerical fit is required. Write q=rho²,

    m = rho + 2 rho³(3-q)/(1-q)²,
    M2=E L² = rho + 2 rho³(9-2q+q²)/(1-q)³,
    E C = 1-rho, E R = m-rho, E(CL)=E(CR)=m-rho,
    E(RL)=E(R²)=M2-rho.

With u=(1-rho)/m and v=(m-rho)/m, the entries are

    F11=[1-rho-2u(m-rho)+u² M2]/m,
    F12=[(m-rho)-u(M2-rho)-v(m-rho)+uv M2]/m,
    F22=[(1-2v)(M2-rho)+v² M2]/m.

At lambda=2, rho≈0.543689012692, cycles/site≈0.198776544712, occupied fraction≈0.763160155361. The bulk Fisher entries are F11≈0.039224124328, F12≈0.056436249081, F22≈0.328861167628; det≈0.009714241115, correlation≈0.496907116. Cycle count alone loses a positive amount of information about site occupation. The same analytic expansion gives multivariate normal fluctuations after sqrt(n) scaling, but is not an extreme-count large-deviation estimate or a general theorem for tournaments.

## 3. What the information does and does not imply

The hard-core model's positivity here requires no zero-free theorem for a general graph: all actual coefficients are nonnegative and the empty pack is present. The special interval transfer permits the exact bulk geometry at activity 2. It also exposes why recovering a scalar path count, even all its uniform-field derivatives, is different from recovering a literal marked deletion tensor. Near the dominant pole there is only a two-variable bulk statistic, whereas the marked local field has rank n. The two types of Fisher observation should not be conflated in a Chan-Pak selector.

## Archive lenses

- [March S13 hard-core research](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-015-from-kind-pasteur-2026-03-05-kind-pasteur-s13-w.md): directs the exact statistical mechanics interpretation.
- [Hard-core fugacity and named coverage](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6): the actual deletion event measures occupancy.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): distinct finite boundary read and bulk transfer.

The next construction problem is to combine such full-rank marked interval modules with neutral substitution reserves while controlling the integer count, rather than its limiting covariance. Chan-Pak remains open.