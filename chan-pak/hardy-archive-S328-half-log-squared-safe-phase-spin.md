# S328: halve the dyadic leading clock cost using a fixed rooted reference

Archive index 5386. Source: [Fermat clock memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md) and [log-squared spin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/LOG_SQUARED_PHASE_SPIN.md). The previous consecutive-seam pairing has leading log-Q coefficient log 3 for pure dyadic precision, and the coprime-99 version pays extra copies across forbidden residues.

**Theorem.** For every e>=2 all odd residues modulo 2^e occur at one common literal Q(2), with all source H coprime to 99, all source orders identical, and
log Q = (log 3)/2 * e² + O(e).
This is within an ordinal product grammar, not an assertion of strongness or actual target coverage.

## Fixed reference replaces a second growing seam

For a matched-root pair with Hamilton counts a,b and marked relaxations d,e0, the same right seam of length j produces a_j=a+2^j d, b_j=b+2^j e0. Its common clock is
q_j=2^(j+1)Q+2(3^j R^+−R^-).
Use the two opposing ordinal choices (b_j,a) and (a_j,b), where the second coordinate is the *unextended* rooted seed, not a second growing seam. Both have the same exact clock Q q_j and order. Their H ratio has exact first differing bit
v2[(b_j a)/(a_j b)−1]=j+v2(a e0−b d),
as all four H values are odd. This is the key saving: the unextended seed has constant clock, while only one factor grows like 3^j.

The original 525/561 seed has odd cross determinant 27, and already gives a half-leading-cost pure dyadic compiler by this trick; but both seed H values are divisible by 3, so it is unsuitable for the unit-99 restriction. We use the source's second seed (829,841), common h(A−v)=349, relaxations (877,892), clock state (17732,9583,4771,5488).

## Two safe tapes covering every bit, no growing gap multiplicities

From that second literal pair, apply the fixed same-root seam words (1,1,2) or (1,1,2,1). All lengths are powers of two, and the roots remain ready. The resulting two pairs are
[
  {
    "word": [
      1,
      1,
      2
    ],
    "c": 1,
    "safe": [
      0,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "a": "58049",
    "b": "59171",
    "d": "97947",
    "e": "99867",
    "Q": "18449672",
    "R": "16754213",
    "E": "410883",
    "B": "702464"
  },
  {
    "word": [
      1,
      1,
      2,
      1
    ],
    "c": 1,
    "safe": [
      1,
      5,
      9
    ],
    "a": "253943",
    "b": "258905",
    "d": "391439",
    "e": "399119",
    "Q": "173502200",
    "R": "149382989",
    "E": "1815811",
    "B": "2809856"
  }
]

Here d,e are the two R^+(1) values, R,E denote the common R^+(2),R^-(2), B the common deleted-root Q2. The exact cross determinants are 1557546 and 7961922, each valuation one. Their (a,b,d,e0) modulo 33 are respectively (2,2,3,9), (8,20,26,17). Hence the first tape's a,b and a_j,b_j are all coprime to 99 exactly for j modulo 10 in {1,2,3,4,5,6,7,9}; the second tape is safe for j modulo 10 in {0,4,8}. Their union is ALL residues. This check is by substitution of the ten values of 2^j modulo 33, whose period is ten. No probabilistic residue assumption enters.

For bit t=2,...,e−1 put j=t−1, choosing either tape that is safe at j. Its two opposing options differ by first bit t; one copy suffices, even when the old tape would encounter multiple skipped indices. Seed the units modulo 4 by the actual (373,379) exact-Q5896 switch in S328. In a target-first read, divide out the fixed choices of future pairs in the initial residue. Subsequent higher-bit switches are identity below their named bit and distinguish its two lifts. This inductively realizes every odd residue uniquely among the 2^(e−1) choice strings. All variants have common order because each pair contains the same grown and ungrown orders. All H stay coprime to 99 by the proved local table.

Since q_j=Theta(3^j) with constants from only the two fixed tapes, log(Q q_j)=j log 3+O(1). Sum j=1,...,e−2 to obtain the claimed leading coefficient. There is no claim of an improved finite clock at the small e where large fixed initializers dominate; the gain is exact asymptotically. For fixed odd D=3^f11^g>1 the same trick can hold all residues mod D by using lambda(D) copies of each option; it shifts the first bit by v2(lambda(D))=1. A fixed full orbit modulo 8D seeds the first three bits by S327. Its later leading cost is lambda(D) log3/2 times e², rather than the consecutive-growing-seam leading cost. This is fixed-D only.

## Exact replay

From the source initial state, use the same-root recurrences (a,b)→(a+2^j d,b+2^j e0), (d,e0)→(2^(j+1)d−349,2^(j+1)e0−349), and at z=2:
Q' = 2^(j+1)Q+2(3^j R−E);
R'=3^(j+1)R−2^j B;
E'=E+2^j B;
B'=2^(j+1)B.
These produce the displayed tape states exactly. For each e=2..16 propagate both choices modulo 2^e, checking coprimality and exact t valuation at each stage and comparing distinct residue count with 2^(e−1).
[
  {
    "e": 2,
    "classes": 2,
    "logQ": 8.682029433869172,
    "leadingRatio": 2.170507358467293
  },
  {
    "e": 3,
    "classes": 4,
    "logQ": 44.38428742177025,
    "leadingRatio": 4.9315874913078055
  },
  {
    "e": 4,
    "classes": 8,
    "logQ": 81.03593252834052,
    "leadingRatio": 5.064745783021283
  },
  {
    "e": 5,
    "classes": 16,
    "logQ": 118.67132719817701,
    "leadingRatio": 4.7468530879270805
  },
  {
    "e": 6,
    "classes": 32,
    "logQ": 157.32020844643026,
    "leadingRatio": 4.3700057901786185
  },
  {
    "e": 7,
    "classes": 64,
    "logQ": 197.00646277755504,
    "leadingRatio": 4.020540056684797
  },
  {
    "e": 8,
    "classes": 128,
    "logQ": 237.7482539317736,
    "leadingRatio": 3.7148164676839626
  },
  {
    "e": 9,
    "classes": 256,
    "logQ": 279.5588526914786,
    "leadingRatio": 3.4513438603886244
  },
  {
    "e": 10,
    "classes": 512,
    "logQ": 326.878942656641,
    "leadingRatio": 3.26878942656641
  },
  {
    "e": 11,
    "classes": 1024,
    "logQ": 370.85255872836825,
    "leadingRatio": 3.0648971795732916
  },
  {
    "e": 12,
    "classes": 2048,
    "logQ": 420.3454947109683,
    "leadingRatio": 2.9190659354928354
  },
  {
    "e": 13,
    "classes": 4096,
    "logQ": 466.50074497914443,
    "leadingRatio": 2.7603594377464167
  },
  {
    "e": 14,
    "classes": 8192,
    "logQ": 513.7504085199788,
    "leadingRatio": 2.6211755536733614
  },
  {
    "e": 15,
    "classes": 16384,
    "logQ": 562.0958751473732,
    "leadingRatio": 2.498203889543881
  },
  {
    "e": 16,
    "classes": 32768,
    "logQ": 611.5380768579814,
    "leadingRatio": 2.38882061272649
  }
]
The logarithms are approximate finite diagnostics, not the proof of asymptotics.

## Bridges and limits

Three roots: [complete slot collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/COMPLETE_SLOT_COLLISION.md), [minimum phase switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/MINIMUM_PHASE_SWITCH.md), [target-specific phase repairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/TARGET_SPECIFIC_PHASE_REPAIRS.md). The previous [eight-coordinate left/right attachment extension](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda) shows why these are safe only in the actual ready-root chart. We use a fixed alternate reference, not an illegal change of root or independent congruence. As in S326, this is exact physical residue coverage, not absolute inverse availability. The order of the entire switch bank grows quadratically, and nothing here proves Chan–Pak.
