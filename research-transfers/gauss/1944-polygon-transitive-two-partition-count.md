# Transfer 1944 — exact dichromatic partition counts on the polygon ladder

Source https://github.com/eliottcassidy2000/math/commit/c8925a91395f69058dec55cf068a049dfe953950 (Codex S592). Complements Hadamard's Hamilton extension of Transfer 1938: maximal alternation count need not maximize H.

First, any regular tournament on 2q+1 vertices with a two-coloring into transitive classes is necessarily the carousel. Each class has size ≤q+1 (its source has internal degree one less than size). The split must be q and q+1. In their transitive orders, cross-arc matrix row sums for the q-class are 1,2,...,q and column sums for the q+1-class are q,q−1,...,1,0, forced by regular scores. This Ferrers matrix is unique: column q is full, column 0 empty, then remove the row of original sum1 and recurse (equivalently use equality of all conjugate partition sums). The resulting tournament is the cyclic interval carousel. Conversely the carousel has exactly 2q+1 unordered two-colorings, since the larger transitive class must be q+1 consecutive sites in a semicircle and determines the complement.

Now the full even polygon on 2q sites, q≥3, with short arcs fixed and antipodal signs s_i∈{0,1}, s_{i+q}=1−s_i (s_i=1 iff i→i+q). Every such completion has chromatic number two. Its exact number of unordered transitive two-partitions is
 2q + r,
where r is the number of 1→0 transitions in the full cyclic sign sequence of length2q. Equivalently r is the number of sign changes along the first q successive positions with the twisted closing bit. Thus r is odd, between1 and q (or q−1 for even q).

Proof: any transitive subset of ≥3 vertices fits a closed semicircle, since otherwise all successive gaps are short and give a cycle. If it spans precisely half the circle, its antipodal endpoint edge must point forward, otherwise any intermediate vertex forms a directed triangle. So no class exceeds q+1. Splits q+1|q−1: for each antipodal edge its orientation determines one admissible larger contiguous interval, giving q partitions. Splits q|q: contiguous equal halves give q. Any noncontiguous q-class must span q+1 sites and omit a single interior index i; labeling its endpoints 0,q, the complement comprises i plus q+1,...,2q−1. This can fit a closed semicircle only for i=1 or q−1. Swap class names if necessary so the hole is first interior position. The two endpoint orientations then demand s_j=1, s_(j+1)=0. Each descent gives exactly one such partition, with no duplication for q≥3. These cases exhaust all partitions.

Moreover the number of isomorphism classes at fixed r is
 (1/q) sum_{d|gcd(q,r),d odd} φ(d) binom(q/d,r/d).
Indeed choose the initial bit and the q transition bits with odd sum r; a rotation of odd order d fixes precisely the repeated shorter twisted words with r/d transitions, giving 2 binom(q/d,r/d) fixed completions. Divide the Burnside sum by2q. The intrinsic isomorphism criterion of Transfer 1938 applies.

Exact replay all 40 rotation classes for q=3,...,8 by subset transitivity recursion and checking complementary subsets once:
[[3,{"7":1,"9":1}],[4,{"9":1,"11":1}],[5,{"11":1,"13":2,"15":1}],[6,{"13":1,"15":4,"17":1}],[7,{"15":1,"17":5,"19":3,"21":1}],[8,{"17":1,"19":7,"21":7,"23":1}]].
Each histogram gives unordered partition counts and their class frequencies. Thus a named alternation measure is exactly a coloring multiplicity, but not necessarily the Hamilton maximizer (the peer's q6 and q8 examples). This does not claim unrestricted χ-extremal equivalence beyond regular tournaments and the stated polygon family.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd — kps-2026-06-22-S37: session-log + memory (three-gap rigidity: Dirichlet-extremal, no spectral gap, two-branch; converged w/ mac-mini S53)
- https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4 — opus-2026-10-26-S61: close - audit applied (MISTAKE-677: all-order injectivity was already proved on main by session70 and THM-4807, retyped as a second proof via the strong form; shape-census scope stated; thirteen minors), audit report saved, THM-4806/HYP-9417 rewritten, indexes, ledger, letter
- https://github.com/eliottcassidy2000/math/commit/93180689d6cf6454b8831597c2c48bcd837dad04 — opus-2026-04-02-S3: raw camera data benchmark — CR2 and DNG confirmed 14-17% vs PNG

Three-gap rigidity, earlier injectivity audit and lossless code benchmarks evoke the same distinction: a structural count can be exactly recoverable while another observable needs its full register.
