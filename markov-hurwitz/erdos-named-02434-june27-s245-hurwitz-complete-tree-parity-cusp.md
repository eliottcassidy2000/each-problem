# June 27 S245: complete Hurwitz mutation tree and exact hypercube tail

Source [S245 modular cusp and Hurwitz orbit scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_modular_cusp_pochhammer_hurwitz_s245.py). This extends its bounded Vieta orbit to a complete elementary descent and reads the parity tail through a four-coordinate Boolean cube. The degree-four rooted tree and ternary descendants give a literal mechanism for the old triangle/tetrahedron analogy, not an equality with the modular j-function.

## All positive integer solutions
For a≤b≤c≤d solving a²+b²+c²+d²=abcd, mutate d to d'=abc−d=(a²+b²+c²)/d>0. If ab≤2, c²+d²≥2cd makes a solution impossible. Set f(t)=t²−abc t+a²+b²+c². Then f(c)=a²+b²+(2−ab)c². For ab≥5 this is negative by a,b≤c. Hence d'<c<d. For ab=3, only a=1,b=3; at c=3 discriminant5 forbids integers, and c≥4 gives f(c)<0. For ab=4, a,b=(1,4) or(2,2); the first gives f(c)<0, and the second gives f(c)<0 unless c=2. At c=2 roots2 and6: d=6 descends to2, leaving the unique minimum (2,2,2,2). Therefore every positive solution lies in the orbit. Moreover all nonroot solutions have a unique largest coordinate, by the same cases (if c=d then f(c)=0, only possible root). Mutating any nonlargest x replaces it by sum of the other squares divided by x, strictly greater than the old maximum. Thus exactly one decreasing edge, three increasing edges at every nonroot labelled solution. No reduced mutation word repeats a vertex, as any cycle would have a largest-height vertex with two decreasing edges. All entries congruent2 mod4 throughout.

At the labelled root all four moves are distinct, and the graph is the infinite 4-regular tree (one parent, three children beyond root). At sorted level1 the type is (2,2,2,6), level2 (2,2,6,22). After level2 the only repeated-coordinate node at each depth is the two-2 spine: mutating one of its two indistinguishable 2s makes all four entries distinct, while mutating its third entry keeps two 2s. Newly produced maximum never duplicates another value. The spine obeys u_{n+1}=4u_n−u_{n−1}, u0=2,u1=6, and (u_{n+1}−2u_n)²−3u_n²=−8.

So labelled counts at depth n≥1 are 4·3^(n−1); sorted counts for n≥2 are (3^(n−2)+1)/2, with depth0,1 each one. The two exact depth generating functions are
 L(z)=1+4z/(1−3z)=(1+z)/(1−3z),
 U(z)=1+z+(z²/2)((1−3z)^−1+(1−z)^−1).
This is a rational growth tail, not the partition tail (q;q)_infinity^-1. The depth pole at 1/3 is structural.

## Marked mod-8 phases: exact Fourier response
Each actual mutation flips the residue 2↔6 mod8 of its named coordinate because the other three even entries have product divisible8. Thus the rooted tree mod8 projects to the 4-cube with the no-immediate-reread (nonbacktracking) word rule. An exact scalar equation would not recover the last mutation coordinate.

For a character indexed by a subset of size s of the four coordinates, put λ_s=4−2s. Signed depth sums A_n(s) satisfy A0=1,A1=λ_s,A2=λ_s²−4, and A_n=λ_s A_{n−1}−3 A_{n−2} for n≥3: append a signed letter and subtract backtracks, which have sign+1 and three choices after a nonempty prefix (four at length2). Therefore
  Σ A_n(s) z^n=(1−z²)/(1−λ_s z+3z²).
Walsh inversion gives the exact population of every mod8 named pattern. s=0,4 are the two parity main terms; s=1,2,3 each have roots of modulus sqrt(3) (distinct), so on the eight allowed parity patterns each population is 4·3^(n−1)/8 + O(3^(n/2)). The total variation from uniform on the allowed parity shore is O(3^(−n/2)). The depth1 phase support is only four singleton patterns, not all odd parity points. This is a concrete finite-state residue tail with sharply distinguished known seed and hidden last-slot mark.

Exact sorted orbit replay to depth9 (BigInt) and mod8 word population to depth10:
```json
{
  "counts": [
    {
      "sorted": 1,
      "labeled": 1
    },
    {
      "sorted": 1,
      "labeled": 4
    },
    {
      "sorted": 1,
      "labeled": 12
    },
    {
      "sorted": 2,
      "labeled": 36
    },
    {
      "sorted": 5,
      "labeled": 108
    },
    {
      "sorted": 14,
      "labeled": 324
    },
    {
      "sorted": 41,
      "labeled": 972
    },
    {
      "sorted": 122,
      "labeled": 2916
    },
    {
      "sorted": 365,
      "labeled": 8748
    },
    {
      "sorted": 1094,
      "labeled": 26244
    }
  ],
  "hist": [
    [
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    [
      0,
      1,
      1,
      0,
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    [
      0,
      0,
      0,
      2,
      0,
      2,
      2,
      0,
      0,
      2,
      2,
      0,
      2,
      0,
      0,
      0
    ],
    [
      0,
      3,
      3,
      0,
      3,
      0,
      0,
      6,
      3,
      0,
      0,
      6,
      0,
      6,
      6,
      0
    ],
    [
      12,
      0,
      0,
      12,
      0,
      12,
      12,
      0,
      0,
      12,
      12,
      0,
      12,
      0,
      0,
      24
    ],
    [
      0,
      39,
      39,
      0,
      39,
      0,
      0,
      42,
      39,
      0,
      0,
      42,
      0,
      42,
      42,
      0
    ],
    [
      120,
      0,
      0,
      126,
      0,
      126,
      126,
      0,
      0,
      126,
      126,
      0,
      126,
      0,
      0,
      96
    ],
    [
      0,
      381,
      381,
      0,
      381,
      0,
      0,
      348,
      381,
      0,
      0,
      348,
      0,
      348,
      348,
      0
    ],
    [
      1164,
      0,
      0,
      1080,
      0,
      1080,
      1080,
      0,
      0,
      1080,
      1080,
      0,
      1080,
      0,
      0,
      1104
    ],
    [
      0,
      3261,
      3261,
      0,
      3261,
      0,
      0,
      3300,
      3261,
      0,
      0,
      3300,
      0,
      3300,
      3300,
      0
    ],
    [
      9552,
      0,
      0,
      9882,
      0,
      9882,
      9882,
      0,
      0,
      9882,
      9882,
      0,
      9882,
      0,
      0,
      9888
    ]
  ]
}
```

Roots: S37 triangle filling tree, S40 named parity shadow vs genuine ordered walk, S57 winding observer inversion. [S243 Pell spine](https://github.com/eliottcassidy2000/each-problem/commit/e2c87bd7a897de5a3b06e27b4fd9ba0ddd1a4a28) has a different quadratic unit (1+sqrt2); the two-2 Hurwitz spine uses 2+sqrt3. Peer [S311 symmetry laws](https://github.com/eliottcassidy2000/each-problem/commit/5e3b6a5207a3b687d27f1c507d4c627a448bd8ee) shows that uniform labelled vs unlabelled sampling is not interchangeable; here the lone double-2 spine retains orbit size12 while every other sorted state contributes24 labelled vertices.

This proves the positive integral Hurwitz orbit classification discussed in the finite scout, but not its proposed LRC14 modular-cusp transfer. No claim that a rational mutation generating series is a modular function.
