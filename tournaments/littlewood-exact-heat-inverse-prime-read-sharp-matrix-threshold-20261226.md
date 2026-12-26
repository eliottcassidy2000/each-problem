# Exact heat inverse: two prime reads, sharp one-prime threshold (archive pass 886)

Source [Opus March 17 S91ef](https://github.com/eliottcassidy2000/math/commit/fdc2c705751c687c33484c921400fd93783a95a1), both detector and ranker. The archive's greedy inverse actually failed its four-state demonstration; its two-prime uniqueness claim needs a rational-spectrum promise. The following gives an exact version and sharp counterexamples even for strictly positive symmetric stochastic matrices.

## The inverse theorem

Let the heat read of a finite multiset of rational exponents lambda in [-1,1] be K(q)=sum q^(-lambda), counting multiplicities. For known total size N, two distinct primes p,r determine the entire multiset, without an a priori bound on the common denominator. One prime p suffices uniformly if and only if N<=p.

For strictly positive symmetric stochastic matrices with rational spectrum, the one-prime condition improves to n<=p+1 and is sharp: at n=p+2 two different rational spectra of strictly positive symmetric stochastic matrices collide. Two primes recover the spectrum even without knowing n for this class (the simple eigenvalue 1 supplies the missing constraint).

### Proof

For two candidates take any common denominator D. Multiplying the heat difference by q gives F(q^(1/D)) where F in Z[X] has degree <=2D. For a prime q, x^D-q is Eisenstein; F(x)=0 at x=q^(1/D) iff each residue coefficient after reduction modulo x^D-q vanishes. For 1<=j<D these reads are f_j+q f_(j+D), and residue zero reads f_0+q f_D+q² f_(2D). Two distinct primes force each nonzero residue's two coefficients zero. If N is known, F(1)=0, so even the residue-zero quadratic vanishes at three distinct points 1,p,r. Thus F=0. If eigenvalue 1 has known multiplicity 1, f_0=0 and the quadratic vanishes at 0,p,r, with the same result. This argument needs no floating point and no uniqueness of a guessed field embedding.

For one prime, consider two size-N multisets and remove common entries. If a nonzero residue class differs, its two coefficient differences are proportional to (p,-1) or (-p,1). One remaining multiset must have at least p entries there; for N<=p this uses its entire budget, so positivity of every residue sum forces the other remaining multiset to have no entries outside this residue. Equality of total size is then impossible. If only residue zero differs, the two conditions F(1)=0 and F(p^(1/D))=0 force its coefficients to be an integer multiple of (p,-p-1,1). A nonzero difference therefore needs at least p+1 entries per multiset. This vector attains the bound: p copies of lambda=1 plus one of lambda=-1 have heat p+1, equal to p+1 copies of lambda=0. Add the same exponents to extend to any larger N.

Subtract the common eigenvalue 1 for a strictly positive stochastic matrix (Perron eigenvalue simple); apply the known-dimension theorem to N=n-1. To attain n=p+2 without using repeated eigenvalue 1 or a periodic chain, pick distinct rationals h_1,h_2 in (1/2,1), write l_i=h_i-1. Compare spectra A=(1,h_1 repeated p,l_2) and B=(1,h_2 repeated p,l_1). The identity p*p^(-h_i)=p^(-l_i) gives exact equality of the heat reads. Both are realized by actual positive symmetric matrices: with v=(e_1-e_2)/sqrt(2), J all-ones, use

T(h,l)=h I+(1-h)J/n+(l-h)vv^T.

The constant direction has eigenvalue 1, v has eigenvalue l, and the other n-2 directions have eigenvalue h. For l chosen from (-1/2,0), the two affected diagonal entries equal (h+l)/2+(1-h)/n>0; the affected off-diagonal pair increases, and every other off-diagonal entry is (1-h)/n>0. Row sums are exactly 1. Although v contains sqrt(2), vv^T has rational entries. E.g. h_1=2/3,h_2=3/4 works for every prime, with l_1=-1/3,l_2=-1/4. Thus the failure appears already at four states for p=2, five for p=3 and seven for p=5. This proves the sharp cutoff for genuine rational positive reversible Markov matrices, not just arbitrary bags of eigenvalues.

## Certified bounded recovery and numerical separation

If denominators of individual exponents are bounded by B, a finite enumeration of exponents in [-1,1] and multisets of size n recovers the candidate uniquely from two prime reads. For fixed common denominator D of each candidate spectrum, two candidates' combined denominator M divides lcm(D_1,D_2); more generally if each individual fraction denominator <=B, M divides lcm(1,...,B). If a prime p distinguishes the reads, p(K_A(p)-K_B(p)) is a nonzero algebraic integer in Q(p^(1/M)) of degree M, every conjugate bounded in modulus by 2n p². Its norm is a nonzero integer; hence

|K_A(p)-K_B(p)| >= 1/[p(2n p²)^(M-1)].

Use this with both p,r and the uniform maximum M to specify a sufficient approximation tolerance, rather than treating a numerical match as proof. It is a crude worst-case bound, not efficient reconstruction. With a known denominator, literal power-basis coefficient rows and two-by-two linear solves give the multiplicities; the degree-D minimal polynomial of the radical can also be used to carry the algebraic data rather than its decimal approximation.

## Detecting rationality is a different task

The claimed two-measurement detection is false for arbitrary real eigenvalues, even of positive symmetric 4x4 stochastic matrices. Take three distinct small rational eigenvalues in (-1/4,1/4), together with 1. In the open cube of the three small eigenvalues the map (sum 2^(-lambda_i),sum 3^(-lambda_i)) has Jacobian rank 2 at this point, since the ratios of the two derivatives are distinct. The implicit function theorem gives a nonconstant curve of spectra sharing the same two exactly algebraic reads. Only countably many triples are rational, so irrational spectra occur on that curve. Realize every sufficiently small triple with J/4+sum lambda_i v_i v_i^T for any orthonormal basis of 1-perp: the perturbation of each entry has magnitude <=max|lambda_i|<1/4. Thus positive symmetric stochasticity does not rescue the detection claim without an algebraic eigenvalue hypothesis. The constructed irrational spectra are not claimed to have rational matrix entries.

There is a clean finite algebraicity test for matrices with algebraic real eigenvalues (in particular rational matrices). At one prime p, read K(p^k) for k=1,...,n-1, subtracting p^(-k) for one known eigenvalue 1. These are the first n-1 power sums of p^(-lambda_i) for the remaining eigenvalues. Newton's identities yield the monic polynomial with those roots. If all reads are algebraic, all p^(-lambda_i) are algebraic, and Gelfond-Schneider forces each algebraic lambda_i rational. Converse trivial. Without a known eigenvalue, use n reads. Newton inversion also recovers arbitrary real exponents (take logarithms of its positive roots), but the roots need not be algebraic. In particular "finite detection" using exact algebraicity oracles is distinct from finite-precision heuristics and from proving commensurability given a rational input matrix, where exact characteristic polynomial rational factorization suffices.

## Exact replay

For D=1,...,6 and N=1,...,7 enumerate all weak compositions of N into 2D+1 parts. For p=2,3,5,7 hash the integer coefficient vector of F modulo X^D-p. Across 125,122 spectra and 168 (D,N,p) banks the first collisions occur exactly when N>p; the pair of residue vectors at primes 2 and 3 is injective throughout. Sample D=6 collision excess (number of catalog entries after the first in a given key):
- N=1, 13 entries; p=2,3,5,7: 0, 0, 0, 0
- N=2, 91 entries; p=2,3,5,7: 0, 0, 0, 0
- N=3, 455 entries; p=2,3,5,7: 21, 0, 0, 0
- N=4, 1820 entries; p=2,3,5,7: 238, 21, 0, 0
- N=5, 6188 entries; p=2,3,5,7: 1456, 238, 0, 0
- N=6, 18564 entries; p=2,3,5,7: 6384, 1491, 21, 0
- N=7, 50388 entries; p=2,3,5,7: 22498, 6769, 238, 0

Replay code logic:
```
for D in 1..6:
 for N in 1..7:
  for c in weak_compositions(N,2*D+1):
   key_p[j] = sum(c[k]*p**(k//D) for k% D==j)
   assert no duplicate (key_2,key_3)
   count duplicates per prime
  assert (duplicate_count[p]==0)==(N<=p)
```
The exact positive matrices above give the sharp stochastic examples for all primes independently of the finite bank.

## Source audit and archive connections

The archived perturbed three-state circulant has eigenvalues 1,-1/2 +/- i sqrt(3) epsilon; taking eigvals(T).real creates the demonstrated false positive. The denominator cutoff n(n-1) has no general validity for rational stochastic matrices (already two-state denominators are arbitrary). The algebraicity verifier's inner loop is literally pass; the greedy solver ignores q=5 and does not solve the inverse. The hidden orthogonal conjugation demo does not establish stochasticity. The ranker calls normalized Copeland scores eigenvalues, computes a float while calling it exact, and equates relaxation scale m/4 with mixing time. These are distinct objects. The confidence statistic counts Hamilton paths at an arbitrary tie-broken Copeland position, not a calibrated probability of true preference; Hamilton paths only constrain adjacent comparisons.

Three distinct earlier lenses:
- [THM-3365 factorial Vandermonde all-power detection](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-3365-factorial-vandermonde-all-power-detection-benchmark.md): the residue-bin interpolation is a tiny Vandermonde system, not a numerical greedy expansion.
- [Prouhet/three-seam/Vitali atom recovery](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/vitali_atom_recovery_20261011.md): matching truncated moments and genuine atom recovery must be distinguished; Newton needs enough power sums.
- [First-shell Lehmer inverse](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/heraclitus_tournament_heat_first_shell_lehmer_inverse_20261212.md): its algebraic norm separation is a useful contrast with the current physical spectral read, and does not automatically provide a well-conditioned decoder.

The [preceding integral-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/6692ceae596cd324b427325cd18aa29bff7c33f5) prices the integral lattice even when the field is known; the present theorem explains how distinct prime bases remove carries before determining multiplicities. Neither determines a tournament from its spectrum, as prior cospectral examples show. Next question: can one recover exact spectra from *rounded* heat measurements with polynomial, rather than exponential, bit precision for the restricted tournament quotient family? No Chan-Pak or universal mixing result.