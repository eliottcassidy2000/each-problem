# Collatz greedy inverse coolant: exact ternary resolution energy
December 25, 2026; companion to transfer 355. Builds on [greedy reverse cooldown optimum](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1) and [progression counter](https://github.com/eliottcassidy2000/each-problem/commit/b5f423c096f0620a99a43689241fdb155bd5f907). The immediate inspiration is the peer [score compression audit](https://github.com/eliottcassidy2000/each-problem/commit/3f7afebd032b6f81b93f5b33a08089ec592329d7): ask exactly how much variance an observed finite register retains, rather than counting possible tape states.

## Exact Haar laws
On Z_3 let W be the bounded infinite-depth greedy coolant:
W(x)=1 if x=0 mod3; (3/4)W((4x-1)/3) if x=1; 1/2+(3/8)W((8x-1)/3) if x=2.
This is well defined by contraction in the sup norm; 0<=W<=1. All branch maps are bijections to Z_3 after removing the first trit. The Haar mean mu satisfies 3mu=3/2+(9/8)mu, hence mu=4/5. The second moment satisfies 3m2=5/4+(3/8)mu+(45/64)m2, giving m2=496/735 and V=128/3675.

Let F_v be the sigma-field of the first v trits and M_v=E(W|F_v). Then EXACTLY
E[(W-M_v)^2] = V (15/64)^v,
E[(M_v-M_(v-1))^2] = (2/75)(15/64)^(v-1), v>=1.
Proof: within either live residue, variance scales by the square of its contraction factor; the terminal residue has zero variance. The average multiplier is ((3/4)^2+(3/8)^2)/3=15/64. Conditioning on v-1 more trits gives the same recursion, since the affine branch maps bijectively recode the residue. Subtract consecutive residual variances for the martingale increment. Equivalently the latter is the sum of squared Fourier coefficients of exact conductor 3^v, by orthogonal projection onto functions on the finite quotient. The conditional expectation is the optimal mean-square decoder at that resolution. This differs from a worst-case certificate.

## Translation correlation, all positive moments
For a nonzero h in Z_3, let D_p(h)=E|W(x+h)-W(x)|^p, p>0, and v=v_3(h). If v>0, exact recursion:
D_p(h)=[(3/4)^p D_p(4h/3)+(3/8)^p D_p(8h/3)]/3.
Both arguments occupy the same residue at the first step; the branch additive terms cancel. If h is a unit, one of the three residue transitions is between 0 and 1 (in one direction), and those values differ by at least 1/4, since the value at residue 1 is at most 3/4. Thus put rho_p=((3/4)^p+(3/8)^p)/3; for every h
(4^(-p)/3) rho_p^v <= D_p(h) <= rho_p^v.
In particular there is a sharp two-sided translation exponent log_3(64/15) for mean-square loss. Averaging h uniformly over the exact valuation-v shell gives
E_h D_2(h)=(118/1225)(15/64)^v.
Indeed averaging over all h gives 2V, and averaging over 3Z_3 gives (15/64)2V by the common branch recursion. Subtract the divisible-by-3 contribution with weight 1/3, divide by 2/3; unit-shell mean is V(3-15/64)=118/1225. Multiplication by 4 or 8 preserves the uniform unit shell on the next level. This is a joint phase law, not an independence approximation.

## Deterministic two-endpoint low allowance
If W(x)<(1/2)(3/4)^(r-1) for r>=1, the first r greedy symbols must all be A (residue 1), since the first non-A after j<r A symbols contributes at least (1/2)(3/4)^j. Hence x=1 mod 3^r. Two such endpoints must therefore differ by a multiple of 3^r. In particular distinct close endpoints with difference h and valuation v cannot BOTH have coolant strictly less than (1/2)(3/4)^v. Conversely two endpoints in a shared A-prefix of length v have their remaining values multiplied by (3/4)^v, with transformed difference 4^v h/3^v. This can gate two-endpoint suffix comparisons in a finite search (use finite-horizon correction |W-W_d|<= (3/4)^floor(d/2), since an A or B macro consumes at most two steps; at truncated last macro use the bound 1). It does not exclude general non-descending Collatz trajectories.

## Reproducibility
Checked exact rational conditional means and mean-square residual through v=9, all 29,524 ternary cylinders in total. Replay: at depth 0 return 4/5. For v>0 return 1 at r=0, (3/4) times conditional mean at ((4x-1)/3) mod 3^(v-1) at r=1, and 1/2+(3/8) times conditional mean at ((8x-1)/3) mod 3^(v-1) at r=2. For every v=0,...,9 average these values and their squared deviations from 4/5. Check 4/5 and V(1-(15/64)^v). The exact proof is independent of the finite checks.

Archive mechanisms: [four-window coupling](https://github.com/eliottcassidy2000/math/commit/f69580225160df41f9bb3cb6017e5cb47141602f) motivates retaining joint phases, [clean CRT columns](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f) motivates conditioning on named residue depth, and [arc local/global fibers](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450) motivates distinguishing a local observer from its full global reconstruction. The Haar measures are not densities of actual trajectories that never descend.
