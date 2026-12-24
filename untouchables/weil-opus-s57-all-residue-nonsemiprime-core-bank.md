# Transfer 250/5415 — Oct26 Opus S57: all-residue four-prime touchable lower family

Historical [S57 untouchables/root27 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s57_untouchables_root27_20261026/README.md), especially §§2.4 and 3, gives the classical prime-extension kill/serve rule and finite Goldbach-dependent counts. We derive a distinct-target asymptotic for every fixed bank of prime-extension cores, then a divergent bank of non-Goldbach sources in every odd residue class. This uses the classical prime number theorem in arithmetic progressions (PNT-AP), not a simultaneous-primes conjecture or the unproved untouchable density model.

## Exact finite-bank asymptotic, including collisions
Write s(a)=sigma(a)-a. For a>1 and a prime P not dividing a,
s(aP)=s(a)P+sigma(a).
Fix any finite list of distinct cores a and an odd modulus M, target residue r. Put A=s(a)>0, B=sigma(a), g=gcd(A,M). If g does not divide r−B, the core cannot serve this target. Otherwise the prime P must lie in one residue class mod M/g; if that residue is not a unit, at most finitely many primes qualify. In the unit case PNT-AP gives
# {s(aP)<=X, s(aP)≡r mod M} ~ X/[A φ(M/g) log X].
Primes dividing the fixed core and the finite parity exception P=2 do not affect this. For all odd primes P coprime to a, the target has the parity of a: sigma(aP) is even, and aP has that parity.

The difference between counting named (a,P) pairs and distinct targets is lower order for any fixed bank. Consider two distinct cores a,b with coefficients (A,B),(C,D). If B=D, equality A P=C Q between two arbitrarily large primes forces A=C, contradicting a≠b (since a=B−A). Otherwise fix any finite auxiliary prime bank S disjoint from primes dividing AC(B−D). When A P+B=C Q+D, for each l∈S and Q>l, P must avoid the nonzero residue (D−B)/A modulo l, in addition to zero as P is prime. Drop the original congruence and the target condition; by PNT-AP mod the fixed squarefree product of primes S the upper asymptotic proportion of candidate P≤X/A is at most Π_(l∈S)(l−2)/(l−1). This tends to zero as S grows by divergence of the sum of reciprocals of primes. Thus each distinct-core overlap is o(X/log X), with no quantitative uniformity in the cores asserted. By finite inclusion-exclusion, for the selected parity (take cores of that parity),
# union of their target sets in class r = [Σ eligible cores 1/(s(a) φ(M/gcd(s(a),M))) + o(1)] X/log X.

This exact first-order finite-bank coefficient keeps literal target collisions rather than assuming independent cores. The finite-bank restriction is essential; no error uniform in growing bank size is used below.

## Every odd residue receives super-constant prime-extension mass without semiprime sources
Fix any positive odd modulus M and residue r.

Odd targets: choose two distinct fixed odd primes b,c≡1 mod M, guaranteed by Dirichlet (for M=1 any distinct odd primes suffice). A core a=b c p with variable prime p not dividing bc has
s(a)≡3p+4 mod M, sigma(a)≡4(p+1) mod M.
For each odd l|M we can choose p mod l nonzero so that both 3p+4 and r−4(p+1) are nonzero. If l=3 the first is always one, and of its two nonzero residues the second excludes at most one. If l>=5 there are at least four nonzero choices and the two equations exclude at most two. CRT produces a unit class p0 mod M satisfying all guards. For each such prime p, the core therefore serves r via one unit class of P mod M. Taking P odd and distinct from b,c,p gives an actual four-distinct-prime source b c p P. None of these sources is of Goldbach semiprime form.

Even targets: choose A0=2^j with j a positive multiple of φ(M), e.g. j=1 at M=1. Then A0≡sigma(A0)≡1 mod M; for a=A0 p with p odd prime, s(a)≡1 and sigma(a)≡p+1. For each l|M choose a nonzero p mod l with r−p−1 nonzero, possible even at l=3 since at most one of the two nonzero values is excluded. CRT again gives a unit p-class. All corresponding cores serve r via a unit P-class; the actual sources A0 p P are even and nonsemiprime, and their aliquot sums are even.

In both constructions, the eligible primes p in their fixed unit class have divergent reciprocal sum (by PNT-AP partial summation). Since for a0 fixed, s(a0 p)=s(a0)p+sigma(a0) grows linearly in p, the sum of 1/s(a0 p) also diverges. For any prescribed constant L choose a FINITE bank of these p with sum of coefficients above exceeding 2L. Let X→∞ first in the fixed-bank asymptotic; then its distinct target count exceeds L X/log X for all sufficiently large X. Therefore for every odd M and every residue r, each of the two target parities separately has
T_nonsemiprime(X;M,r,parity)/(X/log X) → +∞.
For odd targets this holds even with only four-distinct-prime sources. It is a genuine unbounded-in-constant lower bound, not a positive density or a rate uniform in M. In particular it cannot prove a second odd untouchable does not exist, nor even imply a limiting positive proportion of odd touchables have a nonsemiprime source. It shows that fixed finite core menus cannot account for all such touchables with a finite leading X/log X coefficient.

## Named multiplication-table / two-prime seam
For any fixed core a0>1 with p,P distinct primes coprime to a0, write A=s(a0),B=sigma(a0). Then
s(a0 p P)=A pP+B(p+P+1),
(Ap+B)(AP+B)= A s(a0 p P)+a0 B.
This exact product representation separates the four-prime family into two labeled prime columns of a multiplication table. It retains the core's affine shifts and the literal integer factorization, not merely the target residue, and may be useful for stronger growing-bank collision estimates. No claim that arbitrary factorizations are eligible primes is made.

## Finite controls
For moduli 3,5,7,9,11,15,21,25,27,35,45,77,105 choose the first two odd primes b,c≡1 mod M for odd targets, and A0=2^φ(M) for even targets. Find admissible CRT p classes and unit P classes, then choose actual distinct primes. Exact integer aliquot values computed by the multiplicative sigma identity match all 770 target-residue/parity tests:
```json
{
  "rows": [
    {
      "M": 3,
      "b": 7,
      "c": 13,
      "tests": 6
    },
    {
      "M": 5,
      "b": 11,
      "c": 31,
      "tests": 10
    },
    {
      "M": 7,
      "b": 29,
      "c": 43,
      "tests": 14
    },
    {
      "M": 9,
      "b": 19,
      "c": 37,
      "tests": 18
    },
    {
      "M": 11,
      "b": 23,
      "c": 67,
      "tests": 22
    },
    {
      "M": 15,
      "b": 31,
      "c": 61,
      "tests": 30
    },
    {
      "M": 21,
      "b": 43,
      "c": 127,
      "tests": 42
    },
    {
      "M": 25,
      "b": 101,
      "c": 151,
      "tests": 50
    },
    {
      "M": 27,
      "b": 109,
      "c": 163,
      "tests": 54
    },
    {
      "M": 35,
      "b": 71,
      "c": 211,
      "tests": 70
    },
    {
      "M": 45,
      "b": 181,
      "c": 271,
      "tests": 90
    },
    {
      "M": 77,
      "b": 463,
      "c": 617,
      "tests": 154
    },
    {
      "M": 105,
      "b": 211,
      "c": 421,
      "tests": 210
    }
  ],
  "tests": 770
}
```
The proof of the limit is analytical and independent of this finite census.

## Three historical lenses and peer
- [S57 prime-extension core and target residue data](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s57_untouchables_root27_20261026/README.md): the exact kill/serve rule is inherited; now fixed-bank overlaps are lower order and each residue receives divergent eligible core mass.
- [S66 divisor/F1 comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root/DIVISOR_F1_BRIDGE.md): s and tau−1 differ beyond the first fibers, so keeping the affine shifts is essential.
- [S57 two-prime common-neighbor factor bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/integer-bicliques/REPORT.md): exact multiplication-table factorization is a starting point, not the decorated eligibility itself.
- Peer [full mod42 Hamilton coverage](https://github.com/eliottcassidy2000/each-problem/commit/da808d9f10bccdacf9ba162bacdf3efa356309dc): every fixed residue is served in abundance here, yet neither result decides individual exceptional natural targets.

The limiting untouchable share, second odd exception, and growing-menu estimates remain open.
