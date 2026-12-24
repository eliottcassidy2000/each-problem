# S10 rooted alternating convolution: exact defective-pair detection and blindness

Read [March 5 S10](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db), THM-016 Claim(B), the induction using A(v,w)+A(w,v)=1. The old note observed failure on general digraphs. We identify exactly when a single genuine pair defect is invisible to ALL full-board rooted tests. This complements the existing [odd binary defect polygon and apex parity classifier](https://github.com/eliottcassidy2000/math/blob/1082dd82361bd9d2635a498720da788d899092e1/05-knowledge/results/odd_binary_matrix_defect_polygon_20261130/README.md); it is a different test, not another characterization of odd H.

## Exact defect propagation for arbitrary weighted directed boards

For any loopless weighted matrix A on W, write E(W,v)=Hamilton path weight ending v and S(W,v)=weight starting v, H(W)=sum E; H(empty)=1. Define
B(W,v)=sum_{R subset W, v in R}(-1)^(|R|+1) H(W-R)S(R,v).
Let discrepancy D=B-E and pair defect delta(v,w)=1-A(v,w)-A(w,v). The exact S10 induction before cancellation gives
B(W,v)=H(W-v)-sum_w A(v,w) B(W-v,w).
Subtract the end recurrence, and use H=sum E, to obtain
D(W,v)=sum_w delta(v,w) E(W-v,w)-sum_w A(v,w)D(W-v,w).
Hence it propagates as an alternating signed prefix until the first chosen defect; no approximation, no tournament assumption. In the commutative squarefree variable ring with X=diag(x), D vector and E vector each carry the root variable, this is
D=(I+XA)^(-1) X delta E,  E=X(I-A^T X)^(-1)1.
The expression factors through the literal pair-defect matrix; arbitrary higher rank or low-rank pair masks have an exact linear-channel interpretation. The original identity is D=0 when delta=0.

## Single defective unordered pair theorem

Take an otherwise ordinary tournament but replace the pair a,b by either no arcs or both arcs; delta_ab=delta_ba=+1 or -1. Removing either endpoint makes a tournament. In the recurrence immediately:
D(W,a)=delta_ab E(W-a,b),
D(W,b)=delta_ab E(W-b,a).
These two named coordinates alone detect full-board rooted identity failure whenever it occurs. More precisely let C be the induced tournament on W minus {a,b}. Then ALL root discrepancies vanish iff C is nonempty and its terminal SCC X is dominated by both a and b (both send an arc to every point in X).

Proof necessity: if both endpoint discrepancies vanish, b is not in the terminal SCC of tournament W-a, nor a in the terminal SCC of W-b. (A tournament's Hamilton endpoint can be any vertex of its terminal SCC: concatenate Hamilton paths of the ordered SCCs, and rotate a Hamilton cycle in the last strong component, or take its singleton.) Both of these terminal SCCs therefore lie in C. They must each be the UNIQUE terminal SCC of C, since a terminal strong subset remains terminal in C. Hence their common block X is dominated by both endpoints. If C empty the two discrepancies are nonzero directly. Sufficiency: X is a terminal nonempty ordinary tournament block disjoint from both defect endpoints. In every induced subset containing at least one vertex of X, E vanishes for endpoints outside X, so delta E term in the recurrence is zero. If root lies outside X, induction after its deletion retains X; if root lies inside X and it is the last remaining point then it has no outgoing arcs and D=0; otherwise recurse on the remaining part of X. If a defect endpoint has already disappeared, all discrepancies vanish because the remaining board is a tournament. This proves every full-board root zero. More generally the same sufficiency holds for arbitrary internal defects provided a nonempty ordinary terminal block is fed by all other sites.

In particular a STRONGLY CONNECTED one-defect digraph can NEVER pass all rooted convolution tests; at least one defect endpoint detects it. A nonstrong board can hide even a missing Hamilton path: delete the first adjacent arc of a transitive board and retain an ordinary sink. The original tournament identity holds at full size despite H=0. The dual starting/ending-reversed test admits exactly those where the source SCC of C dominates both endpoints. Both directions can hide an internal defect by surrounding it with a common source and sink. Therefore a subset test is genuinely stronger than even the entire full-root vector; on all two-site subsets, the discrepancy directly equals the defect.

## Exact number of false accepts on one-defect boards
Fix defect endpoints and include both polarities. Let m=n-2, L_r=2^binom(r,2), c_s=number of labeled strongly connected tournaments of order s (c1=1). There are 2*L_m*4^m total boards. Terminal SCC of size s in C may be chosen in binom(m,s)c_s L_(m-s) ways (all inter-shore arcs forced); endpoint contact choices are 4^(m-s) because their directions to X are fixed. Thus count accepted by all-root test is
2 sum_(s=1..m) binom(m,s)c_s L_(m-s) 4^(m-s).
This links the false acceptance exactly to A000568-related strong class structure, not to a random independent orientation heuristic. The fraction is E_C[4^(-|terminal SCC|)]. It is asymptotic to m*2^(-m-1) as m tends to infinity: the s1 contribution is that exact value; s2 is impossible; for 3<=s<=m/2 the remaining normalized terms are bounded by binom(m,s) 2^(-s*m/2)4^(-s), sum O(m³2^(-3m/2)); for s>m/2 use 4^-s<=2^-m and t=m-s<=m/2, so t>=1 contributes O(m2^(-3m/2)), and s=m is at most4^-m. Thus the root-only blindness becomes rare but is never eliminated in the full binary family.

## Independent replay
Exhaustive one-fixed-defect binary boards, n=2..6, both polarities. Compute exact rooted start/end subset DP, evaluate the defining alternating convolution over each nonempty subset (not the propagated formula), compare with terminal SCC condition. Exact counts:
```json
[
  {
    "n": 2,
    "total": 2,
    "acc": 0,
    "both": 0,
    "bad": 0
  },
  {
    "n": 3,
    "total": 8,
    "acc": 2,
    "both": 0,
    "bad": 0
  },
  {
    "n": 4,
    "total": 64,
    "acc": 16,
    "both": 4,
    "bad": 0
  },
  {
    "n": 5,
    "total": 1024,
    "acc": 196,
    "both": 48,
    "bad": 0
  },
  {
    "n": 6,
    "total": 32768,
    "acc": 4208,
    "both": 800,
    "bad": 0
  }
]
```
The separate recurrence check on strongly connected boards gave:
```json
[
  {
    "n": 3,
    "c": 8,
    "sc": 2,
    "one": 0,
    "both": 0,
    "witness": null
  },
  {
    "n": 4,
    "c": 64,
    "sc": 24,
    "one": 0,
    "both": 0,
    "witness": null
  },
  {
    "n": 5,
    "c": 1024,
    "sc": 544,
    "one": 0,
    "both": 0,
    "witness": null
  },
  {
    "n": 6,
    "c": 32768,
    "sc": 22320,
    "one": 0,
    "both": 0,
    "witness": null
  }
]
```
No strong false accept, as proved. No inference that H parity or Chan–Pak follows from this test. Old Claim(B) and odd-polygon theorem are credited; new result is the exact strong/terminal detection dichotomy.
