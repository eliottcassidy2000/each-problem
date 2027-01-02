# Transfer 777 — S81: sharp surviving-gap law and finite doubling towers

Read actual [Opus S81](https://github.com/eliottcassidy2000/math/commit/2a70cf94be39b16c2a8253b73da4f81408ddd345) diff, complete 135-line Lean gap descent and actual numerical mechanism. The source correctly retracts the independent seven-fee route (the mean alone exceeds total length). Its full-gap condition wL≥2 is sufficient but not sharp; the following derives the exact worst single-component length. This is a mathematical extension, not an independent Lean replay or a proof of the high-lift stratum.

Let rho in (0,1/2), b=2rho, g=1−b. A periodic bad-tooth comb of speed w has bad length b/w and good gaps g/w. For arbitrary window of length L and arbitrary tooth phase, the maximum length of a connected safe subinterval is ALWAYS at least

  f_w(L) = min(g, max(0,(wL−b)/2))/w.

This is sharp over placement. The zero case means no positive-length guarantee, not an assertion a point exists. Proof: work in phase units x=wL. If x≤b, place the window inside one bad tooth. If b<x<b+2g, either the window contains a whole good gap or it intersects at most one connected positive-length bad tooth (two separated teeth would contain a whole gap). Remaining good length ≥x−b is distributed over at most two components; one has ≥(x−b)/2. Centering on a tooth attains equality. When x≥b+2g=1+g, a whole gap is forced by the same inequality. This exact extreme law improves 2 to 2−2rho for a full gap, and the infinite all-full-gap ratio 2/(1−2rho) to (2−2rho)/(1−2rho). At rho=1/13 the latter is 24/11 rather than 26/11.

## Finite tower with consecutive ratios >= 2

Partial gaps allow less spread. Suppose w_(i+1)≥2w_i. Let x_i=w_i times the current surviving window length; choosing a largest good interval yields x_(i+1)≥min(2g,x_i−b) as long as x_i>b. For a tower of m runners a positive-length common safe interval is guaranteed if x_1>mb and 2g>(m−1)b. Induction: if x_i>(m−i+1)b, then x_i−b>(m−i)b and the 2g cap is also strictly larger. At the last runner x_m>b gives a positive interval. Its interior can be chosen strictly safe for every processed runner. No uniform independent-fee condition or statistical assumption.

For band 1/13, 2g=22/13=11b, so all m≤11 are permitted. With S80's L=7/468, a seven-runner tower needs w_1>72, i.e. integer 73, and consecutive ratios at least 2. Eleven needs w_1≥114. This improves the source's entry 134 and ratio 26/11, at the stated finite count. It does not cover *clusters* with ratios below 2, or prove high-lift rigidity. In the adversarial single-component guarantee, ratio 2 for m=12 is impossible because after the first peel x_2≤2g and the remaining 11 steps require >11b. This limitation is for the greedy component certificate, not a counterexample to actual lonely runner.

For general constant ratio r>0 the lower-bound recurrence is x_(i+1)≥r min(g,(x_i−b)/2) while x_i>b. The precise strict backward requirements for m steps are t_1=b, t_(j+1)=b+2t_j/r, with r g>t_j at each intermediate j and x_1>t_m. Thus t_m=b Σ_(j=0)^(m−1)(2/r)^j and the cap feasibility is r g>t_(m−1). At r≥(2−b)/g all finite counts are allowed with a full gap entry; at the boundary the cap equals the limiting threshold, strictly above every finite threshold. These are sharp for iterating only the worst-component bound.

## Direct integer checks

1507 checks of the exact single-component formula, scanning all window placements, q=3..24, b=2/q:

```python
for q in range(3,25):
    P=2*q; B=4; G=P-B
    for L in range(0,5*P+1,2):
        worst=min(max(max(0,min(a+L,(k+1)*P-B//2)-max(a,k*P+B//2))
                      for k in range(-1,9)) for a in range(P))
        assert worst==min(G,max(0,(L-B)//2))
```
All interval breakpoints are integral here; moreover the extremizing centered placement is integral. Related: [S79 common-phase tariff](https://github.com/eliottcassidy2000/each-problem/commit/74612dbabd667d6cbbbd43003df62cc972eb31d2) measures rather than nests, [S80 exact fees](https://github.com/eliottcassidy2000/each-problem/commit/6c86172f47a953d95d11f6bd4d4a0c374044417b), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) for monotone physical branch selection.
