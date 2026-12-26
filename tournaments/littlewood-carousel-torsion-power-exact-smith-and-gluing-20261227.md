# Carousel formal torsion: exact integral power charts and saturation (archive pass 887)

Source [Opus March 17 S91g](https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441). The archived binomial torsion polynomial does have a literal tournament carrier, but it does not prove forbidden Hamilton counts. The known [THM-2532 Cayley derivative](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md) identifies one carousel and its centred integral index. Here is the full power/decomposition law, including both numerator and denominator and the gluing of eigenspaces for composite clocks.

## Theorem

Let m>=3 be odd, P an m-cycle permutation matrix, S=(P-I)(P+I)^(-1), and Lambda={x in Z^m:sum x_i=0}. Write g=gcd(m,k), ell=m/g, r=m-g for any integer k>=1. Take the binomial polynomials

P_k(x)=((1+x)^k-(1-x)^k)/2,
Q_k(x)=((1+x)^k+(1-x)^k)/2.

On Lambda, normalized integral operators N=2^(1-k)P_k(S), B=2^(1-k)Q_k(S) have the following exact Smith forms:
- N: 1^(r-1),ell,0^(g-1) if r>0, otherwise all zero;
- B: 1^r,2^(g-1).

The actual formal group power N B^(-1) is integral on Z^m and equals the signed adjacency of g disjoint carousels of size ell (zero singletons when ell=1), with the named cycles of P^k retaining their orientation. On Lambda its cokernel is Z^(g-1) plus Z/ell (the latter interpreted as trivial for ell=1).

Let K=ker(N) and W=Lambda intersect im_Q(N). Then

Lambda/(K plus W) = (Z/ell)^(g-1).

Thus the two rational summands do not generally split integrally. This is a different saturation quotient from the cokernel of N. At m=21, the k=3 clock has gluing (Z/7)^2, and the k=7 clock has gluing (Z/3)^6. Both have the same ambient 20-dimensional Lambda, yet retain opposite prime data. No Hamilton-count assertion is involved.

## Algebra and named image proof

S is the alternating signed sum P-P²+...-P^(m-1), equivalently the odd-step cyclic tournament (multiplication by (m-1)/2 sends the odd step set to 1,...,(m-1)/2). The original degree-m torsion numerator is its characteristic polynomial. Because P+I has determinant 2 on Z^m and acts by 2 on the constant quotient, U=(P+I)|_Lambda is unimodular. On Lambda,

I+S=2P U^(-1), I-S=2U^(-1);
N=(P^k-I)U^(-k), B=(P^k+I)U^(-k).

This proves integrality and identifies the images without dividing a potentially singular polynomial. The same identities over Q give the actual power (P^k-I)(P^k+I)^(-1); every cycle has odd length ell, so its Cayley derivative is integral by the same alternating sum, block by block. This works for even k as well: only the original m has to be odd.

Label the g cycles C_c and choose coordinates j=0,...,ell-1 on each in the P^k direction. W is the lattice with zero sum on **each** cycle, rank r. The full ambient image of P^k-I is W (ordinary difference on a cycle), and its ambient kernel consists of constants on each orbit. To impose Lambda on a chosen preimage x, one may change its total sum by arbitrary multiples of ell and no other integers. Summing the cycle first moments of y=(P^k-I)x gives plus or minus sum x modulo ell (choice of shift convention only changes the sign). Therefore

N Lambda = {y in W: sum_c sum_j j*y_(c,j) = 0 mod ell}.

If ell>1 the moment is onto via one adjacent difference, proving W/N Lambda=Z/ell. Since W is primitive in Lambda (cycle sums map onto the rank g-1 zero-sum lattice of cycle labels), the free rank g-1 and this cyclic torsion give the asserted Smith form. The same calculation extends the old single-prime moment obstruction to every power and composite m.

Similarly P^k+I on each odd cycle has determinant 2, image exactly vectors with even cycle sum (the parity condition has index 2 and is necessary). Restricting to Lambda imposes no further condition: a preimage has half the total sum of its image. Thus

B Lambda = {y in Lambda: sum_{i in C_c} y_i even for every c}.

The sum of all cycle sums is zero, so the g parity checks have one dependence. Their quotient is (Z/2)^(g-1), giving the second Smith form. Notice N Lambda subset W subset B Lambda. Since the integral power commutes with B, B Lambda/N Lambda is naturally Lambda/(N B^(-1))Lambda, proving that the apparent binomial denominator does not create additional odd torsion in the actual operator.

There is also an exact *paired* register: the vertical stack (N;B) has nonzero Smith entries 1^r,2^(g-1). Cancel the common unimodular U^(-k); subtract the two blocks to obtain a 2I block. All elementary divisors are then 1 or 2, and reduction mod2 has rank r. Thus the two registers recover the rational input but remember a dyadic finite cokernel even when the actual formal group power is integral.

## Gluing proof and a graph/prime analogy

The kernel lattice K consists of cyclewise constants with sum of the g constants zero. The cycle-sum map Lambda -> A_(g-1) (integer g-vectors of sum zero) is onto, with kernel W, and carries K onto ell A_(g-1). Consequently the quotient by K+W is A_(g-1)/ell A_(g-1), with the claimed cyclic factors. Equivalently the average-on-cycle projection has threshold denominator ell; keeping all residues of cycle sums gives the exact obstruction, not just a global total. The decomposition is orthogonal for the ordinary dot product. In analogy with the prior Moore-57 eigenlattice saturation, even an explicitly orthogonal invariant decomposition can carry real integral gluing. Here all factors are realized by actual cycle sums, whereas the Moore case remains conditional on existence.

## Replay and a genuine H=35 separator

For odd m=3,...,23 and k=1,...,16 I built S and P literally on the m sites, restricted to the e_i-e_(m-1) basis, formed normalized binomial powers using exact BigInt matrix multiplication, and computed integer Smith forms by Euclidean row/column operations. All 176 numerator forms, 176 denominator forms and 176 rational-product identities N=S_(P^k) B checked. For the gluing, columns were differences of cycle indicators (K) and differences of vertices within each cycle (W); all 176 exact Smith checks agreed. Total 704 checks.

Examples (unit and zero factors omitted unless needed):
- (m,k)=(21,1): N sole nonunit21; B and gluing trivial.
- (21,3): N sole nonunit7 and two zeros; B has two 2s; gluing has two 7s.
- (21,7) and (21,14): N sole nonunit3 and six zeros; B has six 2s; gluing has six 3s.
- (7,7): N zero, B=2I on Lambda up to an integral unimodular factor, actual operator zero.

Replay recipe: A=(I+S)^k, C=(I-S)^k; N=(A-C)/2^k, B=(A+C)/2^k on Lambda. Apply integral row/column Euclidean pivots; verify N=S_(P^k)B. For the latter S use sum of (-1)^(j+1)(P^k)^j for 1<=j<ell. A basis of K is 1_(C_c)-1_(C_last), c<g; a basis of W is e_i-e_(last of its cycle). Their stack is square on Lambda and supplies the third Smith test. Here "stack" for K and W means concatenated columns, not the vertical N,B stack.

The carousel of order 7 has H=175, not 7 or 21; the exact counts for orders 3,5,7,9,11 are 3,15,175,3267,93027. Independently a strong **asymmetric** 7-tournament with H=35 has upper-edge mask 1779536 (bits in lexicographic i<j order, bit1 means i->j), outdegrees (1,5,2,5,4,2,2). Subset DP verifies H=35, reachability visits all seven vertices from each start, and exact automorphism enumeration gives only the identity. Hence factor 7 in a Hamilton count need not be a physical 7-clock or a 7-fold symmetry at all. More generally |Aut(T)| divides H(T) by its free action on complete ordered paths, but the converse fails in this explicit board.

## Source audit

The rational group law is Cayley-conjugate to multiplication of (1+x)/(1-x) where defined. Its real continuous homomorphisms are scalar multiples of arctanh; derivative normalization selects one. The archive reverses the coefficients of the tangent-7 equation: the numerator 7+35x²+21x⁴+x⁶ at x=it gives 7-35t²+21t⁴-t⁶=0, not 7t⁶-35t⁴+21t²-1=0 for tan itself (the latter applies to reciprocal tangent). The eigenvalues of the carousel skew board really do lie in the nontrivial torsion packet; those of the unlabeled flip transition are different real rationals. It is not valid to identify them. The two integers 7 and 21 appearing among coefficients do not establish Chan-Pak, and 35 is not explained by an "inert rescue" mechanism.

At p=2 the reduction of this chosen integral formal group law has [2]=0, but calling it an elliptic supersingular group is unjustified; on 2Z_2 the odd-denominator logarithm is a genuine isometry, and for odd units v_2([2](x))=0 rather than a strict increase. Rédei parity is a separate combinatorial theorem; transpose invariance alone cannot force oddness. Unique factorization of rational primes suffices for the rational log lattice; it does not require class-number-one fields or Baker, and Z[sqrt(-3)] is not the maximal Eisenstein order. Euler's dilogarithm equation is valid on 0<x<1 but the example 4/5 is absent from the archived n=5 flip spectrum. No algebraic K-theory or Schanuel assertion follows from pairing two numbers.

Three archive lenses:
- [THM-2532 oriented Radon Cayley derivative](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md) is the literal one-clock starting point.
- [Moore-57 marked eigenlattice discriminants](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/moore57_full_eigenlattice_projector_discriminants_20261210.md) separates rational eigenlattices from integral gluing.
- [Punctured projective direction parity saturation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-3088-punctured-projective-direction-algebra-and-exceptional-parity-saturation.md) distinguishes prime-specific internal fibres from a common group action.

Peer comparison: the [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) keeps a named pair across a lattice quotient; here the cycle sums are the named quotient. A further extension would classify the simultaneous gluing for **two** powers k,h on one clock, keeping both orbit markings rather than retaining only gcd(m,k) and gcd(m,h). No solution to Chan-Pak, Moore-57, Gilbreath or Collatz follows.