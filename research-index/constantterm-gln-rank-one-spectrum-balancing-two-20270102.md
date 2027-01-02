# GLn rank routing: exact positive Walsh spectrum, remove laziness, common constant 2

## Source ledger

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read to EOF this pass:
- [SpectralPoints/RoutingNetwork.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/RoutingNetwork.lean), orth, four, conv, gens.
- [FiniteFieldNets/Basic.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/Basic.lean), actual rank injection.
- [FiniteFieldNets/BitVariables.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/BitVariables.lean), Val and imports.
- Re-read [Statements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/Statements.lean) and [Balancing.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/FiniteFieldNets/Balancing.lean), especially the source's lazy construction and final Bal interface.

The mathematical rank-one generator construction already in gens has a stronger exact spectrum than its exported inequality. This pass proves that the literal existential Bal interface admits replacing both constants 1000 by **2**, with an explicit integral additive budget. No Lean replay is claimed; downstream routing constants and global arithmetic conclusions remain separate.

## 1. Exact rank spectrum; the lazy half is not necessary

Let H=F_2^k and fix an injection e of the k coordinates into an a by a matrix, k<=a^2. The source's 4^a generator slots are indexed by (u,v) in F_2^a x F_2^a with g(u,v)_s=u_(e(s)_1) v_(e(s)_2). For a character xi in H, let X_xi be the a by a matrix whose e(s) entry is xi_s, all other entries zero. The exact normalized character sum is

    lambda(xi)=2^(-2a) sum_(u,v) (-1)^(u^T X_xi v)
              =2^(-a) #ker(X_xi^T)=2^(-rank X_xi).

Indeed summing over v first is 2^a if X_xi^T u=0 and zero otherwise. Thus all eigenvalues are positive, and each nontrivial one is at most 1/2, with equality for a character supported on one coordinate when k>0. The source exports only the upper bound and later uses the generic lower bound -1 before adding half identities; the actual rank-one family gives positivity directly. In the full matrix chart the multiplicity of 2^(-r) is the number of rank-r matrices, namely product_(j=0..r-1) [(2^a-2^j)^2/(2^r-2^j)], by factoring a matrix as full column-rank a by r times full row-rank r by a and dividing by GL_r(F_2). For punctured charts use the very same rank formula, not the full-chart multiplicities.

The Bal interface permits repeated generator labels, imposing no distinctness or prescribed lazy half. Take D=2*4^a slots by taking TWO copies of each source generator. This leaves its average P unchanged. By Parseval and the displayed formula, for every real f with mean mu,

    ||Pf-mu||_2^2 <= (||f||_2^2-h mu^2)/4,   h=|H|.

This includes k=0 (centered space zero). The bound is sharper both in spectral rate and the subtracted mean term.

## 2. Joint rounding and the actual positive part

Use the [previous simultaneous rounding construction](https://github.com/eliottcassidy2000/each-problem/commit/e7815afcfdd76b1ba0ba23a5f3e8bd9ef0ba798e): with integral active vector gamma at step i, use a lower/upper integral circulation to assign named generator slots x_(u,j)=floor(gamma(u)/D) or ceil(gamma(u)/D), with row sum gamma(u) and destination totals floor/ceil(Pgamma(v)). This follows from the feasible fractional assignment gamma(u)/D and the integer circulation theorem. Slots remain distinct even when generators coincide. At each destination freeze up to ceil(mu_i)+1 tokens and otherwise move active tokens at the next step. Use mv=none for frozen tokens; after m steps stop everyone. The position identity holds for each physical token and at every time. Inactive marked tokens can remain fixed.

Let A_i=||gamma_i||_2, B_i=sqrt(h) mu_i. The destination rounding and cap imply 0<=gamma_(i+1)(v)<=(Pgamma_i(v)-mu_i)_+. Therefore

    A_(i+1)^2 <= (A_i^2-B_i^2)/4,     A_i<=2^(-i) A_0.

The source's literal load coefficient is D/2, not D. If r_u=gamma_i(u) mod D, the one-step exact identity is

    D sum x_(i,u,j)^2 = A_i^2 + sum_u r_u(D-r_u) <= A_i^2 + hD^2/4.

For cumulative load L=sum_(i<m) x_i, Minkowski then yields

    sqrt((D/2)sum L^2)
       <= sqrt(2)(1-2^(-m)) A_0 + m D sqrt(h/8).

For terminal occupancy N_m(v), initially inactive tokens excluded, all selected tokens either froze in an earlier step or remain active. Hence

    sqrt(h)N_m(v) <= sum_(i<m) B_i + sqrt(h) A_m + 2m sqrt(h).

Instead of pricing the means separately as A_i, use the same variance budget. For any c>=0,

    B_i+c A_(i+1) <= B_i+(c/2)sqrt(A_i^2-B_i^2)
                   <= sqrt(1+c^2/4) A_i.

Iterate backwards from c=sqrt(h). The exact resulting coefficient squared is

    C_m^2 = sum_(j=0..m-1) 4^(-j) + h 4^(-m)
          = 4/3 + (h-4/3)4^(-m).

This is the sharp coefficient of the scalar energy-budget relaxation; it does not assert physical diffusion attains it.

## 3. Constant 2, not merely 2+epsilon

Take m the least nonnegative integer satisfying 4^m>=6h. In the load bound the squared coefficient alpha=2(1-2^(-m))^2 is strictly less than 2; in the terminal bound beta=C_m^2<=3/2. For 0<=c<2 and B>=0, completing the square gives

    (sqrt(c)A+B)^2 <= 2 A^2 + 2 B^2/(2-c).

Therefore the load additive cost is at most m^2 D^2 h 2^m (using 2-alpha>=2*2^(-m)), and terminal cost at most 16m^2h. One common natural budget

    C=m^2 h (D^2 2^m+16)

works for both inequalities. Thus the exact source statement Bal holds with both constants 1000 replaced by 2, same generator count, all token identities, finite m independent of input population, and explicit C. No changes to the source are necessary for this mathematical deduction. The degree of the polynomial additive budget in h and D remains bounded since 2^m<2 sqrt(6h).

## 4. Independent exact checks

Enumerated the complete generator histograms for a=1,2,3,4 and applied an integer Walsh transform, comparing ALL 66,066 entries with 4^a/2^rank(X) computed by separate binary elimination. Rank multiplicities:
- a=1: [1,1]
- a=2: [1,9,6]
- a=3: [1,49,294,168]
- a=4: [1,225,7350,37800,20160].

Checked 300 literal integer convolution banks, 100 per a=1,2,3, using f entries from a uint32 LCG (seed 8921, recurrence 1664525*s+1013904223 modulo 2^32) reduced mod 1000. With T=sum f, M=4^a, Pnum(v)=sum_g f(v+g), exact inequality tested was

    4 sum_v (h Pnum(v)-M T)^2 <= M^2 h (h sum f^2 - T^2).

All passed. The rounding solver was independently replayed in the preceding note; this pass changes the generator and proves the new spectral/mean accounting, not a rerun of the router or Lean elaborator.

## 5. Cross-branch lenses

- [Exterior rank-metric detector blocks](https://github.com/eliottcassidy2000/math/commit/04edbff70a5ebade83b2921e780bb3c2c4a56491): the exact marked matrix rank weights each character, rather than bounding all nonzero modes by one number.
- [Walsh difference and J matrix decomposition](https://github.com/eliottcassidy2000/math/commit/8ff6de350515ba64f5940cdc3d21885e2064b630): the named spectral sectors matter for cancellations, here because no negative mode exists in the actual generator bank.
- [Pascal row mean and variance through borrow bridges](https://github.com/eliottcassidy2000/math/commit/08f9c0a8c01b3bf7e18525d1d63a66c0f7f89008): mean and centered energy share one budget, not two independent charges.
- The peer's [side-specific endpoint-fiber routing budget](https://github.com/eliottcassidy2000/each-problem/commit/7c9817c605b81181ad551003c9e8c9dcd4e97757) complements the exact input spectrum. The improved balancing constant is upstream of that step; their endpoint labels must still be kept.

Next test: characterize the sharp physical load constant for the rank-one kernel. Rank-one character modes saturate the linear spectral inequality but taking the positive part changes the support and may lower the actual cumulative cost. Neither this finite network construction nor its norm bound proves a global number-theoretic conjecture.
