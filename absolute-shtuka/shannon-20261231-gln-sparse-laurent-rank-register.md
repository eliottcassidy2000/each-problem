# Sparse total-degree residue compression for the GLn diagonal rank bound

Pinned actual source modules fully read, 9924a353b78b2920c20fdf585ae0e302d6206451:
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/ExpansionStep/RankBounds.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Indicators.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Main.lean

RankBounds.lean uses red i (2d+1) coordinatewise on the L1 ball box i d of integer exponent vectors. Its red_injOn and exists_functional map the coefficient functional to the finite group algebra of (Z/(2d+1))^i, then rank_keptValueOn_le gives rank bound (2d+1)^i card M. Indicators.lean formalizes indicator sum/product identities and the uniquely named placement; Main.lean assembles a contradiction conditional on RatedCrossingExpansion and RatedCayleyRouting. We independently improve the exponent-register size in the finite algebraic rank lemma, not its global theorem.

Let i,d be positive integers, choose a prime p>=i and p>d, and distinct scalars a_1,...,a_i in F_p (zero allowed). Define an additive map on Z^i into the finite abelian group G=Z/(2d+1) x F_p^d:
```
e |-> (sum_j e_j mod (2d+1), sum_j e_j a_j^k in F_p for k=1,...,d).
```
This is injective on the ENTIRE L1 ball of radius d, not just nonnegative exponents. If two such inputs collide, the difference h has sum of absolute values <=2d. Its ordinary integer sum is congruent to zero mod2d+1 and therefore zero. The positive and negative parts of h have equal total multiplicity m<=d. Regard them as multisets of field labels (repetitions allowed). Their first d power sums agree. Since p>d, the first m power sums recover the elementary symmetric polynomials by Newton's identities (all divisors 1,...,m are units), hence the monic root polynomial and every literal label multiplicity. Distinct a_j imply h=0.

Now take any rational Laurent polynomial matrix T(x,y)=sum_(m in M) A_m(x) B_m(y) whose *final entries* have exponent support in the above ball. Individual factors need not be supported in the ball. The group homomorphism induces a ring map pi to Q[G]; the injectivity on the final support permits defining an arbitrary desired additive coefficient functional phi on those group basis labels, extended by zero elsewhere. Thus on every T entry it agrees with the original kept functional. Expand pi(A_m) in the group basis:
```
phi(pi(T(x,y))) = sum_(m,g) coeff_g(pi(A_m(x))) · phi([g] pi(B_m(y))).
```
This is a rational matrix factorization of width |M| |G|. Consequently the exact source-style rank upper bound can be replaced by
```
rank <= |M| min((2d+1)^i, (2d+1)p^d).
```
This generalizes the finite-group algebra proof, including arbitrary signed coefficients and cancellation in final entries; no termwise support restriction was added. For d fixed and i increasing it changes exponential dependence in i to polynomial degree d. Choose a prime between max(i,d+1) and twice that bound, e.g. Bertrand, if an explicit existence bound is wanted.

**Asymptotic optimality in i.** Every injective finite group register on the L1 ball must have size >=sum_(k=0)^min(i,d) 2^k binom(i,k)binom(d,k): choose the k nonzero coordinates, their signs, and k positive magnitudes with sum<=d. The leading term for fixed d is 2^d i^d/d!, so our construction has the optimal exponent of i. It is not necessarily the minimal group at each finite pair i,d. The total-sum mod(2d+1) is a separate mark: without it, signed differences need not become two equal-size multisets, and d moment reads alone are not justified.

Three pinned archive lenses: https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 (Vandermonde extraction), https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (rank versus gluing), https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 (literal boundary). This sharpens a separate exact additive-group compression lemma in the actual source; it is not a Lean replay, nor a proof of the assumptions in the diagonal assembly or a global theorem.