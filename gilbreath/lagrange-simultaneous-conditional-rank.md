# Simultaneous conditional rank for all exact probes of one real prime-window family

Write W=log X, w=log W. Let m→∞ satisfy m² log w=o(w), and choose an integer 1≤D≤W^(1−ε) with fixed ε>0. Consider m consecutive prime half-gaps in [X,2X] of size ≤W divisible by D. Let U=⌊W/D⌋. Record every absolute-difference cell's parity and least dyadic upper bucket (zero separate), and all comparison signs, resolving equality as positive.

**There is a single report and a nonempty bank F of distinct genuine source vectors realizing it with the following simultaneous property.** Every vector occurs at least X^(1−o(1)) times. For any set A of exact cells, optionally including the total half-span, and **every answer to A occurring in F**, the number of matching members of F is

    U^(m−r(A)) exp(−O(m² log w))  to  U^(m−r(A)),

where r denotes rational rank of the actual signed linear forms. If r(A)=m the count is one. For every further set B, writing d=r(A∪B)−r(A), the number of distinct answers to B still possible inside that fiber is between

    U^d exp(−O(m² log w))  and  (m+1) U^d.

For d=0 it is exactly one. In particular d>0 forces genuine ambiguity, not just a formal integer direction. Neither the observations nor their actual values have to be selected before constructing F. This includes transcripts of deterministic adaptive exact-cell queries: agreement on the observed cells reproduces the same decisions. It does not model extra information such as the original prime index.

## Proof by deleting whole thin fibers

Use the [large prime-vector bank before boundary pigeonholing](https://github.com/eliottcassidy2000/each-problem/commit/d60e8af6b984c5c3c4063f82676e502841e68295). Its proof uses [Maynard's consecutive clause](https://compositio.nl/Content/prize2018_maynard.pdf#page=4) with k=⌈exp(Cm)⌉ admissible shifts, each selected independently as 2D times a prime in one of k ordered disjoint batches. A fixed hit-index list and gap vector leave at most the first selected shift and the unused shifts free. After fixing the common signs and coarse data one still has a set F₀ with |F₀|≥U^m exp(−O(m² log w)). This is a count of distinct vectors, not a measure on prime indices.

Divide inputs and cell values by D. On this one sign pattern each cell is an integral linear form on the m inputs and lies in [0,U]. The half-span divided by D is their sum at the source, bounded by mU. With p=m(m+1)/2+1 possible probes and C=(m+1)2^m, any set A of rank a has at most C U^a answers by choosing a basis. Each answer has at most U^(m−a) preimages: pin m−a nonpivot input coordinates in {1,…,U}, then solve uniquely over the rationals.

Start at F₀. Whenever a nonempty fiber for any A has fewer than

    |F₀| / (2^(p+1) C U^r(A))

remaining vectors, remove that entire remaining fiber. For fixed A and fixed answer this charge occurs at most once, even though pruning may make new fibers thin. The total charged to A is at most |F₀|/2^(p+1). Summing over all A leaves at least half the bank. The process terminates since each operation removes at least one vector. Its stopping condition proves the simultaneous lower bound. In particular this is not a union bound on a separate collection of witnesses for each query.

To bound further answers, divide the lower bound for an A-fiber by the maximal size U^(m−a−d) of an extended fiber. Conversely d extra basis readings suffice; to obtain the stated sharp upper factor use that after fixing the coarse report, a cell is either identically zero or one of at most U positive values, and there is only one possible span probe. This proves both bounds.

## Consequences, including the power-of-two width

* Every whole row of positive depth j has rank m−j by its successive leftmost coefficients ±1. It kills constants while the span does not. Thus **even with total span fixed**, every depth j=1,…,m−1 has U^(m−j) exp(−O(m² log w)) or more distinct rows, simultaneously, including the apex. The earlier [unit-slope exchange](https://github.com/eliottcassidy2000/each-problem/commit/b02840f381124d5a6ba4fbe5e6e1ae45aeda61a4) was silent at m a power of two.
* At every width, one can select two **adjacent** source sites from the sign report alone and pin every other site and the span. The remaining apex slope has 2-adic valuation at most v₂(m). Indeed let c be the apex coefficient vector. Then c₀=±1, Σc_i=0. If all adjacent differences vanished mod 2^(v₂(m)+1), the sum would be congruent to m c₀, impossible. The nonzero slope and the simultaneous theorem give U exp(−O(m² log w)) or more actual apex values after every such pinning realized in F. At m=2^a, a≥1, all c_i are odd by the [Pascal projection](https://github.com/eliottcassidy2000/each-problem/commit/92310cef8816bb01fab87e449ebe05ae707f4fe0), so no span-preserving exchange has odd slope. Even then the worst guaranteed bit loss above is only log₂ m. There is no promise the pair is central.
* As a sharp query example, if the task is to recover a full depth-j row from exact cell reads, with the span and common report supplied, every valid deterministic decision tree needs at least m−j independent added readings on each path hit by F. Otherwise some target direction is outside the observed span and the path has at least two answers. Asking that row attains the bound if direct target reads are allowed. This is an exact-cell model, not the binary-query cost of certifying one predicate.

The general statement concerns one large subfamily and all its surviving fibers, not every prime window or every external report. It supplies no conclusion at the fixed prime-2 wall.
