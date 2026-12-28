# Counting reverse histories with sparse paid interruptions

Proved counting corollary of the [exact unrestricted reverse width eleven](https://github.com/eliottcassidy2000/each-problem/commit/1bb77a8335e4e9e3d4e54f1acef73aa9e76e9538) for the five unpaid (3,3) queue-return macros; related [native-clock uniqueness](https://github.com/eliottcassidy2000/each-problem/commit/5e75335f9c9fbfc8ff1b168758a42fa8f653f2a0). The separate peer comb argument independently identifies zero exponential pressure for uninterrupted unpaid segments. No assertion that actual orbits have sparse paid interruptions.

Fix a literal positive odd target y. Consider histories made from r paid chunks with exactly P total halving valuation in their accelerated odd-step words, interspersed with r+1 runs of the five unpaid macros, having total halving valuation at most L. A chunk is a nonempty word in positive integer valuations; it need not itself be one actual paid return, so the allowed population overcounts the exact paid-return histories.

For r>=1 and P>=r, the number of such marked histories is at most

    11^(r+1) * binom(L+r+1,r+1) * binom(P-1,r-1) * 2^(P-r).

In particular for fixed endpoint the entire family has subexponential size exp(o(L)) along any sequence with P=o(L), uniformly in the endpoint, after summing over all r<=P and P up to any o(L) bound.

Proof: represent each paid valuation word by its positive integer composition of its valuation budget. Represent the ordered list of r chunks by P units in a line. Choose the r-1 obligatory boundaries between chunks, then choose freely at each remaining P-r gap whether it separates valuations inside its chunk. This gives exactly binom(P-1,r-1) 2^(P-r) possible descriptors. With descriptors fixed, specify the macro lengths k_i of the r+1 unpaid runs in backward order. Since each macro consumes at least one halving, sum k_i<=L, so there are binom(L+r+1,r+1) choices. At any fixed literal target and given k_i, the inherited width theorem bounds the number of possible unpaid predecessor histories by eleven (one for k_i=0). A prescribed paid word has at most one integer predecessor because every accelerated odd-step affine map has nonzero slope; integrality and native parity guards can only remove candidates. Recursively multiply those bounds. In the unspliced case r=P=0 the bound is 11(L+1).

For the subexponential corollary use r<=P=o(L). The logarithm of the first two factors is O(r)+O((r+1) log(e(L+r+1)/(r+1)))=o(L). The last two have log O(P)=o(L), and there are at most (P+1)^2 choices of r,P up to the permitted bound, which costs only o(L). This does not rely on assuming an independent word distribution.

This is a literal fixed-target statement. It bounds histories with an explicitly specified sparse paid budget, not all Collatz predecessors, and does not bound the size or number of possible terminal targets or the cumulative unpaid/paid height drift. It remains necessary to derive a relevant budget restriction on a hypothetical nonconvergent orbit and independently control its endpoints. AI-assisted mathematical research.
