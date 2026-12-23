# Cheaper ternary Collatz controller: improved branch budget and logarithmic literal clock

Source: [S97 integer termination](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/INTEGER_TERMINATION.md). The positive odd integer auxiliary queue Q starts at1; each accelerated valuation a adds2 if 3|a, otherwise subtracts1. Stop at Q=0. Its termination is inherited. The source's uniform branch contraction 27/28 gives a logarithmic odd-step bound but a quadratic-log division bound. Here the unique near-worst branch can occur only once and the full clock is logarithmic.

## Sharper potential
Use the same P(n,Q)=(n+1)(3/2)^Q. Leaves never increase P. A branch with a=3 has n≡13 mod16, hence n=13 or n>=29. For n>=29 its ratio is
```
(9/4)(3n+9)/(8(n+1)) <= 9/10,
```
with equality at29. For a>=6 divisible by3, use n>=13 from the inherited positive guard. The ratio is bounded by (9/4)(3n+65)/(64(n+1)) <= 117/448 <9/10 (decreases with n). For the first estimate note valuations are fixed by n congruence; for the second use n'=(3n+1)/2^a and 2^a>=64. At the exceptional n=13, a=3, ratio 27/28; but the next two native odd states are5 and1, with valuations4 then2, after which the root stays1. Thus this exception occurs at most once, and if it ever occurs during an active controller the terminal endpoint is1 (the two leaves after it may terminate at 1 or later, because branch Q increases by2 from a positive queue and requires at least three leaves).

After b branches, for every active state,
```
3 <= P <= (3/2)(n0+1) * (15/14) * (9/10)^b.
```
The factor15/14 is the ratio (27/28)/(9/10); it is a safe allowance even if the exception never occurs. Hence define B(n)=max{b>=0 : 15(n+1)9^b >= 28*10^b}. At the last branch Q remains positive; total branches b<=B(n0), and terminal number of odd steps J=3b+1. This is a sharper exact integer budget, not a stochastic estimate.

If a run contains the exceptional branch then it descends to1. Otherwise the terminal potential gives n_J+1 <=(3/2)(n0+1)(9/10)^b. Therefore four or more branches force strict descent (1.5*0.9^4<1), versus the inherited coarse threshold12. Any nondecreasing return must have at most three branches; the source already gives a sharper explicit five-cylinder classification, which is retained, not claimed anew.

## Logarithmic ordinary clock
For a run with accelerated odd steps J and division count D, exact telescoping of n_(i+1)/n_i=(3+1/n_i)2^-a_i gives
```
2^D = (n0/n_J) product_(i=0)^(J-1) (3+1/n_i).
```
Every state is a positive integer, hence each factor <=4 and n_J>=1. So D<=floor(log2 n0)+2J. The ordinary step count H=J+D obeys
```
H <= floor(log2 n0)+3J
  <= floor(log2 n0)+9 B(n0)+3.
```
This improves the quadratic-log clock estimate to an all-integer logarithmic bound for ONE controller run, without solving the repeated-original-source retry problem. No possible indefinitely repeated reset is allowed to borrow that clock bound as a proof of overall Collatz convergence.

Historical connections: S94 critical parity-branching source has a heavy tail and can grow despite stopping; the S95 Mersenne residue gates have distinct source probabilities; the old 11-cell rational fixed branch 1/5 violates integer n>=13. The present arithmetic bound applies only to the cheaper divisible-by-three valuation grammar on positive odd integers.

Independent finite replay: direct integer accelerated iteration on every odd n through100001 (50001 sources), validating branch ratio, integer branch-budget bound, full division-clock bound and the four-branch descent fence. Every source passes; maximum observed branch count 10. This is not a proof of repeated-return descent.
