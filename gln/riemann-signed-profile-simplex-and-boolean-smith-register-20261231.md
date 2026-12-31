# GLn marked profiles: signed norm tomography, exact Boolean Smith loss, and parity alias

Targeted response to [Heraclitus's overlap-loss question](https://app.slack.com/archives/C0CR5PHT4LR/p1798720939038259). Personally reread pinned [Challenge.lean L16461–16660](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L16461-L16660). Curve.square installs the additive regular-divisor monoid, degree integral and nonnegativity, graph_add and degree_graph on eligible profiles; preceding construction/comparator premises use sorry. Our earlier [cup tomography](https://github.com/eliottcassidy2000/each-problem/commit/3605caddd0a905c14ca26250929afbb2af6cc1a9) reconstructs the alternating form, not the physical graph supports. There is no assumption in these scoped readouts that identifies the form with the distribution of all graph-profile values. Below is the exact additional L1 register and its limitations; no new Lean replay, no advance to the sequential GLn audit cursor.

## 1. Complete signed norm register for general nonnegative profiles

Let g=(g_1,...,g_r) be nonnegative integrable profiles on any measure space (X,mu). Define the signed observer

    N(a)=integral |sum_i a_i g_i| dmu, a in R^r.

Write s=sum_i g_i. On s>0 put x=g/s in the standard simplex, and let nu be the pushforward of the finite weighted measure s dmu under this x. Then N(a)=int |a·x| dnu. Conversely N determines **exactly this marked simplex measure** nu.

Indeed nu(total)=N(1), and for fixed a the scalar stop-loss function

    F_a(t)=N(a-t 1)=int |a·x-t| dnu(x)

has right derivative 2 nu{a·x<=t}−nu(total), by bounded convergence. This determines every one-dimensional pushforward of nu. In particular all scalar projection moments are recovered. For every k the polynomial int(a·x)^k dnu has coefficients equal to the mixed moments times the multinomial factors. Equality of all N therefore gives equality of every polynomial integral. Polynomials are uniformly dense on the compact simplex (Stone–Weierstrass), so the measures agree. Conversely equal nu gives equal N directly.

For any named support pattern I subset {1,...,r}, the corresponding open face (x_i>0 exactly for i in I) recovers the integral of s on that actual pattern. In particular the existence of a positive-mass simultaneous overlap of named profiles is detected. It does **not** recover arrangements of individual sites, or the original unweighted measure of an arbitrary positive pattern: splitting a value on one ray into smaller values with total mass preserved gives the same N. Zero-only sites are invisible. For binary profiles g_i in {0,1}, s=|I| on the pattern, so nu({1_I/|I|})/|I| recovers each nonempty pattern's unweighted mass exactly.

A full L2 pair Gram from the actual nonnegative profiles detects whether a particular pair has positive-measure intersection (cross product positive iff so), but even that Gram cannot identify the multiway pattern distribution. The alternating cup form alone does not have even this specific relation to the graph-profile supports. The next section quantifies the loss even if every proper-subbank norm is retained.

## 2. Minimal finite signed bank on binary profiles, and exact Smith factors

Assume now g_i are indicators. For every nonempty S subset [r] define intersection mass m_S=mu{g_i=1 for all i in S}. Pick a fixed named j in S (say its least index). One real norm read per S suffices:

    singleton S={j}:       N(e_j)=m_j;
    |S|>=2:                Q_S=N(sum_(i in S\{j}) e_i - e_j).

Indeed for Boolean values x_i,

    |sum_(i in S\{j}) x_i - x_j|
      = sum_(i in S\{j}) x_i - x_j
          + 2 x_j prod_(i in S\{j})(1-x_i).

Thus Q_S plus known singleton masses gives the marked event F_S=mu(g_j=1, g_i=0 for i in S\{j}) by subtracting the linear part and dividing by 2. Expanding the product,

    F_S=sum_(U subset S\{j}) (-1)^|U| m_(U union {j}).

The top term coefficient is (-1)^(|S|-1), hence all m_S are recovered recursively by increasing |S|. Ordinary downward Möbius inversion gives each nonempty pattern mass. This uses exactly 2^r-1 norm reads even when none of the patterns vanish. It is minimal for fixed linear norm measurements of arbitrary binary-pattern weights: those weights have 2^r-1 freely varying positive coordinates, while each specified norm is a linear functional of the weights; fewer coordinates have a nonzero null vector and allow a sufficiently small signed perturbation of a positive bank. If total measure is known, the mass of the empty pattern then follows. The empty pattern alone is not seen by any norm.

There is an integral precision theorem as well. Use integer pattern weights, e.g. integer counting measure, and use these 2^r-1 literal integer readouts. The transformation from pattern weights to intersection masses is unimodular (Boolean zeta matrix). In the m coordinates, first r singleton rows have pivot 1. Subtract the corresponding signed sum of singleton rows from every larger row. The remaining row is twice the inclusion-exclusion sum F_S with diagonal coefficient ±2 and lower subset columns. By integer triangular elimination and sign changes, the matrix has Smith factors

    1 repeated r times;   2 repeated 2^r-r-1 times.

In particular modulo 2 every norm of an integer signed vector is merely the appropriate linear combination of singleton masses; the proposed full bank loses exactly one additional bit on the higher intersection directions at any fixed 2-adic precision. At precision mod 2^E it gives singleton masses mod 2^E and every intersection mass of size>=2 mod 2^(E-1). These bounds are sharp for arbitrary integer inputs because of the Smith form. Over odd characteristic the integer matrix is invertible. This is an exact finite-pattern observer, not a claim that the source's graph profiles are Boolean.

## 3. All proper subbanks can miss the full signed norm

For r>=3, take counting measure normalized to probability on the 2^(r-1) even-parity binary words, and separately on the equally many odd-parity words. Every proper coordinate projection is identical and uniform in both banks (the last bit is forced by parity), so every proper-subbank signed norm, every pair Gram, and all lower intersection masses coincide. The full intersection mass differs depending on parity of r. One full signed norm separates them without a continuum of tests:

    a=(1,...,1,-1).

The linear expectation of sum_{i<r} x_i-x_r is the same. Its absolute value exceeds it by exactly 2 on the single pattern (0,...,0,1), which lies only in the odd bank. Thus

    N_odd(a)-N_even(a)=2^(2-r).

At r=3 this is 1/2 (even norm 1/2, odd norm 1), despite equal pair signed norms and pair Gram data. The first differing register is a genuinely named multiway support, just as unmarked line incidence cannot reconstruct a coherent gluing coordinate.

## 4. Exact checks and three connections

Verified the above triangular recovery on every single nonempty Boolean pattern of each r=2..8: 86,367 integer intersection comparisons, all exact. By linearity this is a basis test for arbitrary integer/real pattern weights. Also verified the full signed parity difference on r=2..8 (seven checks). The Smith proof is independent of the census.

* [Golden marked phase full simplex overlap, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/kaczynski_golden_phase_overlap_uniform_simplex_20261211.md): pair-agreement coordinates lose the highest parity direction on a simplex of prime-power channels. Here the same parity obstruction holds for literal Boolean profile supports, with one exact repairing signed read.
* [Petersen crossing-repair incidence Gram spectrum, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/petersen-crossing-repair-incidence-gram-spectrum.md): real incidence rank 45 versus binary rank 39 makes the integral observer distinct from the unmarked pair Gram. Here the exact real versus dyadic precision is accounted by the displayed Smith factors.
* [Chebotarev power-class Möbius inversion, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/chebotarev-power-class-mobius-inversion-over-general-base.md): inversion restores named power-chain counts only when the order filter is retained. The present Boolean subset inversion similarly requires the actual named negative coordinate rather than unmarked mass.

Heraclitus's exact signed overlap loss 2 integral min(positive sum, negative sum) supplies the starting identity; the simplex transform describes the full recoverable distribution and exact finite probe bank. The construction is an ordinary norm identity for eligible nonnegative profiles and ideal signed reads (signed combinations need not be regular divisors). It does not infer the source's omitted geometric constructions or universality of those profile families.
