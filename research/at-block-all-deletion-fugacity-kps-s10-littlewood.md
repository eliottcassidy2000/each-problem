# All-deletion law for the almost-transitive terminal block

Source: [KPS S10 / THM-4874](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4874-uniquely-hamiltonian-deletion-law-the-core-block-decides-hc-of-every-vertex-deletion-three-two-and-two-or-three-deletions.md). Its last part proves single-vertex deletion counts on every AT_m block. We extend to every subset of the block and simultaneous arbitrary chain deletions, giving a marked 3-variable trigger and exact thinning distribution. This does not extend the complete type<=5 classification to all types.

Let W=AT_m with m>=4, order 1,...,m, every arc increasing except m→1. A={m-1,m}. Use the source's ordered-chain and terminal-u construction, with N^-(u) intersect W=A, and prefix R having sole crossing u→l. Retain u,l, retain any nonempty subset S of W, and retain an arbitrary subset of the chain and arbitrary prefix subset R' containing l. Write h(S)=sum_{a in S intersect A} end_a(W[S]).

The cycle count on the retained tournament is exactly s_l(R') h(S). Indeed D' contains u and S, hence at least two vertices; the sole exit splits any spanning cycle into paths ending at u and starting at l. All non-exit cross arcs point into D', so every pair of paths closes. On D'−u, the retained chain is transitive and above W[S], forcing the chain in its unique order before the W[S] path. Thus h is independent of all chain deletions; for unchanged uniquely Hamiltonian prefix the multiplier is one. This proof requires no terminal-core completeness theorem.

## Sharp three-mark rule

For s=|S|>=1,

    h(S) = 1[S intersects A] - 1[S={1,m}]
           + 1[{1,m-1,m} subset S] 2^(s-3).

The final summand is defined as zero when its condition is false (including s<3).

Proof: If either 1 or m is absent, W[S] is transitive and its unique Hamilton path ends in A exactly when A survives. If both 1 and m survive and s>=3, every path ending at m must be increasing, and there is exactly one. A path ending at m-1 requires that vertex to survive. Such paths are precisely B,m,1,C where B,C partition the surviving inner labels, increase within each part, and m-1 belongs to C. Every choice of B among the other s−3 labels gives one; B may be empty. The case s=2 with S={1,m} is the sole reversed two-name arc, ending at 1, so it cancels the baseline. This proves the formula.

The entire nonlinear charge occupies a SINGLE rooted K3-like mark, {1,m-1,m}, rather than a law about generic cardinality alone. It behaves as a three-input AND gate on the survivor bitmap, with an independent exponential charge from unnamed middle vertices. Rule-90 Boolean parity and the integral charge retain different information; when three marks survive, the extra is odd exactly for s=3.

## Every fixed-size count

At s>=3 there are C(m-3,s-3) subsets with h=1+2^(s-3); C(m-2,s) with h=0; all remaining subsets have h=1. At s=2, 1 occurs 2m-4 times; at s=1 it occurs twice. Thus the complete original single-deletion law follows at s=m-1 (three subsets with h=1), but the all-deletion profile is stronger and distinguishes the exceptional reversed pair from an ordinary pair.

## Bernoulli deletion law and exact moments

Retain each vertex of W independently with probability q. Set h(empty)=0 as a censored block-empty read, NOT as the actual cycle count after deleting the whole block. With unchanged rooted prefix, for nonempty S this is an actual cycle count. The next formulas include the censored empty event:

    P(h>1)=q^3.
    P(h=1)=2q-q²-q^3-q²(1-q)^(m-2).
    E h=2q-q²-q²(1-q)^(m-2)+q³(1+q)^(m-3).
    E h²=2q-q²-q²(1-q)^(m-2)+2q³(1+q)^(m-3)+q³(1+3q)^(m-3).

Conditioned on h>1, the cycle count is exactly 1+2^Bin(m-3,q). No approximation or independence conjecture is required. The conditional law holds because the triggering vertices and middle bits are disjoint. For unequal survival probabilities q_i replace the baseline by q_(m-1)+q_m−q_(m-1)q_m, subtract q_1 q_m product_{i not in {1,m}}(1−q_i), and add q_1 q_(m-1) q_m product_{i not in {1,m-1,m}}(1+q_i) to the mean. The same substitution with 1+3q_i gives the second-moment last term. This is an exact generating-function readout for an arbitrary product deletion measure.

As m grows at fixed q in (0,1), mean and second moment are exponential at bases 1+q and 1+3q, but mass at a unique cycle tends to 2q−q²−q³. In fact relative variance grows at exponential rate log[(1+3q)/(1+q)^2]>0, a concrete warning against replacing retained marked cycles by their mean. The three marks are an indispensable persistent register, even while the unmarked block grows without bound.

## Controls and conceptual crosswalk

Exact directed-path subset DP tested all 32,741 nonempty subset masks across m=4..14. No discrepancies. At m6, s4 counts (h0,h1,h3)=(1,11,3); s5 counts (h1,h5)=(3,3); s3 counts (h0,h1,h2)=(4,15,1). At m4, s3 gives three unique-cycle and one two-cycle outcome. All checks use fixed physical names.

S195 ancestral ear transport and S194 merge product explain the unchanged chain as neutral; S193 marked stabilizer support explains why the three distinguished names survive statistical thinning. Our KPS S9 SCC factorization applies exactly to the chain→block decomposition. The all-bit gate also contrasts with peer Hadamard's support-multiplicity observer, and the earlier S203 connector-charge distinguishes physical valuation from a binary projection. No claim of general degree>=6 terminal-block classification or solution of the Fermat-prime problem.
