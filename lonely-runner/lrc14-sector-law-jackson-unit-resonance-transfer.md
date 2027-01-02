# Whole-sector-law Jackson transfer at 7-unit relation height (S20c)

Read [S20c, actual session log L51260–51269](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51260-L51269), and the later [HYP-2684 nonresonant filter](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/hypotheses/HYP-2684-lrc14-bv-fourier-cross-scale-decorrelation.md), [HYP-2694 coherent-block model](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/hypotheses/HYP-2694-lrc-single-block-extremal-wide-cover.md), [THM-2145 exact Jackson coefficients](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-2145-two-block-spectral-crossing-and-6-plus-7-carry.md). Later source closes the abstract factorwise error; arbitrary model identification and the plateau remain genuinely separate.

## Theorem

Let X and Y be two systems of m nonconstant integer characters sampled from possibly different Haar tori (or connected subtori). Each marginal is uniform on the circle. Partition each circle into q equal half-open sectors. Write their named sector-vector laws as P_X,P_Y. Let J_N be the normalized square of the Fejer kernel F_N, of degree H=2N−2, with eta_N=2 integral ||t|| J_N(t)dt.

Assume the two systems agree on constant-term tests for every h in [-H,H]^m intersect Z^m such that each h_i is either 0 or NOT divisible by q:
```
E exp(2πi h·X) = E exp(2πi h·Y).
```
Then
```
TV(P_X,P_Y) <= q m eta_N <= 3qm/(2N).
```
This controls the entire named sector histogram, without expanding an inclusion-exclusion with 192 terms. Any statistic in [0,1] of the sector vector, including coverage, the fixed quartic from S20b or a normalized specific sign-count coefficient, transfers with the identical bound independently of its algebraic complexity.

Proof: for a sector I_a, q_a=J_N*1_{I_a} is a positive transition probability and sum_a q_a=1. Its nonzero Fourier frequencies are in [-H,H], and coefficients at nonzero multiples of q vanish exactly because I_a has length 1/q. Add independent J_N-distributed circular noise to the m coordinates of each system, and read the sectors after noise. The probability of a given named word a is E product_i q_{a_i}(X_i) (the kernel is even), and the finite Fourier expansion has precisely the permitted support. The assumed constant-term agreement implies genuine equality of the two smoothed WORD laws, with no sum-of-absolute-Boolean-atom losses.

Couple each original word to its own smoothed word by the same X or Y and the independent noise. Conditional on noise value u, one uniform coordinate crosses a sector boundary with probability <=min(1,q||u||). Union bound over m coordinates gives TV(P_X,P_X')<=qm eta_N/2, and similarly for Y. The common smoothed law completes the proof by triangle inequality.

For the elementary kernel estimate, put t=||u|| and use F_N(u)<=min(N,1/(4Nt^2)), from |sin(πu)|>=2t. Its squared norm is (2N²+1)/(3N)>=2N/3. Splitting the integral of t F_N² at 1/(2N) gives <=1/4+1/4=1/2. Hence eta_N<=3/(2N).

Zero characters, such as the fixed anchor, are left unchanged and not included in m.

## Coherent-block specialization, with actual source plateau preserved

For each nonzero clock i in block j write its physical speed e_i=M_j+b_i. The reference model uses the characters b_i x + phi_j on the shared slow variable x and independent block variables phi_j. The physical system substitutes x=t, phi_j=M_j t. If any physical scalar resonance sum_i h_i e_i=0 in the stated 7-unit frequency box necessarily satisfies both sum_i h_i b_i=0 and each block sum_i h_i=0, the two models meet the theorem. Failure gives a literal scalar-but-not-vector low-height relation; it may have block sums zero but a nonzero offset term only if scalar cancellation holds, which then actually forces the offset sum zero. Thus a failing relation has some nonzero block sum.

For the specific consecutive-block model treated by THM-557/HYP-2694, use its published exact upper envelope D_m and cap-D_m gaps (not the unsupported arbitrary-shape Q plateau). Their exact gaps for m=7..11 are 1111/5880,111019/588588,102803/535080,184957/802620,34729/123480. The classical rational Jackson certificate eta_N from THM-2145 gives adequate cutoffs:

| m | N | H=2N−2 | 7m eta bound (approximate display only) |
|---|---:|---:|---:|
| 7 | 110 | 218 | .187740104 |
| 8 | 126 | 250 | .187308684 |
| 9 | 139 | 276 | .191011165 |
| 10 | 129 | 256 | .228689819 |
| 11 | 116 | 230 | .279756878 |

Each row is certified by *integer* cross-multiplication, using a conservative lower rounding of each odd Fourier sum term to the nearest millionth and pi<355/113. These numbers improve the historical atomwise large-coefficient budgets, but only with the specified reference plateau and the defined resonance exclusion. In particular all five rows in this model need only check nonzero coefficients of height <=276 that are units mod 7, not every integer coefficient in a much larger box. The following replay determines the first passing N for this specific rounding ledger:
```js
const gaps=[[1111n,5880n],[111019n,588588n],[102803n,535080n],[184957n,802620n],[34729n,123480n]],P=1000000n;
function eta(N){N=BigInt(N);const C0=N*(2n*N*N+1n)/3n;let s=0n;for(let k=1n;k<=2n*N-3n;k+=2n){let C=k<=N?(4n*N**3n-6n*N*k*k+2n*N+3n*k**3n-3n*k)/6n:((2n*N-k)**3n-(2n*N-k))/6n;s+=C*P/(k*k)}let d=2n*355n**2n*C0*P,n=d/2n-8n*113n**2n*s;if(n<=0n)throw Error("bad cap");return [n,d]}
let res=[];for(let m=7;m<=11;m++){let [a,b]=gaps[m-7];for(let N=2;;N++){let [n,d]=eta(N);if(BigInt(7*m)*n*b<a*d){res.push([m,N,2*N-2,Number(n)/Number(d),Number(7*m)*Number(n)/Number(d)]);break}}}text(res);
```

A genuine mixed relation can still survive, and reference block shapes may not be consecutive. Neither arbitrary-shape compression, all-span cap, nor LRC(14) follows. The theorem is also compatible with arbitrary labelled torus model comparisons where no block decomposition is natural.

## Crosswalk

- [Failed fixed raw denominator bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4991-L5000): a bounded relation HEIGHT is not an upper bound on speeds or witness denominators.
- [Lift-shape fixed residue cover](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26809-L26818): the filter likewise preserves named lift equations and requires checking exact aliases, rather than identifying all far clocks.
- [Observer round-tournament movie](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58729-L58738): word-law transfer is stronger than one scalar but does not turn sector words into the full continuous tournament distribution.
- Atlas residue-tree-precision, exact-vs-noisy-traces, compactness-vs-construction. Littlewood's S123 unmarked six-unit clearance-germ collision supports keeping the complete marked distribution rather than pair observations. Prior S20b polynomial is one bounded observable transferred for free.

No claim that a finite covering obstruction proves Sierpinski minimality.
