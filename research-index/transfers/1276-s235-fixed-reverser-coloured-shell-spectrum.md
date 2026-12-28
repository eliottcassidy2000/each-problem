# Transfer 1276 — S235: exact three-color shell and return spectrum

Source [Opus March 23 S235](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae). Preserve the archive's standardized meanings: blue SC–SC, black SC–NS, green NS–NS, red converse pairing (not an edge). The original table concerns simple isomorphism classes; below is a different, fully marked physical shell with one named reversing involution.

## Literal shell
Fix I on n=2m+epsilon vertices with m transposition pairs and epsilon∈{0,1}. Write M=binom(n,2), L=(M−m)/2. Its reversing chart C_I consists of 2^(m+L) boards: m internal coordinates and L matched two-coordinate orbits with one consistency condition each. A sign change of a coordinate if necessary converts each condition to equality. Let the shell consist of all boards differing from C_I in at most one violated pair-orbit. Mark colors relative to this chart (a shell board failing I might satisfy another reversing involution). It has
```
center vertices = 2^(m+L)
shell (noncenter) vertices = L·2^(m+L)
blue edges = m·2^(m+L−1)
black edges = 2L·2^(m+L)
green edges = mL·2^(m+L−1).
```
Here blue means two chart members, black one chart member, green two shell-only members. Proof: m internal coordinates flip independently without changing the broken orbit. Two consistent fillings of a given pair-orbit are separated by two flips; the two inconsistent fillings give two distinct length-two paths between those consistent states. With one broken orbit, a flip of any different pair-orbit leaves the shell. Hence the induced graph is exactly the Cartesian product Q_m □ D_L, where D_L replaces each edge of Q_L by TWO length-two paths with distinct middle vertices. This gives a named geometric interpretation of the color convention, not merely a marginal SC fraction.

## Spectrum and the marked memory
Let B be the incidence matrix joining the original vertices of Q_L to the new middles of D_L. Then BBᵗ=2(LI+A_(Q_L)). Thus the adjacency eigenvalues of D_L are ±2√(L−b), each multiplicity binom(L,b), for 0≤b<L, and zero with multiplicity (L−1)2^L+2. The full induced shell spectrum adds m−2a with multiplicity binom(m,a) to each D_L eigenvalue. This follows from the standard Walsh basis of the binary cubes and the symmetric block matrix [[0,B],[Bᵗ,0]]. Notice the two middle labels are physical, not a parallel edge weight.

Run the simple random walk in this induced graph; stop whenever it next visits the center, counting direct center-to-center steps. The exact trace-chain eigenvalue at Walsh weights a on the internal bits and b on the pair bits is
```
λ_(a,b) = (m−2a)/M + 2(L−b)/(M(a+1)).
```
Indeed each center has degree M=m+2L and each middle degree m+2. The trace kernel is
```
A_center/M + B ( (m+2)I−A_middle )^{-1} Bᵗ / M,
```
where B now includes the internal-bit identity and A_middle is the adjacency among middle vertices. On internal Walsh weight a, A_middle is m−2a, so the resolvent is 1/[2(a+1)]. BBᵗ has pair-weight b eigenvalue 4(L−b), giving the formula. It is a genuine stochastic symmetric kernel (λ_(0,0)=1). For L≥1 its spectral gap is exactly 2/M, attained at a=0,b=1; absolute values of negative modes are ≤m/M. Contrast the two-state *center/shell* quotient of the same walk: its nontrivial eigenvalue is
```
1 − 2L/M − 2/(m+2).
```
The two-state quotient forgets every pair-address label, although the trace chain retains slow Walsh modes. From a uniform center the mean return time is 1+L(m+2)/M: after the initial black move, the return is geometric with success probability 2/(m+2) per shell step. The geometric law does not imply the named return permutation is uniform.

## What is exact and what is not
This is a literal induced marked subgraph of the labeled tournament cube, not the global simple class metagraph. Its colors agree with the actual SC/NS colors on a neighborhood where no competing reverser is close, as in [the near-reverser lemma](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10). On the whole shell globally, other charts may overlap and isomorphisms can identify physical states, so it would be incorrect to use the above eigenvalues as the full quotient spectrum. The [ordinary/folded color mixing correction](https://github.com/eliottcassidy2000/each-problem/commit/eca591bc55da581231433061f120d28fec80dc22) and [two-cell joint law](https://github.com/eliottcassidy2000/each-problem/commit/221507909f267dbcf23a110bd8ff2fd267c585d1) address different samplings. The S235 red pairing is not counted as a fourth adjacency.

Exact bitboard enumeration by number of violated pair-orbits, n=3,...,7:
[
  {
    "n": 3,
    "m": 1,
    "L": 1,
    "SC": 4,
    "shell": 4,
    "blue": 2,
    "black": 8,
    "green": 2
  },
  {
    "n": 4,
    "m": 2,
    "L": 2,
    "SC": 16,
    "shell": 32,
    "blue": 16,
    "black": 64,
    "green": 32
  },
  {
    "n": 5,
    "m": 2,
    "L": 4,
    "SC": 64,
    "shell": 256,
    "blue": 64,
    "black": 512,
    "green": 256
  },
  {
    "n": 6,
    "m": 3,
    "L": 6,
    "SC": 512,
    "shell": 3072,
    "blue": 768,
    "black": 6144,
    "green": 4608
  },
  {
    "n": 7,
    "m": 3,
    "L": 9,
    "SC": 4096,
    "shell": 36864,
    "blue": 6144,
    "black": 73728,
    "green": 55296
  }
]

Connections: [cube Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/6b07a5a850d4f6365de31db07aa52eaff9c6bd82) distinguishes marked first passage from global mixing; [three-rail critical group](https://github.com/eliottcassidy2000/each-problem/commit/4c41af1405c6adedbd5aee810b5f1cdb31f34dfb) distinguishes physical subdivisions from reset quotients; [ternary contact alignment](https://github.com/eliottcassidy2000/each-problem/commit/358d7f78a16c31a3a5a2a9c9b9358c509d27710a) keeps the hidden label. The next issue is what fraction of this trace law survives competing involutions and actual escapes from the one-defect shell. No global mixing or Chan–Pak conclusion follows.
