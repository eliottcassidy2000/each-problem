# S235 continuation: entire complement forest involution and exact factorial read lattice

Source [S235 PB4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md) proves the spanning directed linear-forest expression for H(complement A) and the Berge parity congruence. The following retains every forest degree rather than only the Hamilton coefficient.

For a loopless digraph A of order n≥1, write f_c(A) for the number of unordered spanning directed linear forests of c nonempty path components (isolates count). Define
P_A(x)=sum_(c=1)^n c! f_c(A) x^(c-1).

Then for the complement-reverse involution tau(A)=J-I-A^T,
P_tau(A)(x)=(-1)^(n-1) P_A(-1-x).
In particular H(tau A)=(-1)^(n-1)P_A(-1), the inherited scalar identity.

Proof. A spanning c-component forest in the complete digraph has n-c arcs. Inclusion-exclusion for avoiding A-arcs gives contributions from every selected forest of j≥c components in A. Contract its j directed paths; to extend it to c paths, choose an unordered collection of c sequences of these j blocks. There are j!/c! * C(j-1,c-1) choices (permutation, cuts, divide by c!). Therefore
c! f_c(complement A)=sum_(j=c)^n (-1)^(n-j) C(j-1,c-1) j! f_j(A).
The polynomial identity follows by binomial expansion. Reversing every directed path shows reversal alone preserves each f_c. Equivalently, if r(pi) is the number of A-arcs among consecutive pairs of permutation pi, P_A(x)=sum_pi x^(n-1-r(pi)) (x+1)^r(pi); this makes the complement involution transparent. Neither identity needs a tournament.

## Invariant integral observer space
Since tau fixes every tournament T, its profile is an invariant of the signed reflection x→-1-x. Put q=x(x+1), N=ceil(n/2). For arbitrary integral polynomials of degree≤n-1 satisfying the same identity, the complete integral basis is
- odd n: q^j, j=0,...,N-1;
- even n: (2x+1) q^j, j=0,...,N-1.

For invariant polynomials, leading degree must be even; subtract its leading coefficient times the matching power of q and induct. For anti-invariant polynomials, evaluation at x=-1/2 gives zero; division by the primitive linear polynomial 2x+1 preserves integrality by Gauss's lemma, and the quotient is invariant. These give the full abstract lattice (actual weighted forest profiles satisfy additional factorial, leading-coefficient, positivity and realizability constraints).

Read these polynomials at x=0,1,...,N-1. The exact Smith factors of the square integral evaluation bank are
(2j)! at odd n, (2j+1)! at even n, j=0,...,N-1.

Proof: replace monomial powers of q by integral Newton factors prod_(r<j)(q-r(r+1)), a unimodular triangular basis change. Evaluating at integer i gives zero if i<j and (i+j)!/(i-j)! otherwise, times 2i+1 when n even. Diagonal entries are the stated factorials. In the invariant case column entries are divisible by (2j)! since their quotient is C(i+j,2j). In the anti-invariant case their quotient is
C(i+j+1,2j+1)+C(i+j,2j+1),
which is integral. Thus the evaluation matrix factors into a unit lower triangular integral matrix times the factorial diagonal, establishing Smith form. In particular arbitrary integral invariant profiles are recoverable mod M from these reads iff all indicated factorials are units mod M. Over Q all profiles recover from N values, with fewer free degrees if the leading coefficient is known. Failure of modular injectivity on the abstract profile space does not assert two physical tournament profiles collide.

## Checks
Exhausted all loopless digraphs of orders1..4; for every coefficient computed independently via the permutation/cut formula and checked the Lah transform: 16,585 exact coefficient comparisons. Verified 992 Newton entries for i≤30 and both parity choices, diagonal values and divisibility. The all-order basis and Smith proofs are integral, not inferred from computations.

Archive roots: S228 factorial Newton collar (same integral phenomenon from a different scalar observer), Opus S89 marked symmetric/skew path forests (this time unmarked all-degree profiles), S235 Berge scalar parity and square-zero proof. Hadamard S5912 exact finite digit-inverse and Heraclitus missing-degree field split suggest explicitly retaining the integer evaluation lattice rather than only rational rank. These are full complement profile and abstract reconstruction theorems, not Chan–Pak coverage.
