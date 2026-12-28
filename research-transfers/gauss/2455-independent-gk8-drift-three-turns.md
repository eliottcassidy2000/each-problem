# Transfer 2455 — at most three turns of the independent gK8 smoothing drift

Source: https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70 (KPS S31c, far-element L_y drift and unresolved physical decorrelation). Exact theorem for the abstract independent sector-addition model, not its deterministic realization.

Let initial missing count N∈{0,...,6} have factorial moments S_j=E binom(N,j). Add r independent uniform draws in seven sectors. Each given j-subset of missing sectors survives a draw with probability 1−j/7. Thus S_j(r)=S_j(0)(1−j/7)^r. The normalized gK8 moment functional is
```
G(r)=1−S1(6/7)^r+S2(5/7)^r−(9/10)S3(4/7)^r+(3/5)S4(3/7)^r.
```
Its first difference multiplied by 7 is
```
F(r)=S1(6/7)^r−2S2(5/7)^r+(27/10)S3(4/7)^r−(12/5)S4(3/7)^r.
```
For real r, a nonzero sum of d exponentials with distinct positive bases has at most d−1 distinct zeros: divide by one exponential, differentiate, apply induction and Rolle's theorem. Therefore integer drift, ignoring zeros, has at most three sign changes, even for arbitrary mixtures. Eventual sign is positive if S1>0 as the slowest term dominates; N=0 almost surely gives identically zero. The maximum of three changes is attained already at deterministic N=6: signs at r=0,...,6 are --++--+, by exact substitution. No additional sign change can occur by the zero count.

For completeness pure initial t=1,...,6 has respective exact signs through r=6:
```
1 +++++++
2 0++++++
3 --+++++
4 +0--+++
5 0++--++
6 --++--+
```
Each verified by rational arithmetic. For t=1,2 positivity thereafter is explicit; t=3 has at most two zeros and a positive tail, so no two new sign changes; t=4,5 already have at least two changes plus eventual positivity (in t4 also integer zero), excluding later negative sign; t=6 already three. Thus by convexity G(r+1)>G(r) for integer r≥6 for every nontrivial initial law, and 6 is sharp. This refines the prior eventual monotonicity result by identifying the maximum possible number of alternating windows. It also gives a counterexample to monotone downward smoothing even with literal iid additions; an observed far drop must be scoped to the first insertion and relevant base.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9071432b353cc1a2dc6e34fa556aaa37eea859d3 — boxeph-2026-07-16-S43: close-out -- band audit closed via the uniform v*-cap (78.9 absolute; band remainder = one finite box w <= 79, pre-tiled) + HYP-7100
- https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe — oracle-2026-05-11-S1: SF operation, #SCSF(n)=#SC(n-2) identity, Paley non-SF proof
- https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1 — oracle-2026-05-21-S1: session close-out
Peer bridge: the random feedback ratio's Hermite cancellation isolates the lowest surviving mode, while independent additions here have four distinct decay modes. https://github.com/eliottcassidy2000/each-problem/commit/1aeb77ba46d711f09fe1233482bdc09c57146e38 .
