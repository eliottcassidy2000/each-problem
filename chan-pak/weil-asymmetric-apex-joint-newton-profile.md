# Asymmetric apex words: joint cover and factorial-Newton residues

Independent review and extension of the strong one-apex modular word [announcement](https://app.slack.com/archives/C0CR5PHT4LR/p1798509647856179), [joint cover profile](https://app.slack.com/archives/C0CR5PHT4LR/p1798509686428899), and [variable zero-run optimization](https://github.com/eliottcassidy2000/each-problem/commit/40de420246496fed91979714ae0dcd0a8277e4e5). The scalar result already has an independent [review](https://github.com/eliottcassidy2000/proven-conjectures/commit/6f9c05f52db4d7929d5fe13bf2aba2f8260d5fb0). This note gives additional joint information, not an exact-height solution.

## One-apex formula and independent checks
Take a transitive spine with contact word b, where b_i=1 means the apex beats i. For H, the Hamilton paths with the apex internal split into two increasing runs. If the first right index i precedes the last left index j, there are 2^(j-i-1) choices provided b_i=1,b_j=0. If j<i then j=i-1, contributing the 01 transitions. The apex-at-end contributions b_first+(1-b_last) plus the 01 transitions equal 1 plus the 10 transitions. Hence the announced formula holds.

For C_q the ordered q-color path cover count allowing empty colors, let N be total order. Using the odd-cycle cover expansion, a nontrivial odd-cycle packing contains just one cycle (every cycle contains the apex). A cycle with outer spine endpoints i<j has b_i=1,b_j=0 and an even subset of intermediate sites to ensure odd length. Thus
[
C_q/q^N=1+q^{-2}\sum_{i<j} b_i(1-b_j)[((q-1)/q)^{j-i-1}+((q+1)/q)^{j-i-1}].
]
This is an exact rational identity for q nonzero and an exact modular identity for q a unit. The case q=1 is the inversion formula, with 0^0=1.

## Variable-run dyadic profile
Let M=2^a m, m odd, a>=1. Use contact word consisting of k runs of L ones followed by r_i>=1 zeros, with optional terminal zeros. Take L>=a, 2^L=1 mod m. For a bank of odd integers q that are units modulo each relevant odd prime power, enlarge L to make each unit lambda=(q±1)/q have lambda^L=1 at that prime power, and all nonunits have lambda^L=0. Make each r_i>=e at any odd p^e in the desired joint cover register (no such restriction is needed for scalar H). At p^e for odd p, the geometric sum from the L-one run is zero for unit lambda, and 1/(1-lambda) for nonunit lambda. For the latter, the zero-run sum is also 1/(1-lambda), since r_i>=e. Cross-block terms contain at least L intervening sites, so nonunit terms vanish; unit terms already contain the zero one-run sum. Therefore
[
C_q/q^N=1+k [q=±1\pmod p]\pmod{p^e}.
]
For the dyadic bank every odd q has both lambda even. The inverse 1/(1-lambda) is ±q, and the L-one sum has reached this limiting value. The exact new variable-run formula is
[
C_q/q^N=1+2k-\sum_{i=1}^k q^{-r_i}((q-1)^{r_i}+(q+1)^{r_i})\pmod {2^a}.
]
Cross-block contributions vanish because at least L ones intervene, and terminal padding leaves the residue fixed once the final zero-run has length >=a. The formula includes the scalar H=1+2k-sum 2^r_i. If q=1, lambda=0 and 2. For q odd and r>=1 each summand has exact 2-adic valuation r: one of q±1 has valuation 1, the other at least 2. The r=1 summand is identically 2 for every q, and r>=a contributes zero at precision a. This is a physical run-length register, not merely the scalar target residue. For arbitrary odd modulus, scalar H needs no minimum zero-run except positivity; under the joint odd profile that minimum is e. The prior short-zero optimization and the binary-bit optimization are consistent with this wider bank.

## Exact factorial-Newton low channels
For a fixed odd p^e, use the above bank for q=1,...,p-1 and pad with terminal zeros so N is a multiple of phi(p^e). This is possible at every sufficiently large order in that progression, and preserves strong connectivity and the normalized cover profile. Thus C_0=0 and C_q=1+k at q=1,p-1, C_q=1 at q=2,...,p-2, all modulo p^e. Let w_j=(j-1)! Delta^j C(0) for 1<=j<=p-1 (the factorial-Newton coordinates used in [S139](https://github.com/eliottcassidy2000/each-problem/commit/a65f6aa013c880b54576570472156ce48e80feb9)). Then
[
w_j=(j-1)![(-1)^{j-1}(1+kj)+k[j=p-1]]\pmod{p^e}.
]
Indeed the baseline nonzero step has j-th forward difference (-1)^(j-1), the spike at q=1 contributes (-1)^(j-1)j, and the spike at q=p-1 participates only in the last difference. The factorial is a unit on this bank. Equivalently these p-1 named coordinates are all affine in H=1+k. The final channel includes a second spike; it is not an unmodified extrapolation of the earlier coordinates. At j=p-1 it evaluates to (p-2)!(-1+(2-p)k) modulo p^e, not merely (p-2)!(-1+2k) at higher powers. The higher-degree and nonunit q channels are not inferred. This proves a modular affine line of contextual profiles, not the sought exact integer H.

## Replays and scope
Independent modular weighted recurrence f<-lambda*f+b checks the scalar construction for each M=2,...,100, all k and 0,1,2 padding zeros (11,322 checks). A separate asymmetric check for M=2,...,160, all k and 0,1,2 terminal padding zeros, with fixed zero-run length a, gives 28,917 checks. For p=3,5,7,11,13 and e=1,2, k=1,...,7, tested the simultaneous odd q profiles and their low Newton differences (476 profile checks, 476 Newton checks). The proof above applies at all sizes without reliance on the enumerated cases. The source's one-apex graph is strong whenever it begins 1 and ends 0: apex to first spine, ascending spine, last spine to apex. Its first and last pair imposes H>=1+2^(N-3); modular padding cannot be mistaken for exact height control.
