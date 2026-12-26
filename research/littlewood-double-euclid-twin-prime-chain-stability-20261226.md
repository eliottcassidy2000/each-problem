# The shifted squaring map has two Euclid chains and a stable twin-prime polynomial bank

Archive pass 813/index549, [Opus March 16 S90ca](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14). The archive's five selected chains do not exhaust natural polynomial prime chains (see [pass812](https://github.com/eliottcassidy2000/each-problem/commit/688c1a62dd42e314b7cfd0c5f38cb27cf0b62ca2)). Its saved run aborts from an undefined φ; correct L_32 factors are 1087·4481, and the longer shifted squaring orbit is a valid five-prime prefix. Here f(x)=x²+x−1 and f^5(3)=89398590973228811=8779·10079·1010341471 is composite. All first five values have been checked by trial division. Its centered coordinate u=x+1/2 satisfies u_next=u²−3/4, as the archive eventually computed. The amount subtracted is not a theory of prime-chain length. The new theorems are an exact two-sided multiplicative telescope, all-order irreducibility of both twin-prime target ladders, and unconditional local admissibility of every finite prefix.

## 1. Two simultaneous Euclid telescopes

Let x_i=f^i(x_0), where x_0 is an odd integer≥3. Both identities hold literally:
x_(i+1)+1=x_i(x_i+1),
x_(i+1)−1=(x_i−1)(x_i+2).
Thus
x_n+1=(x_0+1)∏_(i<n)x_i,
x_n−1=(x_0−1)∏_(i<n)(x_i+2).
The product between the two shelves is (x_n²−1)/(x_0²−1). This is a genuine paired Euclid chain. The usual Sylvester map g(x)=x²−x+1 has g(x+1)=f(x)+2, so the second output is also linked to the shifted Sylvester operation. It is not a conjugacy of f and g.

All the values x_i are pairwise coprime, every x_i is coprime to every x_j+2, and the x_i+2 values are pairwise coprime away from the possible repeated prime 3. Proof: if an odd prime divides x_i, all subsequent terms x_j are −1 modulo it (f(0)=−1, fixed). If it divides x_i+2, all subsequent terms x_j are 1 modulo it (f(−2)=1, fixed), so it can divide x_j+2 in the future only if it equals 3. The same-rung gcd of x_i and x_i+2 is 1 because they are odd. All cross claims follow.

The exception is exact: if x_0≡1 mod3, then for i≥1, x_i≡1 mod9, because x_1−1=(x_0−1)(x_0+2) is divisible by 9. Hence v₃(x_i+2)=1 for i≥1 and
v₃(x_n−1)=v₃(x_0−1)+v₃(x_0+2)+n−1 for n≥1.
If x_0≠1 mod3, none of the x_i+2 is divisible by 3. Also x_(i+1)+2=x_i²+x_i+1=Φ₃(x_i), so its prime factors other than 3 are all 1 mod3. For a prime-pair seed x_0≥5, x_i≡2 mod3 throughout, and both entire factor shelves are disjoint and pairwise coprime. This says nothing about the primality of each individual rung.

## 2. Every polynomial f^j(X) and f^j(X)+2 is irreducible over Q

Write F_j=f composed j times, F₀(X)=X. Both polynomial towers F_j and F_j+2 are irreducible for all j≥0. This uses the standard quadratic composition norm criterion (see [Rafe Jones, The density of prime divisors in the arithmetic dynamics of quadratic polynomials](https://people.carleton.edu/~rfjones/Preprints/Jonesqd2preprint.pdf)), but the concrete check here is elementary.

Let q_j=f^j(−1/2), the critical orbit. Then q_1=−5/4, and f maps [−5/4,−1/2] into [−5/4,−11/16], so every q_j (j≥1) is negative. Also q_j=A_j/B_j reduced with B_j=2^(2^j), A_j odd. This follows by squaring the denominator:
A_(j+1)=A_j²+A_j B_j−B_j², B_(j+1)=B_j².
Modulo 9 (denominators units), q_0≡4, q_1≡1, and 1 is fixed. Thus q_j+2 is exactly divisible by 3 in the rational 3-adic valuation for every j≥1.

Base j=1: f has discriminant 5, f+2 discriminant −3. Both nonsquares. For induction let g=F_(j−1) or F_(j−1)+2, monic irreducible of even degree d=2^(j−1). Choose a root α. If f(X)−α were reducible over Q(α), its discriminant 5+4α would be a square in Q(α), so its norm would be a rational square. But
Norm(5+4α)=4^d g(−5/4)=4^d q_j or 4^d(q_j+2)
respectively. In the first case it is negative; in the second its 3-adic valuation is exactly 1. Neither is a rational square. Therefore f(X)−α is irreducible. A root of f(X)−α has degree 2d over Q by the tower law (α=f(root)); its monic polynomial g(f(X)) has degree 2d and vanishes there, proving irreducibility. This completes both inductions. F₀ and F₀+2 are trivially linear. No need for prime experiments or an unproved stability conjecture.

## 3. No simultaneous local prime obstruction, at every finite depth

For every prime p the seed x=−1 makes f^i(x)=−1 and f^i(x)+2=1 for all i, so neither is divisible by p. Thus the 2k monic irreducible, distinct polynomials {F_i,F_i+2 : 0≤i<k} have no fixed prime divisor of their product. Distinctness follows by their degrees and that the same-degree pair differs by 2.

Consequently **conditional on Schinzel's Hypothesis H** (see its statement in [Ford, Annals of Mathematics 150](https://www.ford126.web.illinois.edu/wwwpapers/sierp.pdf)), for each finite k there are infinitely many integer seeds whose first k pairs (x_i,x_i+2) are all twin primes. This would also furnish arbitrarily long finite chains of semiprime curvature duals: apply [pass810's exact equivalence](https://github.com/eliottcassidy2000/each-problem/commit/2dfd8458dc09c657205280f1e6961741a297698d) rungwise, with pivots a_i=2x_i and endpoints 2(x_i+2),x_i(x_i+2). The pivots evolve by a_(i+1)=a_i²/2+a_i−2. This is conditional, and does not claim infinite twin primes unconditionally or a single seed with an infinite prime orbit. The local prime bank is admissible even though a finite numerical search may find no long prefix.

## 4. Exact finite checks and polynomial seam

Resultants clarify why treating all local hit equations independently would be wrong at 3. For i<j, put A_i=F_i, B_i=F_i+2. Mod A_i, A_j=−1 and B_j=1. Mod B_i, A_j=1 and B_j=3. Hence every cross-level resultant has absolute value 1 except |Res(B_i,B_j)|=3^(2^i). Same-level |Res(A_i,B_i)|=2^(2^i). Odd primes other than 3 can hit at most one polynomial target across both chains. This polynomial version of the coprimality law is exact before selecting any seed.

For actual twin-prime prefixes, checked every positive seed 2≤x≤65000. Trial division gives 854 seeds with the initial twin pair, 20 with the next twin pair, and zero with three successive twin pairs. For every seed surviving two rungs, the following raw third-rung value is composite with a base-2 strong Miller–Rabin witness (thus only the compositeness direction of the test is needed). Columns seed, offset (0 or 2), value, witness base:
3, 2, 133, 2;
5, 0, 869, 2;
41, 0, 2963561, 2;
59, 0, 12528059, 2;
101, 0, 106120901, 2;
2729, 2, 55505025578731, 2;
3251, 0, 111772501779251, 2;
9719, 0, 8924331406473719, 2;
11549, 0, 17793145408511549, 2;
12251, 0, 22529785300860251, 2;
19211, 0, 136221324527038091, 2;
28619, 0, 670885132563532619, 2;
41201, 0, 2881722181137650801, 2;
47711, 0, 5181938827736234591, 2;
49391, 0, 5951259155059433711, 2;
55439, 0, 9446636817902647439, 2;
58229, 0, 11496674714388934229, 2;
61979, 0, 14756802788747437979, 2;
63029, 2, 15782487270644619031, 2;
63311, 0, 16066837908241798991, 2.
A strong witness is checked by modular repeated squaring on the odd decomposition of N−1; every listed value fails before reaching a prime-admissible residue. This is a finite census, not evidence of a fixed prime obstruction; section 3 proves precisely the opposite local statement.

## Archive and peer connections

- [Sylvester–Mersenne lossless](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/sylvester-mersenne-lossless.md): the one-sided Euclid product is replaced here by two exact simultaneous products involving x−1 and x+1.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the subtract-two map had a norm-one Chebyshev cover; the shifted map instead gives the critical orbit norm certificates above. These are different routes to a prime-producing bank.
- [Forty-one/forty-two/forty-three atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md): exact neighboring product relations retain independent prime factors, not just an aggregate product.
- Peer [locally admissible reducible second-rung counterexamples](https://app.slack.com/archives/C0CR5PHT4LR/p1798302607405089) show why a complete local bank alone is not enough. This shifted map gives the complementary example where irreducibility survives every rung by two different norm certificates (negative sign and odd 3-adic valuation). The transition from these prerequisites to actual prime outputs is still Schinzel H.

Next test: estimate or explicitly compute the local Bateman–Horn constants as the finite prefix length increases, or find a genuinely new ordinary seed with three successive twin pairs. Neither would by itself prove infinitude.
