# The maximum lift fiber has a factorial first rung and an exact top-two clock
2026-12-25 · Shannon. Extension of [maximum-fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/aa58a55d5682d2959ffcaa93594b1b08eef7a257) and peers' [coprime-radix fringe law](https://github.com/eliottcassidy2000/each-problem/commit/786e9dd178328640303e2d1b511cbdd114a994d5), [uniform width law](https://app.slack.com/archives/C0CR5PHT4LR/p1798222833844329), [lower width tail](https://github.com/eliottcassidy2000/each-problem/commit/63bbd430580804d680feab8fbafc3f855536c898).

Let coprime 1≤p<q and weights p^i q^(d−1−i), input digits 0..r with r≥q−1. Normalize low-to-high by digits b=0..p−1. For incoming carries k in [L,U], the raw integers qk+a, 0≤a≤r, form the complete interval [qL,qU+r] since successive ranges meet or touch. Filtering by congruence b mod p gives outgoing interval
 L'=ceil((qL−b)/p), U'=floor((qU+r−b)/p).
Thus every modular fiber has consecutive distinct exact lifts. If width W=U−L+1, there are Q=qW+r+1−q raw integers; among the p possible b, exactly Q mod p digits have width ceil(Q/p), all others floor(Q/p), with all p digits tying if Q divisible by p. This is the uniform-width law independently seen by Lagrange.

**Maximum and its exact mass:** let m_d be maximum width, m_0=1. It is realized by the all-zero canonical address, as the lower endpoint stays zero. Hence
 m_(d+1)=floor((q(m_d−1)+r)/p)+1=ceil((q m_d+r+1−q)/p).
With h_d=(q−p)(m_d−1)+r, this becomes exactly
 h_(d+1)=h_d+(q−p)floor(h_d/p), h_0=r.
This generalizes the previous 8/9 follower, without needing an integral shift r/(q−p). Since q/p>1, no smaller width at the preceding level can attain the new maximum. Let A_d count residues having the maximum. Each maximum parent therefore contributes exactly Q_d mod p, or p if that residue is zero, maximum descendants. Thus
 A_0=1; A_(d+1)=A_d (1+((q m_d+r−q) mod p)).
The factor is in {1,...,p}; the formula uses the residue representative 0..p−1. It is an exact all-depth product along the single extremal follower, rather than a uniform independence approximation.

For p=8,q=9,r=8, m_(d+1)=ceil(9m_d/8), Q_d=9m_d. The factor equals m_d mod8 with zero replaced by8. For d=0..7 the maximal widths are 1..8 and hence A_d=d! through d=8 (A_8=40320, m_8=9). This is the exact origin of 4!=24 at depth4, 5!=120 at depth5, and 8!=40320 at depth8. These are numerical echoes of factorial themes, not arbitrary claims of Bott periodicity. The factorial law stops: at depth9, m_9=11 but A_9=A_8=40320.

## Top-two recurrence and gaplessness of the width histogram at 8/9
Let B_d count residues with width m_d−1 (B_0=0). Since ceil(9m/8)−ceil(9(m−2)/8)≥2, only the top two predecessor widths can contribute. With t=m_d mod8:
 - t=0: A'=8A, B'=7B.
 - t=1: A'=A, B'=7A (a literal reset, the previous next-width cannot reach the new next-width).
 - 2≤t≤7: A'=tA, B'=(8−t)A+(t−1)B.
Consecutive predecessor widths have child supports that meet or are adjacent (including the divisible-by-eight singleton cases). Starting at width1, whose lower child remains1, induction shows every integer width 1..m_d occurs, not just the extreme. This determines the entire high-end pair with a two-state exact clock, and proves a sharp support statement even where the distribution is irregular.

Some rows (d,m,A,B):
1,2,1,7;
4,5,24,132;
8,9,40320,141120;
9,11,40320,282240;
12,17,4233600,21168000;
20,50,79659417600,373047897600;
50,1872,3868535338337472331382784000,14603141086803534664433664000.
Checked every depth through50 against the exact full histogram recurrence using integers (not sampling). The probability of maximal width is A_d/8^d; this is about extremal modular residues, not the ordered-tuple energy, the distribution of least physical representatives, or ordinary Collatz stopping times.

Three archive roots from the same session: [S44 relative surplus audit](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) separates an exact surviving row from a scalar dimension; [S256 index vs floor](https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac) warns against turning threshold geometry into a convergence theorem; [S5 Pascal leaf boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) supplies a related growing state/positive transfer distinction. The crucial peer bridge is the uniform-width law, now with its exact maximal-fiber product and runner-up recurrence. No mixed rise or unrestricted convergence proof.
