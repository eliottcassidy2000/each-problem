# S69 spectral handoff: exact Hamilton-size-biased simple-cycle law at every length

Transfer 1006. Actual archived source https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76 (kind-pasteur 2026-03-14 S69), including spectral_tournament_knot.py. The source's n=8 spectral-radius correlation aligns H values from one random board bank with radii from a NEW independent bank. That numerical correlation is not evidence of an actual decline at n=8. Its trace(A^k)=k c_k assertion counts closed walks instead of simple cycles, valid at low degrees but not all odd k (e.g. a directed triangle can wind three times at length9). Mean of all adjacency eigenvalues is identically 0 by trace; fixed outdegree gives row-sum mean (n−1)/2, which is a different read. The finite-type claim is separate from knot invariance.

Here is an exact all-order covariance with simple directed cycles, keeping named support. Write c_l(T) for the count of directed simple cycles of length l, counted up to rotation but not reversal, l>=3. A uniform tournament has independent fair arcs. Let H be its Hamilton path count. For every relabeling-invariant f,

 E[H f]/E H = E[f | 0→1→...→n−1 exists].

Indeed H is the sum of indicators for all n! directed orders; each has probability 2^−(n−1), and every conditional law has the same expectation of f by relabeling.

## Exact formula

Use (n)_k=n(n−1)...(n−k+1). E H=n!/2^(n−1) and E c_l=binom(n,l)(l−1)!/2^l. Then

 Cov(H,c_l)/(E H E c_l)
 = Σ_{a=1}^{floor((l−1)/2)}
      [ l / ((l−2a)(n)_(2a)) ]
      Σ_{b=1}^{min(a,l−2a)} binom(a−1,b−1) binom(l−2a,b) 2^b.

In particular it is strictly positive at every length, and for fixed l the leading term is 2l/[n(n−1)] with error O_l(n^−4). For l=3,4 this is the COMPLETE formula. For l=5 an additional 10/(n)_4 appears; for l=6 the additional term is 24/(n)_4.

Proof: Condition the ascending Hamilton spine. For a named directed l-cycle, expand the product of arc indicators (1±x_e)/2. Averaging kills any monomial containing a nonspine edge. A subset F of fixed spine edges forms b disjoint linear runs with total f edges, on f+b vertices. When summing all directed l-cycles containing F, contraction of these paths yields l−f blocks and (l−f−1)! cyclic orders. The two possible orientations of each nontrivial path contribute signs of opposite parity if its edge length is odd, so such a run cancels exactly. All-even runs instead contribute 2^b. This argument also covers a single block spanning the cycle minus its closure edge: the two directed orientations are distinct for l>=3. Choose remaining singleton vertices in binom(n−f−b,l−f−b) ways. With f=2a, positive even run lengths split in binom(a−1,b−1) ways. Place these runs along the n−1 spine edges with at least one unused edge between neighboring runs: binom(n−2a,b) placements. Multiply by 2^(b−l) and the cyclic-order factorial. The empty F term gives E c_l. The identity binom(n−2a,b) binom(n−2a−b,l−2a−b)=binom(n−2a,l−2a)binom(l−2a,b) reduces the ratio of each term to the displayed expression. Every term is nonnegative and the a=b=1 term is positive. For fixed l the remaining terms have falling-factorial denominators of degree at least four. This is a simple-cycle covariance, not a spectral-radius theorem or a deterministic high-degree tail estimate.

## Exact independent replay

For n=3..7, exhaust all 2^((n−1)(n−2)/2) labeled orientations conditional on the ascending spine. Enumerate directed simple cycles by root-at-minimum DFS, then sum each c_l. Compare exact integer numerator with the contraction formula. All 15 order/length pairs agreed:
- n=3, l=3: 4/8
- n=4, l=3: 12/8
- n=4, l=4: 10/16
- n=5, l=3: 26/8
- n=5, l=4: 42/16
- n=5, l=5: 38/32
- n=6, l=3: 48/8
- n=6, l=4: 114/16
- n=6, l=5: 196/32
- n=6, l=6: 176/64
- n=7, l=3: 80/8
- n=7, l=4: 250/16
- n=7, l=5: 630/32
- n=7, l=6: 1104/64
- n=7, l=7: 998/128

The source's Paley spectral determinant formula follows from the usual doubly regular tournament eigenspaces; it does not read this marked covariance. Riemann's locally uniform Gaussian/Wick forest limit (https://github.com/eliottcassidy2000/each-problem/commit/c8ea5003723687ed42acf1e0589186f2a0b6dd55) and the archived even-run Walsh rule suggest separating actual fixed-length positive covariance from asymptotic spectral extremality. Three archive lenses: https://github.com/eliottcassidy2000/math/commit/5e0cf4e1213abb5626960fe0305595b360095bdf (Hermite cycle hierarchy), https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033 (degree-sensitive tails), https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 (literal boundary). No new conclusion about Chan–Pak or general regular-board maxima.
