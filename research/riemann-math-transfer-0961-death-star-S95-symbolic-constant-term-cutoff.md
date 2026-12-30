# Transfer 961 (death-star S95): a finite exterior determinant cutoff for symbolic one-variable DvdK

Source: [death-star S95](https://github.com/eliottcassidy2000/math/commit/4e15d3c5d489c05b8f13eaf27b637d335b6c8056) and the actual [GMC2Reduction.lean lines 220–395](https://github.com/eliottcassidy2000/math/blob/4e15d3c5d489c05b8f13eaf27b637d335b6c8056/04-computation/lean/TournamentH7/GMC2Reduction.lean#L220-L395). S95 gives multinomial dilation/Frobenius and charge balance, and identifies the *symbolic* one-variable Duistermaat–van der Kallen constant-term theorem as the missing input; a concrete-coefficient computation cannot replace it. This note supplies a uniform finite theorem with an elementary algebraic proof, avoiding a general extension of valuations to an algebraic closure of Laurent series. This is a scoped mathematical proof, not a new Lean kernel replay or a claim of bibliographic priority.

## 1. A symbolic coefficient bound

**Theorem.** Let F(x)=Σ_(i=-a)^b c_i x^i over a characteristic-zero field, where a,b>=1 and c_-a c_b≠0. Put d=a+b and D=binom(d,a). There is an n with 1<=n<=D and CT(F^n)≠0, for **every** choice of the intermediate coefficients, including zero. The identical theorem holds in characteristic p>D. In particular the one-variable characteristic-zero constant-term criterion follows by a finite bank: all positive moments vanish iff the support is empty or strictly contained in one open half-line. If 0 is an endpoint and its coefficient is nonzero, the first moment already detects it.

The bound is sharp when min(a,b)=1: F=x^-1+x^b has its first nonzero moment at b+1=D, and the reversed case follows by x↦1/x. In positive characteristic the endpoint coefficient example remains valid for p>D.

## 2. Literal formal factorization and the constant-term log

Work in K[x][[t]] with degrees fixed. Set A(x)=x^a F(x) and P(t,x)=x^a−t A(x). There is a unique factorization
```
P(t,x)=S(t,x) T(t,x),
S monic in x of degree a, S(0,x)=x^a,
deg_x T<=b, T(0,x)=1.
```
No general Hensel theorem needs to be assumed. At each t-degree n>=1, take the known residual after subtracting products of coefficients at lower degrees. Every polynomial of degree <=a+b has a unique decomposition R_low(x)+x^a R_high(x) with deg R_low<a and deg R_high<=b. Use these two pieces for the new coefficients of S and T respectively. This inductively constructs the factors through any requested precision.

Write C=(-1)^(a+1)c_-a and U=(-1)^a S(t,0). The constant x-coefficient in P gives U=Ct/T(t,0). In the t-adically complete ring K[x,x^-1][[t]], take logarithms through order D of
```
1−t F(x) = (x^-a S(t,x)) T(t,x).
```
The nonconstant coefficients of x^-a S are supported in strictly negative x-degrees; their log has constant term zero. T uses only nonnegative x-degrees, so taking the constant term of its log gives exactly log(T(t,0)). Hence
```
log T(t,0) = −Σ_(n=1)^D CT(F^n) t^n/n mod t^(D+1).
```
In characteristic p>D these denominators exist; in characteristic zero this is an identity to every finite precision. If every moment through degree D vanishes, T(t,0)=1 mod t^(D+1), and therefore U=Ct mod t^(D+2). The log step does not evaluate F's coefficients or specialize them to a numerical point.

## 3. The exterior companion determinant is the finite obstruction

Over K((t)), divide P by its nonzero top coefficient −t c_b, obtaining a monic degree d polynomial. Its companion matrix M(t) has entries in K[t^-1] of degree at most one in t^-1 (indeed the only nonconstant entry is from the x^a coefficient). Let E(t)=∧^a M(t), dimension D. Its eigenvalues in a splitting field are the D products of a roots of P, indexed by named subsets of root slots. All entries are in K[t^-1]; the rank-one perturbation even implies each entry of E is affine in t^-1.

Consider the literal Laurent polynomial
```
R(t)=det(Ct I_D−E(t)).
```
Its highest t-exponent is D with coefficient C^D≠0: every term other than choosing Ct on all D diagonals replaces at least one positive power of t by a nonpositive power. Thus R is nonzero and its order at t=0 is at most D. We show that vanishing of the first D moments would force its order at least D+1.

This root-order step needs only **two explicit simple-root recursions**, not Puiseux or a valuation extension theorem. Extend K by the finitely many roots of c_-a and 1/c_b of the indicated degrees, and set t=s^(ab). The small roots have the form x=s^b u(s). Substitution and division by s^(ab) gives the leading equation u^a−c_-a=0, with a distinct nonzero simple roots. A power-series root at each is obtained recursively: at degree n the new coefficient has multiplier a u(0)^(a−1)≠0. The large roots have x=s^-a v(s); after multiplication by s^(a²) the leading equation is v^a−c_b v^(a+b)=v^a(1−c_b v^b)=0. Its b nonzero roots are simple, and the same coefficient recursion produces b distinct large roots. All a+b roots have been constructed, within ordinary Laurent series in s over a finite coefficient splitting field. The hypotheses characteristic zero or p>D guarantee a,b are units. With order of t normalized to 1, small roots have order 1/a and large roots order −1/b.

At a small root T(t,x)=1+positive-s-order terms, so it cannot vanish. Hence S has exactly the a small roots; their product is U from section 2. For any other a-subset J, say k>=1 of its roots are large, its product U_J has order
```
1−k(1/a+1/b) < 1.
```
Thus ord_t(Ct−U_J)=ord_t(U_J) exactly, regardless of phase or coefficient cancellation. Summing over all other subsets gives
```
Σ_(J≠small) ord_t(Ct−U_J)
 = (D−1)−(1/a+1/b) Σ_k k binom(a,k)binom(b,k)
 = (D−1)−(1/a+1/b)·Dab/(a+b) = −1.
```
The weighted binomial sum simply counts named large roots in a-subsets: each of b large roots occurs in binom(d−1,a−1) subsets. Thus
```
ord_t R = ord_t(Ct−U)−1.
```
The product formula follows either by diagonalizing the companion over the constructed splitting field (all roots are distinct by their leading terms) or triangularizing and taking the exterior basis. In particular Ct−U cannot be identically zero because R is nonzero. If the first D moments vanished, ord_t(Ct−U)>=D+2, hence ord_t R>=D+1, contradiction. More precisely in characteristic zero, if n is the first nonzero moment then ord_t R=n, because its leading coefficient divided by n is nonzero in section 2. The same precision statement holds through n<=D in characteristic p>D. The determinant's lowest nonzero degree is an exact first-hit certificate, not just an upper bound.

An optional simpler proof without the two root recursions gives D+binom(d−2,a−1)−1 as a cutoff: clear the negative powers of det(YI−E) by t^r, where r<=binom(d−2,a−1) is the rank of the single pole coefficient. The quotient module K((t))[x]/S has dimension a and determinant U, so t^r det(U I−E)=0. Evaluate Y=Ct; the nonzero polynomial has degree D+r and is divisible by t^(M+2) if the first M moments vanish. The sharper D test above additionally prices the other named products and is preferable. No completeness of a symbolic coefficient ideal or arbitrary radical algorithm is needed.

## 4. Exact replay and implications

Integer replay: all intermediate coefficients in {-1,0,1}, endpoint coefficients ±1, 1<=a,b<=4 (19,200 polynomials) have a nonzero moment within D. Finite-field replay: all intermediate coefficients in {-2,-1,0,1,2}, endpoints ±1, 1<=a,b<=3, first prime from {5,7,11,13,17,19,23,29} exceeding D (19,220 polynomials), identical success. Compute powers by coefficient convolution and inspect index na in degree-n(a+b) arrays. Eight independent exact sympy exterior-determinant replays (D up to 20) agreed with the first-hit orders 2,3,4,1,5,2,2,2 obtained by convolution. At a=b=2 the measured maximum first-hit 4 is smaller than D=6, so do not claim the cutoff sharp generally; finding the exact uniform width is a new question.

For S95, the actual symbolic face Laurent polynomial has finite support. After deleting its zero endpoints, the theorem supplies a support-only finite moment bank and proves that one of the moments is nonzero whenever zero lies in the interior of its support interval. This replaces the proposed analytic residues/Liouville proof and the general Laurent-valuation-extension prerequisite with a formal factor recurrence, two elementary simple-root recursions, the ordinary exterior matrix determinant and finite sum identities. The archived Frobenius gate can then use the first such moment at a good prime. One still needs the full actual number-field specialization, the no-carry isolation and the final GMC2 assembly; the source's sign and radial faces require their own hypotheses. Wilson's externally reported GMC(2) is separate from this proof. Nothing here establishes higher-dimensional Gaussian nullcones.

Three archive lenses: [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) preserves actual named subsets before projecting; the D-dimensional determinant does exactly this. [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivate the literal constant-term log, rather than a spectral proxy. [Bottom-jet/Wronskian gates](https://github.com/eliottcassidy2000/abstract-structures/commit/b77a5e8f6492bdc0ed2ec3f2c42cb2f631ee6c5b) suggest isolating the first surviving coefficient, here by two explicit Laurent expansions. Peer [higher-order interference in A000568](https://github.com/eliottcassidy2000/each-problem/commit/6ad6b8929a32c8e40fc9eebf01fb4a3547f84362) warns that individually exact strata can cancel; here every non-small subset has strictly lower order than Ct, making its contribution to the determinant order immutable. The formal logarithm retains the true balanced face rather than attempting to infer it from the number of support tuples.
