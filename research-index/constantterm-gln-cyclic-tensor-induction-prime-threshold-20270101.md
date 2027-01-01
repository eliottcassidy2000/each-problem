# GLn source audit: prime-divisor threshold for cyclic tensor-induction inversion (2027-01-01)

Pinned source: [Challenge.lean L33751–34350](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33751-L34350). Read all 600 lines, following the [previous L33151–33750 ledger](https://github.com/eliottcassidy2000/each-problem/commit/d943a38b2eae8007f2307db416b8759d5973e93a). Cumulative sequential Challenge.lean cursor: L34350; next L34351. Source reading, not a kernel replay.

* L33751–33809: HasPieces, rational fixedness versus model, IsAutomorphic and IsRational; monodromy rank inequalities/equality, distinct local and global hypotheses. Trace field fixedness is not in general a rational descent model.
* L33816–33890: AbelGeometry: Tate/étale inverse-transpose comparison, potential good reduction, modularity, Fontaine–Mazur weight {0,1}, forms. These are propositions to be established, not consequences of their names.
* L33892–33979: LHomomorphismFunctoriality, reciprocity compatibility, Hodge–Tate character restriction, self-dual and Asai multipliers/signs and local factors.
* L33981–34053: explicit base change, induction, dual/twist, products, Levi transfer; coset representative cocycle.
* L34055–34126: TensorInduction₂, actual embedding orbits, tensor matrix coefficients, Character (L34099–34100), Lifts and Galois weight sums. This is the source of the local inversion problem below.
* L34127–34218: Hom criterion, local/global conjugacy, composition, graph lifts, entries, weights and Riemann assertions.
* L34220–34350: WeilDeligneOperations₂ semisimplification, direct sums, subquotient, tensor, twist/restriction/induction/composite and actual WD commutation. These statements include separate geometry, automorphic occurrence, purity and compatibility requirements.

## Single marked orbit: exact power ledger

Let m>=2 and H=A_(m-1)...A_0 be the ordered product of invertible complex n×n matrices around one permutation orbit of length m. On V^tensor m, let T be their weighted cyclic tensor permutation (A_i transports site i to i+1). A block-diagonal tensor change of frame makes all transports I except H. Thus T is similar to a cyclic shift with one holonomy H; even when H is not semisimple, traces of powers depend only on its eigenvalues with multiplicity. The source Character reads tr(H) for this orbit. Applying the same cycle decomposition to T^k gives the precise extension
    tr(T^k) = (tr(H^(k/d)))^d,  d=gcd(m,k).
Indeed a k-step rotation has d cycles of length m/d, and following one such cycle traverses the original orbit k/d times. Alternatively sum diagonal tensor entries over each rotation cycle; the contraction is the ordered product around that cycle.

Write s_r=tr(H^r), and define m_r=product of p^v_p(m) over primes p dividing both m and r (empty product 1). Two holonomies H,H' give identical induced characteristic polynomials iff
    s_r^m_r = (s'_r)^m_r  for every r>=1.
Proof: for k=dr with d|m, gcd(m,k)=d exactly when gcd(m/d,r)=1. The allowable d are precisely multiples of m_r among divisors of m; in particular d=m_r is allowable, and equality there implies equality for every allowable d. The converse follows from the same identity. Over C, equality of all power traces and dimension implies equality of characteristic polynomials by Newton. We are not asserting equality of full Jordan types for nonsemisimple H.

## Sharp rank threshold for ANY orbit length

Let p be the least prime divisor of m. For n<p the induced spectrum determines the entire holonomy spectrum: k=1,...,n are coprime to m, so each of the first n power sums is literally read from T and Newton recovers the n elementary symmetric functions. This requires no positivity, separation of eigenvalues, or arithmetic purity.

At n=p this fails for EVERY m with least prime p. Take zeta of order p², omega=zeta^p, and the two distinct spectra
    H = {1,omega,...,omega^(p-1)}, H' = zeta H.
When p does not divide r, s_r=s'_r=0. When p divides r, s_r=p and s'_r=p zeta^r; m_r is divisible by p, so (zeta^r)^m_r=1. The exact power ledger proves equality of the entire induced spectrum, not merely some low moments. Both H and H' can be diagonal and unitary. This witness uses only a single marked orbit of known length, so forgetting the other orbit marks is not the cause of the failure.

Consequently the first bad rank is p_min(m). In particular odd m has no ambiguity at rank 2, while even m already does, and the rank thresholds 2,3,5 occur at the corresponding least-prime orbit factors. These are exact algebraic transitions, not evidence that an arithmetic Galois image realizes the example. For arbitrary m, at this minimal rank p a separate holonomy determinant recovers the spectrum (first p−1 power sums plus the last elementary symmetric function).

## Complete first-collision classification for prime orbit length

Suppose m=p is prime and n=p. Let mu be the finite signed eigenvalue multiset difference H−H'. The equal induced traces force its r-th moment to vanish whenever p does not divide r. Let omega*mu be its rotation by omega. The r-th moment of mu−omega*mu is (1−omega^r) times the moment of mu, so is zero at every positive r, including multiples of p. All supporting eigenvalues are nonzero; the Vandermonde matrix for exponents 1,...,number of supporting points is invertible. Hence mu=omega*mu.

A nonzero invariant signed measure on C* must use complete p-point orbits with constant integer multiplicity. Its positive and negative mass are each at most n=p. Thus if H and H' differ, each is exactly one orbit with multiplicity one:
    spectrum H = alpha mu_p, spectrum H' = beta mu_p,
    beta/alpha lies in mu_(p²) but not mu_p.
Necessity of (beta/alpha)^(p²)=1 follows from r=p in the power ledger. Sufficiency follows by the same p-divisibility calculation above. No residual shared eigenvalues are possible at this first rank. So every nontrivial ambiguous spectrum at this first rank belongs to an exact fiber of p distinct spectra. The determinant distinguishes all of them. For arbitrary n and prime m a simple sufficient extra read is the named s_p,s_(2p),...,s_(floor(n/p)p), since all other first n moments already come from T.

## Exact replay

1. In F_1009, for each m=2..10 and n=2,3, enumerate every tensor basis word, perform the literal weighted shift with H entries (2,5,11) truncated to n, and sum fixed-word weights after k=1..4m shifts. 90,613 words across 18 banks; 432 exact trace comparisons passed. The source proof is characteristic zero; finite-field replay checks the combinatorial contraction, not Newton in all characteristics.
2. In Z[z]/Phi_(p²)(z) for p=2,3 enumerate every size n<=p multiset of powers of z of order p². Evaluate the induced power traces for k=1..p³ (the induced operator has period dividing p³ since T^p=H^tensor p). For the power trace calculation, use integer cyclic convolution mod z^(p²)−1; reduce each coefficient at exponent i<p²−p by subtracting the coefficient at p²−p+(i mod p). This implements Phi_(p²)=1+z^p+...+z^((p−1)p).
   * p=2: n=1, 4 multisets/4 spectra; n=2, 10/9, one collision pair.
   * p=3: n=1, 9/9; n=2, 45/45; n=3, 165/163, three collision pairs (one fiber of three).
   All 233 input multisets agree with the classification. This is a finite exact check, not a claim of a Lean build.

## Cross-repository connections and next step

* [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3): the archive studies tr(T^m) as a recurrence-register read; the present orbit ledger says exactly which roots of unity can be lost when the recurrence is read after tensor transport, not a Hamilton maximization statement.
* [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the finite reconstruction from elementary symmetric functions was restricted to a finite set of circulants. Here the first n power sums give a universal safe reconstruction condition and a full collision at its sharp first failure.
* [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the closing cycle changes the available read. This proof retains the closing orbit length, and prime divisibility sets the sharp loss.
* Heraclitus's recent literal Segre precision tariff identifies an extra power of p needed to reconstruct a factor in a finite ring. Here all coefficients are over C, yet the induced trace loses a finite cyclotomic phase at the orbit's prime threshold. These are distinct forms of loss; the algebraic obstruction is present without any rounding.

Next question: can a bank of overlapping marked orbits with distinct lengths restore every holonomy by jointly retaining their smallest-prime-divisor registers? For the SAME H, two coprime orbit lengths do recover it at any rank: the m_r and m'_r powers are coprime for each r; equality of the two powers forces equality of the original moment (including zero), then Newton. For unknown independently varying holonomies or a product of several unmarked orbit traces, this is not enough. No new automorphic occurrence, global L-function, Langlands, RH, abc, or Collatz conclusion follows.
