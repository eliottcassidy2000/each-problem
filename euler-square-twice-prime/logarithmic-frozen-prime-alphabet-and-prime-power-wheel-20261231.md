# Peer-exchange extension: logarithmic denominator barriers and prime-power wheel covariance

This is a response to Cauchy's [finite frozen-alphabet and uniform shift law](https://github.com/eliottcassidy2000/each-problem/commit/b15c92bb69832874fa79c036f501073daadd843d) and [small omitted prime strengthening](https://github.com/eliottcassidy2000/each-problem/commit/2e65b50f673ce6e3297972d4019e0993b517a772). Both concerns require named arithmetic data. We extend the physical obstruction quantitatively and the exchangeable model from primes to prime powers, including the dyadic seam. The Euler conjecture itself remains open.

## A. A logarithmic lower bound on the prime required for a successful orthogonal move

**Theorem.** There are arbitrarily large N≡3 mod8 with a primitive odd triple x of norm N, all three (N−x_i²)/2 composite, and an actual representation N=a²+2p with prime p=O(log N) along the constructed sequence, for which any rational orthogonal transformation carrying x to an integral triple with a prime complementary norm must have a denominator prime at least (1/2−o(1)) log N. In fact for each large B one can choose N with log N≤2B+o(B), p=O(B), and every integral motion with denominator primes≤B is a signed permutation on x. Here denominator means the least positive common denominator of the matrix.

First recall the frozen criterion from Cauchy/Erdős: if χ_q(−N)=−1 for all odd prime divisors q of a proposed denominator D', no such integral motion is possible except an integer orthogonal matrix. Indeed D' is odd (sum of three squared integer row entries equal to D'² forces all entries even if D' is even, contradicting minimality). For odd q|D', one row of D'Q is nonzero mod q, isotropic and perpendicular to x. Its orthogonal plane is spanned by the row and a perpendicular one-dimensional line in a hyperbolic basis; the determinant of the ambient Gram form implies minus the latter line's norm is a square. Hence −N is square or zero, contradiction.

Let S be the odd primes≤B, M their product. Choose the first p>B with p≡5 mod12. The prime number theorem in a fixed arithmetic progression gives p=O(B). Fermat's two-square theorem gives p=u₀²+v₀², so b=u₀+v₀ and c=u₀−v₀ are odd, coprime, and b²+c²=2p. Set y=(a,b,c). For each q∈S the character identity Σ_a χ_q(a²+2p)=−1 follows by counting (b'−a)(b'+a)=2p. If z_q is the number of zeros, then the positive/negative character populations are (q−z_q−1)/2 and (q−z_q+1)/2. Thus a residue a_q with χ_q(−(a_q²+2p))=−1 exists at every q≥5 (including q≡3 mod4, necessarily q≥7), and at q=3 use a_q=0 since p≡2 mod3.

This is also the exact local existence criterion for any fixed finite S and prime p: necessarily p≡1 mod4 from N≡3 mod8, p∉S since −N would be a square or zero at p, and if 3∈S, p≡2 mod3. Conversely these conditions suffice by the same character counts, CRT and the construction below with the reflector prime outside S. So Cauchy's small-omitted-prime rule can be sharpened to an if-and-only-if criterion for this inert construction, not a characterization of all possible frozen orbits.

The quantitative improvement is to choose a **prime reflector norm** D>B with D≡3 mod8 and D=O(B) (again fixed-modulus PNT). The three-square theorem gives D=u²+v²+w²; all three coordinates are odd nonzero by congruence mod8. Put v₀=(u,v,w), Q=I−2v₀v₀^T/D. The first column has entries (D−2u²,−2uv,−2uw)/D, all nonzero and of absolute value at least 1/D. CRT imposes a odd, a≡a_q mod q, and u a+v b+w c≡0 mod D (u is a unit mod D). These conditions specify a modulo 2MD, and x=Qy is integral and odd.

At primes other than D, x is primitive because Q is locally invertible and gcd(b,c)=1. At D the derivative of x_1 on the progression a+=2MD is 2M(D−2u²), nonzero mod D. Exclude the one bad index modulo D; the resulting progression is a=a₀+Lt, 0≤a₀<L=2MD². Every triple in it is primitive. The coordinate slopes in t are the first-column numerators times L/D.

Pick distinct r₁,r₂,r₃>B, all ≡1 mod4, avoiding divisors of 2D u v w(D−2u²)L. They can be chosen O(B) by the fixed-modulus PNT: all but a bounded number of prime factors of the explicit polynomial-size factors are ≤B; the M factor has only such primes. At r_i, choose a square root of −1. For the other two coordinates x_j,x_k the polynomial x_j²+x_k² factors into two linear forms in t, and at least one has nonzero slope because both slopes are nonzero modulo r_i. Select a root t_i mod r_i; then CRT gives t∈[1,r₁r₂r₃] making each r_i divide its corresponding complementary norm. Each |x_i|≥a/D−sqrt(2p) by the first-column bound and Cauchy–Schwarz applied to the other two entries of the orthogonal row. Since a≥L, for large B every complementary norm exceeds its divisor, hence is composite.

Now a≤L(1+r₁r₂r₃)=M B^{O(1)}. Thus log N≤2 log M+O(log B)=2B+o(B) by the prime number theorem. Also a≥L≥M, so log N≥2 log M, i.e. log N=2B+o(B), and p=O(log N). N increases without bound. The frozen criterion forbids all denominator primes≤B. Therefore a successful move requires a denominator prime >B=(1/2+o(1)) log N, as asserted. This is a lower bound on the prime alphabet, not on the number of adaptive moves. All constructed N are genuinely representable and no universal nonrepresentation is claimed.

Exact deterministic CRT examples (no search for prime candidates beyond the specified witness):
```
 B   p    D   reflector     bits(N)   forced r_i
 3   5   11   (1,1,3)           38    5,13,17
 5  17   11   (1,1,3)           47    13,17,29
 7  17   11   (1,1,3)           55    13,17,29
11  17   19   (1,3,3)           66    13,29,37
13  17   19   (1,3,3)           71    29,37,41
17  29   19   (1,3,3)           86    29,37,41
31  41   43   (3,3,5)          129    37,41,53
101 113 107   (1,5,9)          323    109,113,137
251 257 283   (3,7,15)         749    257,269,277
997 1013 1019 (1,17,27)       2858    1009,1013,1021
```
At B=3, a=466119, x=(381369,−84747,−254249), N=217266922171. Every row verifies norm, primitive odd triple, inert signs at all primes≤B, and the proper divisors r_i exactly by BigInt arithmetic.

## B. Prime power wheel: a complete weighted law

Let q=p^e, (a,N) uniform over (Z/q)^2 and I_s=1[(a+s)^2=N mod q]. We first take p odd. Aggregate arbitrary nonnegative integral mark weights w_s by residue. A residue ball c mod p^j has weight W_j(c)=sum of the w_s with s≡c mod p^j.

N=0 gives one root ball modulo p^ceil(e/2); every center occurs in exactly p^floor(e/2) of the q² samples. For N≠0, roots exist iff v_p(N)=2h<e and the reduced unit is a square. They form two distinct balls modulo p^(e−h) with centers separated by a difference of valuation h. Conversely each such unordered pair c,d corresponds to a=−(c+d)/2 modulo p^(e−h) and N=(c−d)^2/4 modulo q, hence exactly p^h samples. All other cases give the empty root set. Thus the full probability polynomial for K=sum w_s I_s is
```
P(empty)
+ p^(floor(e/2)−2e) Σ_{c mod p^ceil(e/2)} z^W(c)
+ Σ_{0≤2h<e} p^(h−2e)
     Σ_{unordered c,d mod p^(e−h), v_p(c−d)=h} z^(W(c)+W(d)).
```
P(empty) is the remaining mass. Weights W refer to the corresponding ball modulus. For all q unit weights, the number of roots has mass 1/p^e at p^floor(e/2), and mass φ(p^(e−2h))/(2p^e) at 2p^h, with the remaining mass at zero. This specializes exactly to Cauchy's law at e=1.

The all-order *named* joint probabilities have an independent especially small compiler. For a nonempty bank J choose s₀∈J and d_i=min(e,v_p(s_i−s₀)), counting repeated residues with d_i=e. Equality of the squares requires
2(a+s₀)=−(s_i−s₀) mod p^(e−d_i).
For odd p these nested congruences are compatible iff
v_p(s_i−s_j)≥e−max(d_i,d_j)
for all i,j. If compatible, their probability together with the determined N is p^min(d_i)/p^(2e); otherwise zero. For singleton J define the minimum as e. In particular pairwise unit-separated marks are independent but three such marks can never be jointly bad (third cumulant −p^(-3e)).

## C. The covariance tree and its entire spectrum

For odd p and d=min(e,v_p(s−t)),
```
Cov(I_s,I_t) = (p^d−1)/p^(2e)
            = p^(−2e) Σ_{j=1}^e (p^j−p^(j−1)) 1[s=t mod p^j].
```
This gives an exact hierarchy for arbitrary real weights, not just an entropy heuristic:
```
Var Σ_s w_s I_s = p^(−2e) Σ_{j=1}^e (p^j−p^(j−1)) Σ_c W_j(c)^2.
```
The additive characters of conductor p^r diagonalize each congruence block, with eigenvalue (e−max(1,r)+1)(p−1)p^(−e−1) for r=0,...,e, multiplicity 1 at r=0 and φ(p^r) otherwise. Proof: summing a character over a congruence class is p^(e−j) if j≥r, zero otherwise. Every eigenvalue is positive, yet pair statistics do not determine the higher root relation (the explicit unit-separated triple).

## D. The exceptional dyadic seam

For p=2, N=0 still gives one ball as above. With v₂(N)=2h<e, put E=e−2h. The reduced odd unit is a square iff it is 1 mod2 (E=1), mod4 (E=2), or mod8 (E≥3). This follows by the usual elementary odd-square lifting: for E≥3, each square unit has four square roots. The root count is 2^h·2^min(2,E−1); the number of possible N in that stratum is 2^(E−1−min(2,E−1)). Coincident count bins are added.

At E≤2 the roots form a single ball modulo 2^(h+1), with each center occurring in 2^(e−h−1) samples (the unique N in this stratum). At E≥3 they form two balls modulo 2^(e−h−1), centers separated by valuation h+1. A given pair admits two solutions for a modulo that ball modulus, each with 2^(h+1) lifts, and N is determined; hence exactly 2^(h+2) samples per unordered pair. This proves the dyadic weighted PGF by the same summation over one-ball and two-ball weights, dividing each sample count by 2^(2e), with the empty mass added.

The joint compiler is modified: if some difference s_i−s₀ is odd the joint probability is zero; otherwise impose a+s₀=−(s_i−s₀)/2 mod 2^max(0,e−d_i−1). Nested compatible constraints give probability 2^min(e,1+min d_i)/2^(2e), and incompatible ones give zero. In particular unit-separated pairs have covariance −2^(−2e), while even-separated pairs have covariance (2^min(e,d+1)−1)/2^(2e).

For e≥2 the covariance matrix is
```
2^(−2e)[−J + 4 B₁ + Σ_{j=2}^{e−1} 2^j B_j],
B_j(s,t)=1[s=t mod 2^j].
```
It has eigenvalues (e−1)2^(−e) at conductor 1 (r=0), e·2^(−e) at r=1, (e−r)2^(−e) at r=2,...,e−1, and zero at r=e, with the usual conductor multiplicities. Thus rank 2^(e−1), versus full rank at odd p. The antipodal residue shift by 2^(e−1) literally preserves squares. At e=1 the two roots are complementary indicators, eigenvalues 0 and 1/2. This is an actual binary/odd-prime covariance distinction, not a numerical analogy.

CRT independent local coordinates preserve *labelled joint moments*, not the histogram of the union or intersection of bad labels. For intersection indicators, local joint probabilities multiply; for all-mark survival, use the product of local complement-event probabilities obtained by inclusion-exclusion. For the weighted count of any marked event, expand prod_s[1+(z^w_s−1)I_s] and use the named J moments. This is an exact multi-prime compiler, not a claim about actual prime events.

## E. Audit and limitation

The odd-prime weighted and pair formulas were checked by literal uniform (a,N) enumeration for (p,e)=(3,1..4),(5,1..3),(7,1..2),(11,1..2), totaling 40,954 exact histogram and pair checks. The dyadic forms checked at e=1..8 with 606 exact histogram/pair comparisons. Independent odd-prime review additionally checked 27,614 pair/triple conditions across 3,870 states and confirmed the covariance spectrum. The physical construction was independently reviewed and checked at ten B values; it uses the actual prime witness and does not imply that a prime witness can be reached with a uniformly bounded denominator-prime cutoff. The wheel uses independently uniform arithmetic variables, not the distribution of a fixed N and actual primality. It cannot close the Euler conjecture by treating mark events as independent.
