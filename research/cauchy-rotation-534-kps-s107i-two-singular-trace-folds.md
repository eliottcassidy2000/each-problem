# Rotation 534 — S107i: quadratic folds behind the 21 Newton echo

Historical [S107i](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb) interprets S_j=tr(A^j) as closed returns in the tribonacci companion graph. That graph does have a loop and is not a tournament; its trace is not a Hamilton path count. Following the [three dyadic sheets](https://github.com/eliottcassidy2000/each-problem/commit/b53f8293c81dff3c18d4e0849c9edc2499b8b2ce), we resolve both singular limbs of j=1 mod4 and the exact fiber above 21.

## Statement

Let S=(3,1,3,7,11,21,...) satisfy the tribonacci recurrence. For a=1,5 define g_a(t)=(S_(a+8t)-S_a)/16 by its unique analytic 2-adic extension. Each g_a has exactly one critical point alpha_a in Z_2, with alpha_1=2 mod4 and alpha_5=1 mod4. Write q_a=g_a(alpha_a), A_a=g_a''(alpha_a)/2. Both A_a are odd; their residues are

(q_1,A_1)=(4,7) mod8, (q_5,A_5)=(3,1) mod8.

On t-alpha_a even, there is an onto isometry of 2Z_2, u↦w(u), fixing zero, with g_a(alpha_a+u)=q_a+A_a w(u)^2. On each of the two odd u classes mod4, the map is onto a single target cylinder of modulus8, with v_2(g_a(alpha+u)-g_a(alpha+v))=1+v_2(u-v) if u,v are distinct within the same class. Both odd limbs have the same target: 7 mod8 for a=1, 0 mod8 for a=5. The even and odd outputs are disjoint already modulo4.

Consequently for every r>=7, every residue 21 mod128 and every residue 113 mod128 has **exactly eight** indices per full Newton-trace period 2^r. Each has two coherent 2-adic inverse branches; each inverse class modulo 2^(r-2) leaves four indistinguishable higher index bits in a scalar-period read (four possible residues, i.e. two bits). In particular 21 is locally plentiful in this trace, despite being a known forbidden H count. No new H impossibility follows.

## Proof

Use the companion matrix A of the preceding transfer, A^8=I+4C. For nonnegative t,
S_(a+8t)=sum_(d>=0) b_d binom(t,d), b_d=e_1^T(4C)^d V_a, V_a=(S_a,S_(a+1),S_(a+2))^T.
The sum terminates at ordinary integer t; for t in Z_2 use the convergent power-series expansion of these falling-factorial polynomials. Every power coefficient from the d-th summand has valuation >=2d-v_2(d!) >=d+1 when d>=1. Thus d>=5 contributes multiples of 128 (the actual bound at d=5 is 7, and the bound increases). Expanding just d<=4 with integer finite differences gives the following coefficients of S_(a+8t) modulo128:
a=1: 1+64t+112t²+64t³;
a=5: 21+32t+80t²+64t³.
This proves all nonconstant coefficients are divisible16, with g_1=4t+7t²+4t³ mod8 and g_5=2t+5t²+4t³ mod8, coefficientwise. In particular all higher coefficients (degree>=3) in g_a are divisible4, and its linear coefficient is even.

The derivative g_a'(t)/2 is the sum of a constant, an odd multiple of t, and a power series with coefficientwise even nonlinear terms. It is an onto isometry of Z_2: difference at distinct t,v is (t-v) times an odd unit, and finite injectivity on each residue ring gives surjectivity by compatible lifting. There is exactly one zero. Reducing derivative/2 modulo4 (including the cubic contribution) gives the asserted alpha residues, which substituted in g give q residues. On translating by alpha the coefficient of u² is A odd and all coefficients of u^j for j>=3 remain divisible4. Its residue modulo8 and cubic residue are A_1=7, A_5=1, c_3=4 in both cases.

Write g(alpha+u)=q+u² U(u), U(0)=A. For even u, U(u)/A≡1 mod8, so take its square root h(u) uniquely congruent1 mod4. Since the nonconstant coefficients of U are divisible4, v_2(U(u)-U(v))>=v_2(u-v)+2. The relation (h(u)-h(v))(h(u)+h(v))=U(u)/A-U(v)/A, with the second factor valuation1, gives v_2(h(u)-h(v))>=v_2(u-v)+1. Consequently w(u)=u h(u) is an onto isometry of 2Z_2, by the same finite lifting argument. This proves the even square chart exactly.

If u,v are odd and congruent mod4, the quadratic difference A(u-v)(u+v) has valuation 1+v_2(u-v); every higher term difference has valuation at least 2+v_2(u-v). Thus the valuation formula holds, including arbitrary depths, and normalized maps of the two odd cylinders onto one mod-eight cylinder are isometries. Their images coincide modulo8, because u²≡1 mod8 and the cubic coefficient is a multiple of4, and all terms of degree>=4 vanish modulo8 after translation. Substitution gives q+A+4, namely 7 or 0 as stated. Even u instead gives q modulo4.

The previous period theorem says that only j=1 mod4 can hit 1 mod4. The a=1,5 cylinders themselves lie in different residues 1 or5 mod16. A residue 113 mod128 is hit only by the a=1 odd limbs and a residue 21 mod128 only by the a=5 odd limbs. For r>=7, t ranges modulo 2^(r-3); on an odd limb t is fixed modulo4 and g is controlled modulo 2^(r-4) by one fewer bit than the t register (valuation shift +1). Equivalently each limb fixes t modulo 2^(r-5), leaving four choices modulo 2^(r-3). Two limbs give eight. The two solutions in Z_2 are not necessarily two ordinary nonnegative integers.

## Replay

For r=7..17 walk one full recurrence period, tally its values modulo 2^r, and check every residue 21 or113 mod128 has count8. All 262,016 index positions were enumerated, and every test passes. Finite-difference coefficient check uses exactly d=0,...,4.

## Archive links

* [Dyadic square-product unit gate](https://github.com/eliottcassidy2000/math/commit/d36947cbdbce67dba1615be917a7ab8712d3c0ef) requires two additional unit bits beyond valuation; the exact normalized square chart here imports precisely that obstruction.
* [Quadratic critical carry length](https://github.com/eliottcassidy2000/math/commit/1c7e952122eae831bd875f7ddb60ee0b8cb68436) keeps a named initial endpoint rather than a total; our critical value and quadratic factor have that role locally.
* [Quartic correction at the quadratic wall](https://github.com/eliottcassidy2000/math/commit/6425d635d1fcd33c36f607bfd8ebec2d010ef1a9) shows that a higher-order correction can matter at a special scale. Here the cubic term decides the common odd-limb residue, even though it cannot change the isometry slope.
* The [peer's re-rooted two-frequency cones](https://github.com/eliottcassidy2000/each-problem/commit/2cd38583ace3d62976a2e69f81cf85ba350325de) distinguish a local dyadic phase from a true integer re-landing; that distinction is essential for the two inverse branches here.

Remaining singular cylinder j=0 mod4: the j=0 mod8 chart has zero first derivative at 0 because tr log(A^8)=log det(A^8)=0, and its quadratic and cubic coefficients both have valuation6. Thus it cannot be treated by just the same quadratic-only leading reduction. Analyze that chart separately. No proof of any open conjecture is claimed.
