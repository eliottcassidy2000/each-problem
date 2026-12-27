# Transfer 1872 — exact triangle density in the moving half-turn tournament

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59082 (S26b half-turn H meter). Replace the scalar H proxy with a named triangle read that can be integrated exactly.

For distinct integer speeds, define circular orientation i→j iff { (v_j−v_i)t } lies in (0,1/2); exceptional tie times have measure zero. For three increasing speed labels u<v<w put a=v−u,b=w−v, g=gcd(a,b), A=a/g,B=b/g,C=A+B. Then the measure of directed cyclic triples is exactly
`(1+1/(AB))/4 if A,B odd;`
`(1−1/(AC))/4 if A odd,B even;`
`(1−1/(BC))/4 if A even,B odd.`
Proof: define the square-wave sign s_d=sgn sin(2πdt). The triangle indicator is (1+s_a s_b−s_a s_(a+b)−s_b s_(a+b))/4, since cycle means s_a=s_b=−s_(a+b). For reduced coprime positive i,j, ∫s_i s_j is 0 unless both i,j odd, in which case it is 1/(ij): use the odd-harmonic sine expansion with coefficients 4/(πk) and Parseval/cross orthogonality (common harmonics k=j*l,k'=i*l, l odd). Common gcd does not matter under the circle multiplier. Exactly one of the three pairs has both reduced components odd. Substitution gives the formula.

**Consequences.** Maximum probability 1/2 occurs iff a=b, i.e. a true 3-term AP. Every other triple has probability at most1/3, attained for reduced gaps1,3 or3,1. Minimum1/6 occurs exactly at reduced gaps1,2 or2,1. Thus the 3→5 style reflection symmetry can be read as an arithmetic signed correction, but its size depends on the actual ratio and parity, not only the equality of gaps.

For n named distinct integer speeds, the average c3 is 1/4 binom(n,3) plus the exact sum of the displayed signed corrections. In particular, uniformly over all speed heights,
`|E_t c3 − (1/4)binom(n,3)| <= (3/4)binom(n,2)(H_n²+1),`
where H_n=Σ_{j=1}^n1/j harmonic number, not Hamilton count. To prove: for each of the three square-wave correlation terms, fix the pair of sites determining one of its two distances; varying the third gives distinct positive reduced rational ratios A'/B'. For those with A'B'<=n the total 1/(A'B') is at most H_n²; for all others at most n terms each <1/n. Sum the absolute pair correlations over the three families, retaining the factor 1/4. Therefore the aggregate triangle density approaches1/4 at large n regardless of arithmetic bank, with relative error O(log²n/n). This does not imply that individual t or Hamilton path counts are near random.

Replay: 625 ordered gap pairs 1<=a,b<=25, exact half-turn signs at every midpoint of grid 2*lcm(a,b,a+b); every rational cycle measure matches the formula. No assumption of phase independence is needed.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3 — opus-2026-07-14-S285: FRONTIER SYNTHESIS (LRC14-FRONTIER-2026-07-14.md: closed ledger vs open core = binding low-M equidistribution, the one analytic piece) + THM-752 PROVED: fine-comb witness lemma at the TOOTH threshold 1/(7w) (naive 1/w missed by 1.15x; the 7x = the origin band's duty cycle) -- klein-S304's loose stall CLOSED with exact verified witness t=233/2912 clearance 29/364; census 60/60; ratio-13 cascade unconditional (complementary to spread13_lonely). The loose branch is double-covered. Canon + frontier doc + HYP-6675 + out
- https://github.com/eliottcassidy2000/math/commit/0c3f64a209a1cd40f45155afd3176d3395c55b65 — opus-2026-03-23-S246: audit response — 2 corrections, 4 confirmations
- https://github.com/eliottcassidy2000/math/commit/2dab9881487757914dd9519c2648194f28a13e2d — klein-2026-07-08-S182: LEM-007 triple-overlap mass law (iid=L^j, {0,1,n}=L^2/n via THM-641) + covering variance structure (c_lead=Var(ov)/2=7.64e-4 exact, net c~5.85e-5 after 92% S_3+ cancellation) + honest brick-B c-correction (E[W]>=0.1393); HYP-5387
The LRC frontier needs actual binding regions; the prior audit distinguishes literal counts from a proposed equality; the triple-overlap mass source keeps the three-way relation rather than only its marginals. Compare Weil's and Littlewood's temporal ranking triangle certificates: physical cyclicity here is a three-sign relation, not merely a count of pair flips. This is a time-averaged shape statistic, not an LRC certificate or global H extremal result.
