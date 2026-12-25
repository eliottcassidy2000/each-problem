# S71c — the third fugacity need not be read exactly

Source [Opus S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). P(x)=Σ α_j x^j is the odd-cycle packing polynomial, α0=1, P(2)=Hamilton path count. [Littlewood's physical cubic collisions](https://github.com/eliottcassidy2000/each-problem/commit/3759771fc15b1f7f05ac4c128955df49dca6f097) already prove order 9 sharp. Here is an independent primitive collision with a new *bounded modular* decoder.

At order 9 any difference of polynomials sharing P(2),P(3) is c x(x−2)(x−3). Thus writing t=α3,
B=(2P(3)−3P(2)+1)/6, A=(P(2)−1−4B)/2,
one has α2=B−5t and α1=A+6t. The source's two-read recovery stops at degree two.

Independent named masks in lexicographic pair order, bit 1 smaller→larger:
{
  "i": 550,
  "key": "1495,2782",
  "first": {
    "mask": "7810564252",
    "A": [
      1,
      417,
      155,
      5
    ]
  },
  "second": {
    "mask": "45845182702",
    "A": [
      1,
      411,
      160,
      4
    ]
  }
}
Both have P(2)=1495, P(3)=2782; their P(1) values differ by 2. Replay: count each simple odd cycle by DFS anchored at smallest vertex; for subsets U compute P_U=P_(U minus least site)+ x Σ over cyclic supports S⊆U containing least site of c(S) P_(U minus S). This enumerates named packs without multiple counting.

## A uniform residue bound
At n=9, α3 counts disjoint directed triples partitioning all nine vertices. Every such partition is counted three times by choosing its first triple and then a complementary six-site pair. On six vertices at most four unordered pairs of disjoint directed triangles can occur: exhaust all 2^15 boards, examine the ten unordered complementary 3+3 splits. Exact distribution of pair counts: {0:17328,1:10880,2:4320,4:240}. (The loop over masks with vertex 0 in the first triple counts each split exactly once.) The number of cyclic triples on nine vertices is ≤30, by convexity of the outdegree identity c3=binom(9,3)−Σ_v binom(d_v,2). Hence 3α3≤30·4=120, i.e. 0≤t≤40.

Consequently P(2),P(3), and only P(1) modulo 41 determine all cubic coefficients uniformly, since P(1)=1+A+B+2t and 2 is invertible mod 41. Any odd modulus >40 also works. This is a sufficient universal tariff, not a claim 41 is minimal for realized physical fibers. The exact feasible interval can shrink further via α1,α2≥0, imposing t≥ceil(−A/6) and t≤floor(B/5). It is always intersected with [0,40]. At degree four this one-dimensional recovery argument no longer applies.

Related archive lenses: [value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish finite value missingness from modular missingness; [two-fugacity 11-defect](https://github.com/eliottcassidy2000/each-problem/commit/0f049955440701b94e8b0e0dcc272e3d5edf9015) reads physical conflict edges; here the extra register can be very small.
