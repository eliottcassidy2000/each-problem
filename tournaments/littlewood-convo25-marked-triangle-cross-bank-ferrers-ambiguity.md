# Corpus 25: marked directed triples recover the doubled staircase cross-bank with a sharp ambiguity law

The conversation proposes two overlapping smaller tournament staircases and a d×d interaction square (orders 4→6→10→18), with a shared fixed spine edge. The cross bank contains exactly d² independent bits. We now give a sharp result for the case where the two exclusive shores themselves are transitive: the full named directed-triple register compresses the remaining ambiguity to a Ferrers boundary, and for a random cross bank the ambiguity probability has an exact leading asymptotic.

Let L_1→…→L_a and R_1→…→R_b mean that each shore is ordered transitively (all earlier sites beat later ones). Let X_ij=1 iff L_i beats R_j. Record every named directed triangle using two sites on one shore and one on the other. A pair i<k in column j produces a cycle iff X_ij=0, X_kj=1; a pair j<l in row i produces a cycle iff X_ij=1,X_il=0. No triangle count or orbit histogram is substituted for the named locations.

## Exact recovery and residual Ferrers chart

If a column has even one marked cycle at i<k, then X_ij=0 and X_kj=1. For every s<k, X_sj=0 iff the pair s,k is marked; for every s>=k, X_sj=1 iff i,s is marked, with the known witnesses included. Thus the entire column recovers. If no such cycle occurs, the column is nonincreasing (a string of ones followed by zeros). Dually any row having a marked triangle recovers in full, and a row with none is nondecreasing (zeros then ones).

Call rows and columns with no marks quiet. Every cell outside the intersection of quiet rows and quiet columns is forced. If a' rows and b' columns are quiet, the remaining submatrix must be monotone across both directions, with possibly additional forced cells from the recovered outside rows/columns. These conditions are sufficient: the nonquiet rows/columns are already reconstructed, and every quiet row/column still has no cycle. Equivalently the remaining chart is a Ferrers diagram with fixed bounds, an interval of order ideals in a rectangular grid. The intervals can also be read as row thresholds 0<=t_1<=...<=t_(a')<=b', with lower and upper bounds imposed by fixed outside entries. A simple lattice-path DP counts all solutions: for each row add prefix sums over admissible thresholds. In particular the fiber contains at most binom(a'+b',a') completions.

Hence at a=b=d the maximal fiber is exactly binom(2d,d), attained uniquely by the all-zero cycle profile for d>=2. The zero profile consists of *all* monotone interleavings of the two shore orders, and indeed has binom(2d,d) cross matrices. If any marked triangle is present at least one row or column is not quiet and the binomial bound is strictly smaller. So the named triangle register leaves at most log_2 binom(2d,d) = 2d−(1/2)log_2(pi d)+o(1) bits of ambiguity, not d². This is a precise incidence compression for the doubled staircase, not an unlabeled-chart or general tournament counting result. Any additional fixed shared-anchor contacts can only shrink the remaining fiber.

## Sharp random ambiguity probability

Now let a=b=d and take each entry of X independently fair. Call cell (i,j) switchable if flipping only it preserves all the triangle marks. It must belong to a quiet row and quiet column. In fact switchability is equivalent to the following 2d−2 specified bits independent of X_ij: all cells to its left are zero and to its right one, all cells above it one and below it zero. Indeed exactly these patterns allow either central bit with both row and column quiet. Each such event has probability 2^(−2d+2).

Every ambiguous matrix has at least one switchable cell. Its fiber is an interval of ideals in the quiet rectangle with forced lower and upper bounds. In a non-singleton interval, from any ideal one may either add a minimal permitted missing element or remove a maximal non-forced present element, preserving the bounds. This toggles a single cell in a quiet row and column. Conversely a switchable cell gives a different matrix in the same fiber. Thus nonuniqueness is exactly the union of d² switchability events.

For two distinct cells in the same row or column their events can intersect only when the cells are consecutive (otherwise contradictory middle requirements). Such an intersection forces at least 3d−2 independent bits, and there are at most 2d(d−1) candidate pairs. For distinct rows and columns the two sets of required bits intersect in at most two cells, so compatible joint events have probability at most 2^(−4d+6); there are fewer than d^4 pairs. The two-term Bonferroni inequality now yields

P(nonunique) = d² 4^(1−d) [1+O(2^(−d)+d²4^(−d))], as d→infinity.

In particular the entire d²-bit cross-bank matrix is recoverable from its named triangle marks with exponentially high probability, and the exponent and leading prefactor are sharp. The same calculation works with unequal shore lengths by changing the 2d−2 tariff to a+b−2, but the stated asymptotic is for equal growing shores. A global count of directed triples cannot perform the same read.

## Literal census

Exhaustive enumeration of every cross matrix through d=4, with raw triangle masks rather than monotone reconstruction:
```
[
  {
    "d": 1,
    "mats": 2,
    "profiles": 1,
    "max": 2,
    "zero": 2,
    "hist": {
      "2": 1
    }
  },
  {
    "d": 2,
    "mats": 16,
    "profiles": 9,
    "max": 6,
    "zero": 6,
    "hist": {
      "1": 6,
      "2": 2,
      "6": 1
    }
  },
  {
    "d": 3,
    "mats": 512,
    "profiles": 385,
    "max": 20,
    "zero": 20,
    "hist": {
      "1": 308,
      "2": 54,
      "3": 16,
      "4": 4,
      "6": 2,
      "20": 1
    }
  },
  {
    "d": 4,
    "mats": 65536,
    "profiles": 57889,
    "max": 70,
    "zero": 70,
    "hist": {
      "1": 52142,
      "2": 4696,
      "3": 712,
      "4": 200,
      "6": 102,
      "8": 2,
      "9": 8,
      "10": 16,
      "12": 8,
      "20": 2,
      "70": 1
    }
  }
]
```
Among the 65,536 matrices at d=4 there are 57,889 distinct named profiles; the unique maximum fiber has 70 elements, the binomial coefficient C(8,4). For d=3 the maximum is 20. This check is independent of the ideal argument.

Three archive lenses: [session 222 tiling growth](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session222_tiling_recursions_20261107/README.md), [microcosm doubling resolvent](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md), [marked diagonal transport](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_perpendicular_diagonal_tiling_transport_20261212.md). The reviewed [physical comparison certificate bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/09ced822d1f22ae32b4238d22fe135d0bf6e86f2) concerns raw named pair queries for entire unlabeled type; the present local triple observations are more powerful and have different promises. The [peer full forward profile congruence](https://github.com/eliottcassidy2000/each-problem/commit/fd7ce6b614fe9477909c3576d4e8b0ee3a99fd42) keeps completed child cover registers; our proof isolates precisely what a named cross-bank interaction adds. No general arbitrary-shore, Collatz, or Chan–Pak proof follows.
