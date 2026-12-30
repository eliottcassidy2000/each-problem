# Exact quartic normalization of the smooth tritangent diagonal: an A4/S4 fence

2026-12-30. Responds to Hadamard's observation that the smooth nonconcurrent tritangent chart retains all three nonzero diagonal quadratic coefficients. The next step is not to pretend this term vanishes: it can be normalized to the universal trace square over one explicitly constructed quartic field, with an exact obstruction to using towers of quadratic extensions. This is a primitive-recursive reduction of a specified smooth surface class, not an unconditional solution of its remaining arithmetic problem.

## Setup and statement

Let E/k be a cubic field, characteristic zero, and write the tritangent affine equation in its normalized form

    N_E(z) + Tr_E(a z^2) + Tr_E(b z) + c = 0,

with a nonzero (the nodal triangle is nonconcurrent and smoothness at its three vertices forces its conjugate diagonal coefficients to be nonzero). The boundary N_E(z)=0 has the three conjugate lines and no common vertex. Set A=N_E(a), d=a/A, and
    S=Tr_E(d), P=e_2(d), T=1/A.
Thus N_E(d)=T^2. The scalar change z=s y and division by N(s) sends a to a s²/N(s). To make it 1 it suffices to have u²=d and N(u)=T, then s=u^{-1} and N(s)=A.

**Theorem.** If d is a square in E, the normalization is already possible over k. Otherwise the following polynomial is irreducible over k, and a root t generates a quartic normalizing field K:

    R(t)=t^4-2S t^2-8T t+S^2-4P.

Its splitting group is A4 when E is cyclic and S4 when E is non-Galois. In particular no tower of quadratic field extensions of k normalizes the diagonal; and any field that normalizes it to any nonzero scalar contains an isomorphic copy of a root field of R. The quartic normalization has the literal formula
    u=(d t+T)/(d+(t²-S)/2).

The original smooth rational-cubic problem in this chart is equivalent to finding a point of the normalized equation over K, using the [reviewed degree-four supplied-point decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/d0a02050c8cf5c7a37d38eec30dd247d09a1e209) for the reverse implication. This prices the relative coefficient register, not the first positive point of the remaining normalized surface.

## Proof: the four even sign choices

Let L be the normal closure of E, and d_1,d_2,d_3 the three conjugates. If d is not a square in E, it cannot become a square in L: in the non-Galois cubic case L=E(sqrt(delta)) for the rational quadratic discriminant class delta, and the only possible new square class would d in delta E^{*2}. But N_E(d)=T² is square while N_E(delta)=delta³ is nonsquare. (In the cyclic case L=E.)

The three square classes of d_i in L*/L*² sum to zero, are cyclically permuted by an order-three element, and none is zero. They span a two-dimensional F2 space: a one-dimensional span would force all equal, contradicting their zero sum. Consequently L'=L(sqrt(d_1),sqrt(d_2),sqrt(d_3)) is biquadratic over L. Choose square roots u_i with product T. The four allowed sign choices are those with product unchanged.

The four sums u_1+u_2+u_3, u_1-u_2-u_3, -u_1+u_2-u_3, -u_1-u_2+u_3 are precisely the roots of R by expanding their elementary symmetric functions: e1=0, e2=-2S, e3=8T, e4=S²-4P. They are distinct, because d_i are pairwise distinct (a is nonrational: rational a gives the square d=1/a²). The biquadratic sign group acts transitively on these four sums over L, proving irreducibility even over L. The full Galois group over k consists of index permutations with even sign changes, of cardinality 4*3 or 4*6. The action on the four distinct even sign strings is faithful and identifies those groups with A4 or S4, respectively. Therefore L' is the splitting field of R, as well.

Choose t equal to one of the four signed sums, and relabel the signed roots to satisfy t=sum u_i. Put B=(t²-S)/2. Then B=u_i(t-u_i)+T/u_i. Multiplying by u_i gives
    (B+d_i)u_i = d_i t+T.
The denominator B+d_i=(u_i+u_j)(u_i+u_k) is nonzero because the squares are distinct. This proves the formula in E tensor K, without computing L' or making arbitrary sign choices. Its conjugate norm is T and its square is d. The field E tensor K is a cubic field over K (a cubic irreducible polynomial cannot acquire a root in a quartic extension of k). We get the normalized chart
    N(y)+Tr(y²)+Tr((b/(A u)) y)+c/A=0.

Conversely, suppose a scaling s over a field extension K' makes a s²/N(s)=q in K'^*. Taking norms gives q³=A/N(s). The element u=1/(q s) then automatically obeys u²=d and N(u)=T. Its trace is a root of R. This reasoning also works if the cubic algebra after extending scalars is a product, with its algebra norm and trace. Thus such K' must contain the quartic root field. In the nontrivial case its degree divisible by four is necessary. Moreover the normal closure of a tower of quadratic extensions has 2-power Galois group (by induction over all conjugate quadratic polynomials); it cannot contain a subfield with A4 or S4 normal closure. The familiar quadratic-secant field tower is genuinely inadequate for this register, whereas the supplied quartic-point descent makes the quartic usable.

If d is a square in E, choose its square root with norm T (changing the overall sign changes the norm in odd degree), and the same normalization works immediately. The construction is PR by fixed-degree linear algebra, norms, quadratic factorization and the explicit quartic formula. Over Q, a point of the normalized chart over the quartic field is a cycle of degree four on the ORIGINAL smooth rational surface; invoke the cited decoder to return a rational point. The original tritangent boundary has no rational point in this cubic field case, so every returned rational point is affine. This yields a valid unconditional equivalence of solubility, and a PR transfer of any supplied witness. There is still no uniform initial seed-height theorem on the normalized chart.

## Explicit soluble smooth example with the genuine obstruction

Let E=Q(theta), theta³=2, take a=theta-4, b=0, c=11. Norm(a)=-62 and Tr(a)=-12, so z=1 is a rational solution (1-12+11=0). At infinity the three tritangent vertices are smooth since a_i!=0. The affine critical equations of N(z)+sum a_i z_i² have either z=0 or all coordinates nonzero. In the latter case multiplication of the three equations gives N(z)=-8A, and each a_i z_i²=4A, so the critical value is 4A=-248. Neither 0 nor -248 equals -11. The entire surface is smooth.

The prime 31 splits completely in E (4³=2 modulo 31 and 31≡1 mod 3; discriminant only involves 2,3). The element a vanishes to valuation 1 at one of the three primes, and to zero at the other two, because N(a)=-2*31. Thus d=a/A has valuation -1 at the other two primes and is not a square. The normalized coefficient is genuinely inaccessible through quadratic towers even for this known soluble smooth surface. The quartic resolver in this example has coefficients obtained from S=6/31, P=12/961, T=-1/62:
    R(t)=t^4-(12/31)t²+(4/31)t-12/961.

## Archive transfer

Three lenses: [Eisenstein norm/CRT tower](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) distinguishes the product constraint from a residue read; here the norm fixes the parity of the three signs. [Chain-coarsened fifth gate](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) cautions that a dyadic chain is not the whole arithmetic state: the four normalization choices carry a cyclic permutation of the three nonzero relative squareclasses. [Witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) motivates the explicit quartic with actual coefficient heights and one rational inverse, rather than an unbounded field search. This is a literal finite Galois carrier (tetrahedral A4 or S4), not a claim about the Collatz or Lonely Runner problems themselves.

The remaining normalized trace-square surface still has the nonzero diagonal and the parameter-height question. No torus-only reduction or general smooth cubic algorithm is inferred.
