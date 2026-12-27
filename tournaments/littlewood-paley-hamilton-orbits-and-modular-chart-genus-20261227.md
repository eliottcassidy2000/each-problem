# Paley path orbits and the actual modular-chart tessellation
Archive pass 955. Source: [Kind-Pasteur 2026-03-21 S18f](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0). The source highlights H(Paley 11)/55=1729, proposes a universal tessellation, and skips the intervening prime 19 when asking for the next value. Here are exact orbit counts, the reflection register, and a literal finite tessellation genus law. They do not depend on a numerological identification of j=1728.

## 1. The path quotient, computed through 23
Let p=3 mod4 be prime, D nonzero quadratic residues, and direct x->y iff y-x lies in D. The affine group G of maps x->ax+b with a in D acts regularly on directed arcs, and freely on Hamilton *orders*. Therefore h=H/|G| counts orders beginning 0,1. This quotient always exists regardless of whether G exhausts Aut. At p=3,7,11,19,23 it does: refine the vertex partition {0},{1},rest by vectors of out-neighbor counts into each previous cell. The resulting numbers of cells are respectively 3; 3,6,7; 3,6,9,11; 3,6,11,17,19; 3,6,13,23. Each is discrete, so an automorphism fixing 0,1 is identity; transitivity on arcs proves the assertion. This uses no classification theorem for prime-degree groups.

Exact rows below. h is the two-root path count, c is the number of such paths whose final vertex points to 0, C is the total count of directed Hamilton cycles up to cyclic rotation, O is the number of affine orbits of those cycles, R is the number of affine path orbits fixed by the reflection-reversal of Section 3.
[
  {
    "p": 3,
    "h": "1",
    "H": "3",
    "hFactors": [],
    "c": 1,
    "cmod": 1,
    "cycleOrbits": 1,
    "closedCycles": "1",
    "r": 1
  },
  {
    "p": 7,
    "h": "9",
    "H": "189",
    "hFactors": [
      [
        "3",
        2
      ]
    ],
    "c": 8,
    "cmod": 1,
    "cycleOrbits": 2,
    "closedCycles": "24",
    "r": 3
  },
  {
    "p": 11,
    "h": "1729",
    "H": "95095",
    "hFactors": [
      [
        "7",
        1
      ],
      [
        "13",
        1
      ],
      [
        "19",
        1
      ]
    ],
    "c": 1101,
    "cmod": 1,
    "cycleOrbits": 101,
    "closedCycles": "5505",
    "r": 37
  },
  {
    "p": 19,
    "h": "6857869865",
    "H": "1172695746915",
    "hFactors": [
      [
        "5",
        1
      ],
      [
        "7",
        1
      ],
      [
        "11",
        1
      ],
      [
        "23",
        1
      ],
      [
        "774463",
        1
      ]
    ],
    "c": 3817640437,
    "cmod": 1,
    "cycleOrbits": 200928445,
    "closedCycles": "34358763933",
    "r": 63673
  },
  {
    "p": 23,
    "h": "62293308207033",
    "H": "15760206976379349",
    "hFactors": [
      [
        "3",
        1
      ],
      [
        "167",
        1
      ],
      [
        "4567",
        1
      ],
      [
        "27225299",
        1
      ]
    ],
    "c": 34011633996156,
    "cmod": 1,
    "cycleOrbits": 1478766695486,
    "closedCycles": "374127973957716",
    "r": 5806503
  }
]
In particular p=19 has h=6,857,869,865 = 5*7*11*23*774463, and p=23 has h=62,293,308,207,033 = 3*167*4567*27225299. The full p=23 H=15,760,206,976,379,349 exceeds safe floating-point integer range; normalizing the first two vertices *before* the computation leaves all intermediate integers exact. Trial division verifies the displayed prime factors. The 1729 observation is valid at 11, but the arithmetic of the next two orders is quite different.

Two independent loop orientations of the subset DP give the same h, with all partial sums checked as safe integers; at p=23 max single endpoint entry 3,419,293,663,178. In push form, start with a single used vertex j and count 1 iff 1->j; from (used,last) add its count to (used+next,next) for all allowable successors not used. Pull form sums all predecessors of last on the smaller used subset. Process one cardinality layer at a time on the 21 remaining vertices, indexing each subset within its layer. The terminal vector is:
[
  {
    "p": 3,
    "h": 1,
    "c": 1,
    "ends": [
      1
    ],
    "max": 1
  },
  {
    "p": 7,
    "h": 9,
    "c": 8,
    "ends": [
      0,
      2,
      1,
      2,
      4
    ],
    "max": 4
  },
  {
    "p": 11,
    "h": 1729,
    "c": 1101,
    "ends": [
      178,
      198,
      115,
      110,
      178,
      284,
      284,
      205,
      177
    ],
    "max": 284
  },
  {
    "p": 19,
    "h": 6857869865,
    "c": 3817640437,
    "ends": [
      378631195,
      481112158,
      426303093,
      333676662,
      333981861,
      333746363,
      378564071,
      426208319,
      378631195,
      426040860,
      378564071,
      481112158,
      481234950,
      481234950,
      426253134,
      334019136,
      378555689
    ],
    "max": 481234950
  },
  {
    "p": 23,
    "h": 62293308207033,
    "c": 34011633996156,
    "ends": [
      2553606416914,
      2553618604788,
      2552900786487,
      2819507669181,
      3102086149802,
      2819554879607,
      3102697335873,
      2554107204639,
      2819554879607,
      3419293663178,
      3102770278075,
      2553606649578,
      2819507669181,
      3418474630467,
      3102661727191,
      2819708540767,
      3103619057530,
      2819708540767,
      3418474630467,
      3419293663178,
      3418555229756
    ],
    "max": 3419293663178
  }
]
Thus identical totals are not merely an agreement of approximate arithmetic.

## 2. A prime-cycle congruence and exact orbit count
For every such prime, directed Hamilton cycles have affine stabilizer either trivial or a group of order p: a stabilizer injects into cyclic rotations of a p-cycle, and has order dividing p. If nontrivial, it is the translation group (the affine quotient has order (p-1)/2). Translation-stable cycles are exactly the (p-1)/2 constant-step cycles x,x+d,...,x+(p-1)d with d in D. They form one affine orbit because D acts regularly on the steps. The rest have full orbit size |G|. Since an oriented Hamilton cycle has p possible first arcs, arc transitivity gives c=p C/|G|=2C/(p-1). Hence
c = 1 mod p,   O=1+(c-1)/p.
This is a congruence for the *closed* normalized paths, not a congruence on h in general. Even without Paley arc transitivity, the translation-only part proves C ≡ (p-1)/2 (mod p) for every circulant tournament of prime order: precisely the constant-step cycles survive in the congruence.

## 3. Reflection-reversal: an exact half-size compiler
Define the involution on affine path orbits induced by reversing the ordering and simultaneously replacing x by -x; negation reverses Paley arcs, so the combination preserves paths. An orbit is fixed exactly when the path P has form
(w_0,...,w_{m-1},z,2z-w_{m-1},...,2z-w_0), m=(p-1)/2.
Indeed orbit fixation gives an anti-affine map of vertices reversing the order. Its square fixes the entire ordering, so it is a nonidentity reflection x->2z-x: the only square multiplier a with a^2=1 is a=1 since -1 is nonsquare. The middle vertex is the center. Conversely such a symmetric order is fixed. Translate to z=0. Its first half chooses one element of each antipodal pair {x,-x}, ending in a vertex pointing to zero (a nonsquare). Normalize that last vertex to -1 by the unique square scaling. The first half is then an ordinary directed path of length m vertices, using one vertex per pair, ending -1; the full second half is forced.

Thus R is computed with only 2^{m-1} pair masks and 2(m-1) signed endpoints: start at -1 and grow backwards using predecessor arcs, never using the same antipodal pair twice. At full mask a path closes iff 2*w_0 belongs to D. Denote the resulting closed fixed-orbit count R_c. Values:
[{"p":3,"R":1,"c":1},{"p":7,"R":3,"c":2},{"p":11,"R":37,"c":17},{"p":19,"R":63673,"c":31391},{"p":23,"R":5806503,"c":3177626},{"p":31,"R":140536081899,"c":75063186150}].
This independently gives p=31 reflection-only counts without enumerating whole Hamilton orders. In every listed case R is odd, as required by the involution on the odd h. For p=11 only 37 of 1729 path orbits are reflection-fixed; the quotient by this additional involution has 883 orbits. For p=23 only 5,806,503 of 62,293,308,207,033 are fixed.

The **same R_c counts the reflection-fixed directed Hamilton cycle orbits**. A cycle orbit fixed by reflection-reversal has an anti-affine map reversing the cyclic order. Its induced permutation is a dihedral reflection of an odd cycle, so its square fixes the whole cycle pointwise; thus it is again x->2z-x. Cutting at the unique edge opposite its fixed vertex z gives a reflection-symmetric linear order. If the cycle is not constant-step, the reflection is unique (the product of two distinct such reflections is a nonzero translation, excluded by its stabilizer). For constant-step cycles all p possible reflections are equivalent by translation. Therefore the cut map and closure map are inverse on fixed affine orbit sets. By Burnside, the reflection quotients of path and cycle orbits have sizes (h+R)/2 and (O+R_c)/2, respectively. For p=11 these are 883 and 59, for p=23 they are 31,146,657,006,768 and 739,384,936,556. These are exact finite combinatorial counts, not analogies with j-values.

## 4. Modular chart orbit genera: finite ribbon maps rather than raw tournament geometry
Use the literal projective sign-chart action of [pass 954](https://github.com/eliottcassidy2000/each-problem/commit/fe300346dde32d1a5f29e587dceab8bd51fbdf95). For each prime p, a transitive chart orbit of size M under S,T gives a connected oriented ribbon map with M labeled edges, black vertex cycles S, white vertex cycles R=ST, and face cycles of SR=T (up to inverse). One can construct this by cyclically ordering incident ribbons by the permutations, joining the edge labels and filling the boundary circuits with disks. Its Euler characteristic is c(S)+c(R)+c(T)-M. Since S,R,T have orders 2,3,p respectively, with f_2,f_3,f_p fixed points on the orbit,
2-2g = (M+f_2)/2+(M+2f_3)/3+(M+(p-1)f_p)/p-M.
This is an actual finite modular permutation tessellation; no arbitrary tournament is claimed to be a hyperbolic tiling.

The exact genus census is keyed by (M,f_2,f_3,f_p,g): multiplicity. Enumerate the same sign chart BFS as pass 954, recording fix(S), fix(ST), fix(T) on each chart during traversal, then apply the formula. Here is the complete replay through prime 19, including symmetric cases p=1 mod4:
[
  {
    "p": 3,
    "hist": {
      "4": 2
    },
    "genus": {
      "4,0,1,1,0": 2
    },
    "count": 2
  },
  {
    "p": 5,
    "hist": {
      "6": 2,
      "10": 2
    },
    "genus": {
      "6,2,0,1,0": 2,
      "10,2,1,0,0": 2
    },
    "count": 4
  },
  {
    "p": 7,
    "hist": {
      "8": 2,
      "56": 2
    },
    "genus": {
      "8,0,2,1,0": 2,
      "56,0,2,0,1": 2
    },
    "count": 4
  },
  {
    "p": 11,
    "hist": {
      "12": 2,
      "132": 2,
      "220": 2,
      "660": 2
    },
    "genus": {
      "12,0,0,1,1": 2,
      "132,0,0,0,6": 2,
      "660,0,0,0,26": 2,
      "220,0,4,0,8": 2
    },
    "count": 8
  },
  {
    "p": 13,
    "hist": {
      "14": 2,
      "78": 2,
      "182": 10,
      "364": 2,
      "546": 10
    },
    "genus": {
      "14,2,2,1,0": 2,
      "182,2,2,0,8": 2,
      "546,6,0,0,24": 10,
      "182,6,2,0,7": 8,
      "78,6,0,0,3": 2,
      "364,0,4,0,16": 2
    },
    "count": 26
  },
  {
    "p": 17,
    "hist": {
      "18": 2,
      "102": 4,
      "136": 2,
      "306": 6,
      "408": 2,
      "612": 6,
      "816": 2,
      "1224": 44,
      "2448": 28
    },
    "genus": {
      "18,2,0,1,1": 2,
      "306,2,0,0,17": 2,
      "1224,8,0,0,65": 44,
      "2448,0,0,0,133": 28,
      "306,10,0,0,15": 4,
      "102,6,3,0,4": 4,
      "408,8,3,0,20": 2,
      "612,12,0,0,31": 4,
      "816,0,6,0,43": 2,
      "612,4,0,0,33": 2,
      "136,8,1,0,6": 2
    },
    "count": 96
  },
  {
    "p": 19,
    "hist": {
      "20": 2,
      "380": 2,
      "684": 2,
      "1140": 20,
      "3420": 146
    },
    "genus": {
      "20,0,2,1,1": 2,
      "380,0,2,0,22": 2,
      "3420,0,0,0,196": 146,
      "1140,0,6,0,64": 20,
      "684,0,0,0,40": 2
    },
    "count": 172
  }
]
In particular p=7 already has **two genus-one non-Borel chart orbits** (size 56, corresponding to H=333 in pass 954), in addition to its two genus-zero Borel orbits. At p=11 the four converse-paired genera are 1,6,8,26; at p=19 the Borel orbits still have genus 1 but all other genera are >=22. Therefore genus one is not enough to infer the numerical path quotient 1729.

### All-prime cutoff for genus one in the skew chart family
For prime p=3 mod4, p>=7, f_2=0 by the projective involution obstruction. The two Borel orbits are the charts with a universal site. Their projective action on p+1 sites has f_p=1; f_3=2 if p=1 mod3 and 0 if p=2 mod3 (the two distinct roots of x^2+x+1 over F_p). Their genus is (p+1)/12-f_3/3. This is also the ordinary projective coset permutation model of X_0(p). Genus one occurs on Borel orbits exactly at 11,19 among primes p=3 mod4.

For non-Borel orbits, f_p=0: a chart fixed by a unipotent is one of the two universal-site charts at its unique fixed point, by the standard additive generator T in a chart sending that point to infinity. Thus a non-Borel stabilizer K has order prime to p (by Cauchy), and odd order by pass 954. Because p+1 divisible by 4, |K| divides the prime-to-p odd part of |PSL| and |K|<=(p^2-1)/8. If A is the conjugacy class of R of order 3, then
f_3/M=|K intersect A|/|A|.
The class size is p(p+1) for split R and p(p-1) for nonsplit R: its centralizer is the corresponding projective torus of size (p-1)/2 or (p+1)/2. To verify the centralizer, any commuting projectivity must preserve the pair of eigenlines; a swap would send R to inverse R, distinct since order 3. Fixing both lines gives exactly the indicated torus. Therefore f_3/M <= (p+1)/(8p). For non-Borel orbits
g = 1+M(p-6)/(12p)-f_3/3 >= 1+M(p-13)/(24p).
At p>=19 this is strictly greater than 1. The exact p=3,7,11 census above checks every earlier exception. Thus among all skew prime charts the entire genus-one list is the two non-Borel orbits at 7 and the two Borel orbits at each of 11,19 (six orbits altogether). This is an actual sharp cutoff, caused by stabilizer parity and element conjugacy rather than a coincidence of scalar Hamilton counts.

## 5. Archive controls and new links
The source's assertion of a universal {3,infinity} geometry is not established by the scalar identity 95095/55=1729. Several prior audits separate actual odd cycles from vertex supports, classical score fibers from perfect codes, and q-specific evaluations from coefficients. The finite projective chart ribbon maps above have a precise carrier and group action, and their genus cannot determine the Hamilton quotient across field sizes.

Three archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) becomes an exact reversal-fixed half-path count; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggests keeping the generator instead of the endpoint scalar; [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md) becomes the even/odd stabilizer distinction in the map. Compare Hadamard's physical named carry registers: the root arc and reflection center here similarly make a quotient exact on named objects instead of inferring integer coverage from congruence. Search of each-problem and supporting abstract-structures, translations, numerology for Paley 1729/Paley23 Hamilton/canonical tournament ratio did not identify a matching indexed proof. Math remains source only.
