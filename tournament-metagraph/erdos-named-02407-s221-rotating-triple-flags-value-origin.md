# S221 — Typed value origins: cyclic triple flags and the first nonmodule rotation

Source [HYP-3057 at S221](https://github.com/eliottcassidy2000/math/commit/b0938b920694ddb1f98e22bb64b0ad16fed6e8d4) distinguishes U(5)=12, R(4)=12, SC(6)=12 and the 5→6 raw expansion384, rooted296, edge704. We extend that ledger with a new exact gap at the next observer order.

## Ordered versus unordered marks

Let U(n) count ordinary unlabelled tournaments, R(n) rooted tournaments, P_k(n) tournaments with k ordered distinct marked vertices, Q_k(n) those with an unordered k-subset marked. Every automorphism of a tournament has odd order: otherwise a power is an involution, whose swapped pair reverses its own arc. For k=2 the setwise action on the marked pair is trivial, giving P_2=2Q_2 identically. For k=3 the setwise action is either trivial or the cyclic group C3. An unordered marked triple flag of the first kind admits six orderings up to isomorphism, one of the second admits two. In particular
    M(n) = (6 Q_3(n) − P_3(n))/4
counts exactly the unordered marked triples rotated by an automorphism of the whole tournament, not all cyclic triples. This is a genuine nonnegative integer, a typed gap rather than a numerical coincidence.

Among these flags, those whose marked triple is a module (all outside vertices have uniform incidence to the triple) biject with rooted tournaments of order n−2 by contracting the cyclic triple to a root. Reverse construction replaces the root by a directed triangle and copies each external incidence. Thus the number of NONMODULE rotational flags is
    D(n) = (6 Q_3(n) − P_3(n))/4 − R(n−2).
At n6, M=16 consists of exactly twelve module flags and four nonmodule flags. D vanishes for n=3,4,5, starts at 4,16,64,448,3584 for n=6,...,10. This is another literal 12+4 branch, but neither SC6 nor R(4) must be conflated with the set of all rotational flags.

## Exact cycle-index formula, including the nonmodule seam

For an odd-cycle partition λ of n with multiplicities c_l, write z_λ=∏ l^{c_l}c_l!, and o_λ=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j). Number of fixed labelled tournaments is 2^{o_λ}. Define b_λ=Σ_{3|l}c_l−1 whenever c_3>0 (exclude the marked cycle). Burnside of the marked triple gives
    M(n) = (3/2) Σ_λ c_3 2^{o_λ}/z_λ,
    D(n) = (3/2) Σ_{λ:c_3>0} c_3 2^{o_λ}(1−4^{−b_λ})/z_λ.
Proof: fixed 3-subsets have count binom(c_1,3)+c_3; ordered marks have (c_1)_3. Their difference in 6Q_3−P_3 isolates a single actual permutation 3-cycle. Against an exterior cycle of length l, the marked cycle's cross arcs are gcd(3,l) independent orbit choices. Of the 2³ possible choices for a divisible length, exactly two make marked-triple incidences uniform. For coprime length all fixed words already uniform. Independence across exterior cycles gives module fraction 4^{−b}. The finite group action on the restricted nonmodule flags is exactly the same Burnside argument; no probabilistic independence of unlabelled classes is assumed.

## Asymptotics and first structural shell

Let L_n=2^{binom(n,2)}/n!. In the sum M, leading support is a single 3-cycle, with 2 binom(n,3) permutations, lost arc-orbit count 2n−4. In D, support must contain a 3-cycle and another length divisible by 3. The minimal support is two 3-cycles, with 40 binom(n,6) permutations, loss 4n−14, c3=2, and nonmodule fraction 3/4. Hence
    M(n) ~ 3 L_n binom(n,3) 2^{−2n+4},
    D(n) ~ 90 L_n binom(n,6) 2^{−4n+14},
    D(n)/M(n) ~ (n−3)_3 2^{−2n+8}.
These are flag counts, not fraction of unmarked classes. The first D shell has exact n6 contribution four, all other terms absent, so the four is forced by the physically named nonuniform cross seam rather than by numerical subtraction.

Tail justification: if m points move under an odd permutation, all unordered pairs that meet these points have orbit size≥3. Thus loss≥m(2n−m−1)/3, and at most n^m permutations have support m. For fixed m≥4 the only support4 is impossible and the lower bound for m≥5 is strictly above 2n by a linear margin. For D the next possible moved size after6 is at least9, giving a bound strictly above4n by a linear margin. Uniformly for m≥20 use loss≥m(n−1)/3 and n^m≤2^{mn/30} for all sufficiently large n. Sum the resulting geometric tail; multiplying by c3≤n cannot destroy the exponential gap. Bounded m below20 are handled by the fixed-m formula. Consequently discarded supports are o(leading) in each sum.

## Exact replay

Ordinary odd partitions enumerated through n20 using integer arithmetic, weighted by n!/z_λ ×2^{o_λ}. For each partition collect R via c1, E via binom(c1,2), P3 via (c1)_3, Q3 via binom(c1,3)+c3, and nonmodule weight via (1−4^{−b}). All two independent M formulas agree; M−D equals R(n−2) at every n.

```json
[
  {
    "n": 3,
    "U": "2",
    "R": "4",
    "E": "4",
    "unordered3": "2",
    "ordered3": "8",
    "rotated3": "1",
    "module3": "1",
    "nonmodule3": "0"
  },
  {
    "n": 4,
    "U": "4",
    "R": "12",
    "E": "16",
    "unordered3": "12",
    "ordered3": "64",
    "rotated3": "2",
    "module3": "2",
    "nonmodule3": "0"
  },
  {
    "n": 5,
    "U": "12",
    "R": "48",
    "E": "88",
    "unordered3": "88",
    "ordered3": "512",
    "rotated3": "4",
    "module3": "4",
    "nonmodule3": "0"
  },
  {
    "n": 6,
    "U": "56",
    "R": "296",
    "E": "704",
    "unordered3": "928",
    "ordered3": "5504",
    "rotated3": "16",
    "module3": "12",
    "nonmodule3": "4"
  },
  {
    "n": 7,
    "U": "456",
    "R": "3040",
    "E": "8912",
    "unordered3": "14720",
    "ordered3": "88064",
    "rotated3": "64",
    "module3": "48",
    "nonmodule3": "16"
  },
  {
    "n": 8,
    "U": "6880",
    "R": "54256",
    "E": "188288",
    "unordered3": "374896",
    "ordered3": "2247936",
    "rotated3": "360",
    "module3": "296",
    "nonmodule3": "64"
  },
  {
    "n": 9,
    "U": "191536",
    "R": "1716608",
    "E": "6847200",
    "unordered3": "15948736",
    "ordered3": "95678464",
    "rotated3": "3488",
    "module3": "3040",
    "nonmodule3": "448"
  },
  {
    "n": 10,
    "U": "9733056",
    "R": "97213472",
    "E": "437069312",
    "unordered3": "1164792736",
    "ordered3": "6988525056",
    "rotated3": "57840",
    "module3": "54256",
    "nonmodule3": "3584"
  },
  {
    "n": 11,
    "U": "903753248",
    "R": "9937755904",
    "E": "49674860096",
    "unordered3": "148993562752",
    "ordered3": "893954342912",
    "rotated3": "1758400",
    "module3": "1716608",
    "nonmodule3": "41792"
  },
  {
    "n": 12,
    "U": "154108311168",
    "R": "1849103423168",
    "E": "10169189235712",
    "unordered3": "33895024198400",
    "ordered3": "203369753011200",
    "rotated3": "98044800",
    "module3": "97213472",
    "nonmodule3": "831328"
  },
  {
    "n": 13,
    "U": "48542114686912",
    "R": "631027551238656",
    "E": "3786065734484352",
    "unordered3": "13881949235576832",
    "ordered3": "83291655547879424",
    "rotated3": "9966395392",
    "module3": "9937755904",
    "nonmodule3": "28639488"
  },
  {
    "n": 14,
    "U": "28401423719122304",
    "R": "397616229914793600",
    "E": "2584485140200024064",
    "unordered3": "10337873967362294912",
    "ordered3": "62027236400646658048",
    "rotated3": "1850881777856",
    "module3": "1849103423168",
    "nonmodule3": "1778354688"
  },
  {
    "n": 15,
    "U": "31021002160355166848",
    "R": "465313769910614218240",
    "E": "3257188815249086506240",
    "unordered3": "14114457517637828441088",
    "ordered3": "84686742580917075509248",
    "rotated3": "631227473784320",
    "module3": "631027551238656",
    "nonmodule3": "199922545664"
  },
  {
    "n": 16,
    "U": "63530415842308265100288",
    "R": "1016485858155549165160192",
    "E": "7623638766748323005290496",
    "unordered3": "35576960499494445035349760",
    "ordered3": "213461761406338698480734208",
    "rotated3": "397656992932841088",
    "module3": "397616229914793600",
    "nonmodule3": "40763018047488"
  },
  {
    "n": 17,
    "U": "244912778438520759443245824",
    "R": "4163516302794478683289989120",
    "E": "33308123907796384628401413632",
    "unordered3": "166540591619676014801611553792",
    "ordered3": "999243547856740388735969591296",
    "rotated3": "465328925018424932864",
    "module3": "465313769910614218240",
    "nonmodule3": "15155107810714624"
  },
  {
    "n": 18,
    "U": "1783398846284777975419600287232",
    "R": "32101177200132015985353543496192",
    "E": "272859990953710187864546931425280",
    "unordered3": "1455253214609701724482318882269184",
    "ordered3": "8731519283592225552709026860359680",
    "rotated3": "1016496198546221608313856",
    "module3": "1016485858155549165160192",
    "nonmodule3": "10340390672443153664"
  },
  {
    "n": 19,
    "U": "24605641171260376770598003978281472",
    "R": "467507173926886632279989196725442560",
    "E": "4207564498725549462651998044124496896",
    "unordered3": "23842865162471883243709018523859503104",
    "ordered3": "143057190958177182132051630968708530176",
    "rotated3": "4163529332550620043612122112",
    "module3": "4163516302794478683289989120",
    "nonmodule3": "13029756141360322132992"
  },
  {
    "n": 20,
    "U": "645022068557873570931850526424042500096",
    "R": "12900441306955051961826878019647785782272",
    "E": "122554191870352554303646068813618534244352",
    "unordered3": "735325148333007710751844790826052844063744",
    "ordered3": "4411950889869641433729341709054466145927168",
    "rotated3": "32101207695431758975462729613824",
    "module3": "32101177200132015985353543496192",
    "nonmodule3": "30495299742990109186117632"
  }
]
```

Historical roots: S219 transitive twin-run unique contraction (replace a linear twin module with a cyclic three-vertex module); S214 ordered-pair overlap/deletion complement (the first gap occurs when a nontrivial odd permutation fits the mark); S216 anti-Burnside odd-cycle sectors (physical permutation cycle type, not just fixed-point count). Abel's 24 regular five-tournaments show the same importance of retaining which symmetry representation carries the scalar count; Parmenides' named Paley reflected cycle bank suggests preserving the actual rotating marked triple. This provides a structural quotient origin and exact rare branch. It does not solve unrestricted A000568, LRC or Chan–Pak.
