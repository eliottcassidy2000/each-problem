# Transfer 1039 (Opus S26): exact infinite-depth Collatz model Hölder radius and resolvent

Source session stable ID opus:2026-10-13:S26, pinned [2e6d7c5940e4a31e67ed87e3cc25db6c5ddd5b32](https://github.com/eliottcassidy2000/math/commit/2e6d7c5940e4a31e67ed87e3cc25db6c5ddd5b32). Read the actual [THM-4629](https://github.com/eliottcassidy2000/math/blob/2e6d7c5940e4a31e67ed87e3cc25db6c5ddd5b32/01-canon/theorems/THM-4629-twisted-transfer-law-step-count-characters-of-collatz-orbits-hear-the-near-returns-by-congruence-class.md), its scope remark and the commit's MISTAKE-598 and census corrections. The audit correctly distinguishes finite compression from invariance of the full mixed 2-adic/3-adic model, removes an unjustified census extrapolation, and identifies the unproved infinite 3-adic regularity step. This transfer gives an exact operator-theoretic boundary for the *model*, not a new Collatz convergence or integer error theorem. Previous transfer 1038 proved a distinct qualitative joint-residue conclusion conditional on the archive's affine coalescence theorem.

## 1. Exact norm and essential spectral radius on marked Hölder space

Work on Z_3 with ultrametric d(x,y)=|x-y|_3. For gamma>0 let H_gamma be the complex gamma-Hölder functions modulo constants, with norm |f|_gamma=sup_{x!=y}|f(x)-f(y)|/d(x,y)^gamma. This is Banach (fix f(0)=0). Let h_gamma be the closure of locally constant functions in that norm (little Hölder space). Put
    P f(x)=f(x/2),    C f(x)=f((3x+1)/2),
    T=a P+b C,    R=|a|+3^{-gamma}|b|.
Here a,b are arbitrary complex numbers; for THM-4629 they are the two twisted scalar branch coefficients, a=zeta^alpha exp(-s)/2, b=zeta^(alpha+beta) exp(s(theta-1))/2. Then on BOTH spaces,
    ||T^j||=R^j=||T^j||_essential  (j>=1),
    r(T)=r_essential(T)=R.
For every |z|>R,
    ||(zI-T)^(-1)||=1/(|z|-R).
In particular the ENTIRE circle |z|=R is in the spectrum when R>0. The formulas also hold in the trivial zero-operator case for |z|>0. These are operator norms on the quotient by constants, not on the full unquotiented space.

Upper bounds: P is an isometry, C contracts distances by exactly 1/3, so ||T||<=R and the power bound follows immediately.

Lower bound: every word w of length j in the two maps is an affine map F_w(x)=(3^k x+c_w)/2^j, where k is its number of C branches. Distinct words of a fixed j have distinct affine maps: equal slopes force the same k; equal intercepts would force the same unique original residue mod 2^j given by 3^k r+c_w=0 mod 2^j. This residue is exactly the residue realizing that parity word under the integer shortcut Collatz map, by induction on the branch and parity. Distinct lengths also give different slopes (unique prime factorization). Thus the finite map bank of all words of lengths <=J is literal, even though images can agree at isolated points.

Choose a base x avoiding the finitely many pair coincidences. For y=x+3^L with L sufficiently large, the pairs (F_w(x),F_w(y)) lie in disjoint small neighborhoods for different words, and their distances are exactly d_w=3^{-k}3^{-L}. For each w whose coefficient A_w is nonzero, assign f the constant value conjugate(A_w)/|A_w| times d_w^gamma on the 3-adic ball around F_w(x) of radius d_w/3; set f=0 outside their union. F_w(y) is outside that ball. Choose L so large that twice the largest assigned amplitude is below the gamma-power of every distance between distinct word neighborhoods; this is possible because their separations at x are fixed. Within a ball f is constant, from the ball to any point outside it the distance is at least d_w, and between balls the preceding bound applies. Hence |f|_gamma<=1. It is locally constant, so it belongs even to the little Hölder space. With A_w=a^(j-k)b^k and a fixed length j, every term in the difference (T^j f)(x)-(T^j f)(y) is nonnegative real, giving equality in the binomial bound R^j. If a coefficient is zero omit that ball.

## 2. The infinite-dimensional part has the same radius

Fix j and choose a generic base x_0 where all its word images are distinct. Choose a sequence x_i=x_0+3^{L_i}, L_i increasing rapidly, and y_i=x_i+3^{L_i+C}, with fixed integer C so large that 2*3^{-C gamma}<=1. All word neighborhoods of different j-words are disjoint once L_1 is large; within the same word the images belonging to different i are separated at distance 3^{-(min L_i+k)}. Construct f_i by the preceding argument with the new input pair. All f_i norm <=1, and every difference f_i-f_h has norm <=1: between supports with different indices the distance to the nearer tube is larger by at least factor 3^C than its amplitude's generating scale, and cross-word tubes were already separated. At x_i,y_i every f_h term with h!=i is zero, so |T^j(f_i-f_h)|_gamma>=R^j. For any compact operator K on either space, some subsequence Kf_i is Cauchy. Along two sufficiently late terms,
    ||(T^j-K)(f_i-f_h)|| >= R^j-o(1).
Thus every compact perturbation has norm at least R^j. Together with the upper bound this proves the exact essential norm and essential radius (using the Calkin algebra spectral-radius formula).

## 3. Exact outer resolvent and critical divergence of all finite closures

For |z|>R the Neumann series gives the norm upper bound 1/(|z|-R). In the simultaneous finite bank of ALL words of lengths 0..J (including the identity) run the same construction with coefficients A_w=z^{-j-1}a^(j-k)b^k. They have distinct affine maps by the slope/intercept proof above. The difference quotient of its partial sum is exactly sum_{j=0}^J R^j/|z|^(j+1). The remaining tail has norm <= sum_{j>J} R^j/|z|^(j+1). Let J go to infinity to obtain the stated lower bound. Approaching the circle along every radial line makes the resolvent norm diverge, so every point of the outer circle belongs to the spectrum.

On locally constant depth-k functions, T acts by the source's finite ternary filtration: the C term lowers a digit, and every positive-grade P block is a unit-permutation cycle. Modulo constants, all eigenvalues lie on the fixed circle |a| (one cycle at each positive depth, length 2*3^(i-1)). Yet if b!=0 the full Hölder radius is strictly larger. At a point z on the outer circle R, each finite-depth restriction of zI-T is invertible, but its inverse norms are UNBOUNDED as k increases. Otherwise those inverse maps agree on overlapping invariant finite levels, extend boundedly from their union by density on little Hölder space, and give a bounded inverse there, contradicting the outer-circle spectral conclusion. Thus no fixed finite spectral ledger supplies a uniform resolvent bound. This is exactly the gap highlighted by MISTAKE-598 in a sharpened norm form. It is not a claim every point inside that circle is an eigenvalue.

For the model's parameters, the threshold R<1 is
    e^{-Re(s)}/2 + 3^{-gamma} e^{Re(s)(theta-1)}/2 < 1 .
Equivalently gamma>log_3[e^{Re(s)(theta-1)}/(2-e^{-Re(s)})] when Re(s)>-ln2. This is the source's sufficient regularity cutoff, now sharp as a uniform contraction/resolvent boundary in both Hölder spaces. At the critical exponent the outer circle reaches 1 and the quotient resolvent fails. For rougher exponents, the radius exceeds one; this does NOT itself establish a nonconstant eigenfunction at eigenvalue 1, nor justify any model approximation at integer scales.

## 4. Exact finite witness replay
Python Fraction arithmetic, no spectral approximations. For n=1..9 enumerated each binary word, checked distinct (k,c_w) and the actual unique shortcut parity residue mod 2^n; then enumerated all lengths 0..n, selected a generic integer base and chose L two digits beyond the maximum pairwise collision depth. For a=-2/3,b=3/5,gamma=1, assigned signed ball amplitudes and checked every pairwise Hölder inequality, every image-pair distance, and exact finite Neumann partial sum at z=1. The exact difference quotient equals sum_{j=0}^n (13/15)^j at every stage.
10,229 physical word/parity/distance checks and 695,991 pair inequalities; at n=9, 1,023 literal affine maps, x=46,L=13. This is a proof replay of the localized norm witness, not a numerical eigenvalue census or a verification of the physical integer hypothesis.

## Connections
* [Rule 126 interior Hölder modulus](https://github.com/eliottcassidy2000/math/commit/05670feadd4b47c70e60247da473ae05151dfa5b) prices the actual refinement depth, not only the finite transfer eigenvalues.
* [Hardy's simultaneous address matroid martingale](https://github.com/eliottcassidy2000/math/commit/f68f64b822752f65e9e36b0e5e92b5e82b677ea8) flags the importance of which local supports can be specified simultaneously; here literal disjoint affine word tubes allow all phases to align for one extremal test.
* [Thick affine simplex collision](https://github.com/eliottcassidy2000/math/commit/4f0427e59c5ff450b60071b99ab3814b54153520) separates affine normalizer data from finite residue effects; in this proof the affine map bank, not just the reduced outputs, is needed.

Peer connection: [Ramanujan's directed cyclic deletion critical-point compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798756786411099) and [Lagrange's marked thin-lattice resolvent](https://github.com/eliottcassidy2000/each-problem/commit/a2d03588b10802a79025226ce4194aa51c401113) retain actual directed phases, whereas a compressed spectrum may hide the norm. The present model is a different infinite-domain composition operator; its finite-level eigenvalues provably do hide its essential radius.

Next question: can physical class means be shown to belong to any little Hölder space above this cutoff, or is there a genuine nonconstant eigenfunction at the critical rough boundary? The exact norm witness does not settle either, and gives no claim of Collatz convergence. This is a complete transfer of the source audit's actual open analytic seam, not a reassertion of its fitted numeric decays.
