# Opus 2026-10-14 S34: first further signed-run data and all-order regular-tournament mod-16 law

Chronological index 4811. [Audited S34 and MISTAKE-609](https://github.com/eliottcassidy2000/math/commit/627018ebec11a5eaaa64cc7835db1d749a7ede56) distinguishes the exact A8, modular A10 and open uniform expansion for Paley path counts. [Audited S35](https://github.com/eliottcassidy2000/math/commit/3631810c66f2e3e7db1dd3bdde8d87a147969ebb) gives A12 with its Apéry newform term; A14 is explicitly proposed in its next tests.

Define A_k(T)=sum over injective ordered lists v0,...,vk of product of edge signs, +1 along T and -1 opposite. For Paley q, translation permits v0=0 and multiplication by q. We ran a layered colex signed subset DP, giving these exact integers:

| q | A8 | A10 | A12 | A14 |
|---:|---:|---:|---:|---:|
| 19 | 10243584 | 226059264 | 3706601472 | **42726776832** |
| 23 | 34327040 | 1142766592 | 30684487680 | **649652056064** |

The A8,A10,A12 match the archive's independently audited formulas. DP: D(S,v) = sum_(u∈S\{v}) D(S\{v},u) chi(v-u), base D({v},v)=chi(v). Store each previous-layer subset by colex rank sum_j binom(s_j,j+1), and its endpoints in increasing order. Deleting endpoint s_j has rank sum_(i<j)binom(s_i,i+1)+sum_(i>j)binom(s_i,i). Each value bounded by 13! <2^53, so integer doubles exact through k14; final sums accumulated as BigInt. At q23 k12 7,759,752 cells; k14 4,476,780. These are new exact data points in this transfer, not enough to identify a general A14 formula.

## Exact uniform modulo 16 law for ALL regular tournaments

Let n=2d+1, L=k+1<=n, (n)_r falling factorial; let C3 be the number of cyclic triples, which for regular tournaments is nd(d+1)/6. Expand each edge sign as (1−2I[edge backwards]) and retain subsets of marked positions of size<=3 modulo16. For fixed marked shape, the count of distinct vertex assignments of its r used vertices is as below; multiply by (n−r)_(L−r). Count position choices by runs of consecutive marked positions.

| marked edges | components of selected positions | assignments to marked vertices | position choices |
|---|---|---|---|
| 1 | 1 | nd | k |
| 2 | 2 consecutive | nd² | k−1 |
| 2 | two singles | nd binom(n−2,2) | binom(k−1,2) |
| 3 | 3 consecutive | nd³−3C3 | k−2 |
| 3 | 2+1 | nd² binom(n−3,2) | 2 binom(k−2,2) |
| 3 | three singles | nd binom(n−2,2) binom(n−4,2) | binom(k−2,3) |

Ignore rows with more positions/vertices than available. For contiguous length2, a directed walk cannot repeat a vertex (no digons). Length3 walks may repeat only their initial vertex at the end, precisely 3 rooted traversals per directed triangle. For disconnected fragments, after the connected fragment choose independent arcs on remaining vertices: their number is exactly binomial because any induced tournament has one directed arc on each pair. Thus every coefficient here is determined solely by n,k; multiply each row by (−2)^marked and the falling-factor completion factor, add (n)_L. This computes A_k mod16 for every regular tournament, not just Paley. 62 labelled circulants at n=3,5,7,9,11; 516 signed run counts independently reproduced by a separate mask-key DP modulo16.

The exact newform correction in full signed sums is not contradicted: for example A10's coefficient 34n(n−1) multiplies a_q, with the low-order congruences combining. At modulo16 only up to 3 marked edges survive; higher reductions can first expose structure. This is a finite-information theorem like [peer's sharp hidden parity-moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5), but signed-run marks and score-parity conditioning are distinct.

No all-order Catalan asymptotic or general A14 formula asserted.
