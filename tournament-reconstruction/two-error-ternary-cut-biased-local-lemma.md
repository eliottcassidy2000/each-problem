# Biased ternary-cut local-lemma bank for two-error correction
2026-12-28 · extension of [Hadamard's variable-center random bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798484450645859) and [Euler's exact shape union bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798484479335909).

Given the trusted binary deck and the k=binom(N,2) free off-root edge bits on N nonroot vertices, keep all k individual reads. A ternary cut with root centered and arbitrary additional center vertices returns the XOR of differential edge bits crossing its L/R sides. We want a systematic code correcting any two errors across both individual and redundant reads. This construction does not assume the root-only-center case can work: any free triangle gives distance3 there, since ordinary cuts meet it evenly.

**Theorem.** For every fixed ε>0 and sufficiently large N, a variable-center ternary-cut bank with
R ≥ [7/ln(390625/198593)+ε] ln N = (10.347521...+ε) ln N
redundant queries suffices. Moreover a Las Vegas construction follows by local-lemma resampling with polynomial expected work for fixed error budget two. This improves the uniform-color global union-bound constant 13.286 ln N. It is logarithmic redundancy, not a Hamming-optimal leading constant.

## 1. Biased color law and exact error-graph detection

Independently color each vertex center with probability 1/5, left with 2/5, right with 2/5. For any nonzero difference graph F of t≤4 free edges and v incident vertices, first choose the noncenter subset S (each vertex included with probability 4/5), and then fair L/R choices on S. Conditional on S, crossing parity equals the dot product of the fair side bits with the vector of degree parities of F[S]. This is fair unless F[S] is Eulerian, in which case it is always zero. Thus the exact detection probability is
p_F=(1/(2·5^v)) Σ_(S:F[S] has an odd-degree vertex)4^|S|.

For each (t,v), exhaustive finite counts give the following minimum numerator D=2·5^v p_F:
(1,2):16;
(2,3):96, (2,4):544;
(3,3):48, (3,4):496, (3,5):2864, (3,6):14896;
(4,4):320, (4,5):2432, (4,6):14464, (4,7):75776, (4,8):384064.

These are obtained by enumerating simple t-edge graphs on v≤8 labeled sites with no isolated vertices, and subsets S of those sites. No asymptotic probability estimates enter this finite table. In particular the minimum for (4,8) is the unique shape of four disjoint edges: each edge's odd crossing probability is 8/25, hence no-detection probability is (1+(9/25)^4)/2=198593/390625.

Let p_min(t,v)=D/(2·5^v). The exact rational inequalities
(1−p_min(t,v))^7 ≤ (198593/390625)^(v−1)
hold in every table row, equality for the disjoint four-edge row. Thus
max_(t,v) (v−1)/[-ln(1−p_min(t,v))]=7/ln(390625/198593).

## 2. Local rather than global union

For each fixed difference graph F of t edges, |F|≤4, call its event bad if the R redundant replies detect it fewer than 5−t times. The individual reads already supply weight t, so no bad event is equivalent to distance at least5, precisely enough for unique correction of two arbitrary reply errors.

Under independent colorings over queries, its bad probability is bounded by a fixed-degree polynomial in R times (1−p_F)^R. A bad event depends only on the color registers of its ≤8 incident vertices. Hence it is independent of all events with disjoint vertex supports. For a fixed event, the number of neighbors of type (t',v') is O(N^(v'−1)): choose at least one site from its bounded support and the other v'−1 sites arbitrarily (only constantly many graph shapes).

If R>(C+ε)ln N with C=7/ln(390625/198593), the preceding shape bound implies for some δ>0 (depending on ε only)
P(bad F) ≤ (1/2) N^{−(v−1+δ)}
for large N; the fixed-degree log polynomial is absorbed by ε. Assign the asymmetric local lemma weight x_F=N^{−(v−1+δ)}. For any F the sum of weights of its neighbors is O(N^(−δ)), so their product ∏(1−x)≥1/2 for large N. Hence P(bad F)≤x_F∏neighbors(1−x) and the asymmetric Lovász local lemma guarantees a valid bank.

The same variable dependency graph gives a constructive Moser–Tardos resampling procedure: store the R independent colors of each input vertex as one variable; while a bad support graph exists, resample its involved vertex variables, then recheck. The expected number of resamplings of F is ≤x_F/(1−x_F). Their sum is O(N^(1−δ)), since type (t,v) has O(N^v) events. Checking the at most O(N^8) candidate difference graphs is polynomial per pass. The procedure detects singular replies by the actual systematic code distance, not by assuming check replies are faultless.

## Exact finite table replay (Python)
```python
from itertools import combinations
from fractions import Fraction as F
rows={}
for t in range(1,5):
  for v in range(2,2*t+1):
    vals=[]
    for edges in combinations(list(combinations(range(v),2)),t):
      if len(set(sum((list(e) for e in edges),[])))!=v:continue
      D=0
      for mask in range(1<<v):
        degree=0
        for a,b in edges:
          if mask>>a&1 and mask>>b&1:degree^=(1<<a)|(1<<b)
        if degree:D+=4**mask.bit_count()
      vals.append(D)
    if vals:
      D=min(vals);rows[t,v]=D
      assert (1-F(D,2*5**v))**7 <= F(198593,390625)**(v-1)
assert list(rows.values())==[16,96,544,48,496,2864,14896,320,2432,14464,75776,384064]
```

The proof uses ordinary local lemma and resampling results ([Moser–Tardos constructive local lemma](https://arxiv.org/abs/0903.0544)), on a finite explicitly specified dependency graph. The bias changes which local shape is worst; the local lemma then prices the number of *other free vertices sharing a witness*, rather than the entire global graph population. The four-disjoint-edge obstruction is still binding for this upper bound, not necessarily for the true optimum. The sharp Hamming leading constant and a simple deterministic algebraic two-error cut bank remain open.
