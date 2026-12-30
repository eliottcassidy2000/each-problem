# Coprime norm descent and low-rank trace descent

30 December 2026. Two constructive base-change removals for the cubic algorithm. These do not supply a new global norm solver or solve the smooth case.

## 1. A norm witness needs no second geometric secant

Let E/K be a field extension of degree d, L/K a finite separable extension of degree q with gcd(d,q)=1, and M=EL (the tensor product is a field since the degrees are coprime). Suppose c in K* and z in M* satisfy N_{M/L}(z)=c. Define w=N_{M/E}(z). Transitivity of field norms gives

N_{E/K}(w)=N_{L/K}(c)=c^q.

Find integers a,b with ad+bq=1 by Euclid. Then x=c^a w^b belongs to E* and N_{E/K}(x)=c. Conversely any E-witness extends to M. This is an exact decoder, not just a restriction/corestriction statement about an obstruction. In the cubic quadratic case (d,q)=(3,2) take a=1,b=-1: x=c/(z sigma(z)), where sigma is the nontrivial E-automorphism of M.

In [Cauchy's three conjugate singular-line chart](https://github.com/eliottcassidy2000/each-problem/commit/d7f5a287d36f2e8280d4957b62142c18868cbf49), after ordering the two tensor summands the polynomial is a N_E(u)+b N_E(v) over K of degree at most 2 over Q. If E/K is noncyclic, take its quadratic discriminant field L, solve the cyclic norm equation over L, then use the formula above with c=-b/a. The witness (x,1) is already in the ordered chart over K; only the possible first, summand-ordering quadratic step needs a geometric secant. If that ordering was rational there is no secant at all. Negative answers remain equivalent. This separates the arithmetic field used for solving from the field containing the witness. All extra steps are fixed-degree determinant, multiplication, inversion, and Euclidean arithmetic, so preserve a PR norm-solver bound. No assumption on the sign of c.

## 2. A split degree-three algebra can be decoded over its original field

More generally let A be a central simple K-algebra of degree d, and L/K separable of degree q<d. Suppose a splitting isomorphism A_L ≅ Mat_d(L) is given. Take a rank-one element B in A_L (preimage of E_11). Let beta_i be any K-basis of L and beta_i^* its trace-dual basis. Put

B_i = Tr_{L/K}(beta_i^* B) in A.

Coefficientwise trace in a K-basis of A gives B=Σ beta_i B_i, so at least one B_i is nonzero. Over an algebraic closure the trace is the sum over the q embeddings of L. Each summand is a scalar times a rank-one element after identifying A with Mat_d over that closure. Thus reduced rank(B_i)≤q<d. The nonzero B_i is a zero divisor. In prime degree (in particular d=3), A must then be split. For d=3, its reduced rank is one or two; respectively the image or kernel of right multiplication by B_i is a left ideal of K-dimension 3. Left multiplication on that ideal gives an explicit K-algebra isomorphism A≅Mat_3(K). No search for a K-rational matrix unit and no geometric secant is needed. All computations are finite linear algebra over the named fields.

In quadratic coordinates L=K(δ), B=B_0+δ B_1, one can use B_0=(B+sigma B)/2 and B_1=(B-sigma B)/(2δ). Both have reduced rank≤2, and at least one is nonzero. This upgrades the [Erdős smooth elliptic-sextic determinant/CSA decoder](https://github.com/eliottcassidy2000/each-problem/commit/b56c467b1bef1db5a1e2e0eba1026a558657f30c): after its discriminant extension and cyclic norm-splitting step, recover the actual K-algebra and solve N(x)v=0 over K rather than taking a geometric secant from L. Its possible separate ruling-ordering extension still needs descent of the cubic point. The arithmetic premise and geometric classification are those of the cited decoder, not new claims here.

The q<d inequality is literal. For example at q=d=2 a division quaternion algebra can become split over a quadratic field, and the trace pieces of a rank-one element can have full rank. For composite d a zero divisor does not necessarily split A; the argument only gives a proper left ideal. This is distinct from the general coprime index criterion.

## Exact replay

The norm identity was checked on 15,376 nonzero pairs u,w with coefficient vectors in {-2,-1,0,1,2}^3 in E=Q(alpha), alpha^3=2, L=Q(zeta), zeta^2+zeta+1=0. Set z=u tau(w), tau(alpha)=zeta alpha, tau(zeta)=zeta, and compute c=z tau(z) tau²(z); check c lies in Q*, z sigma(z) lies in E, and its cubic norm equals c². 14,880 of the z have nonzero quadratic component. All operations use the six integral basis monomials alpha^i zeta^j.

For the split matrix illustration use all nonzero column and row vectors over Q(sqrt(2)) with six rational coefficients in {-1,0,1}; form their outer product B. Its two rational coefficient matrices both have determinant zero, not both zero: 529,984 exact pairs, 525,928 with both pieces nonzero and 4,056 with one zero. The argument above proves the arbitrary semilinear descent, whereas these finite checks use the split algebra.

Three archive bridges: [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) (preserve a named nonzero residual rather than its scalar trace alone), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) (trace-dual reads separate all coefficients), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) (a field chart is not arbitrary split coordinates). The first link specifically concerns moderate-band robustness, not a standalone coimage theorem; here the analogy is the separation of local reads from global claims.

Scope: exact witness transport and an explicit splitting decoder conditional on supplied finite number-field algebraic data / existing PR norm solver. No unconditional complete cubic decision, no IΣ1 formalization, no claim about global smooth seeds.
