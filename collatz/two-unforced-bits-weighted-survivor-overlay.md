# Two unforced bits: actual dyadic survivor weights matter

On the twelve deep dyadic classes in the [forced-prefix overlay](https://github.com/eliottcassidy2000/each-problem/commit/de6bb7ddededd229ee25a0bf745b7f207157b0cb), partition n=2^L t+B by t=i mod 4, i=0,1,2,3. Keep all native forward roots through L+2 and exactly the same reverse horizon 28. Read the older dyadic compiler's actual surviving mass on each child, including the second-even-seam gate, before charging new ternary address mass. This directly extends the [all-prefix baseline](https://github.com/eliottcassidy2000/math/commit/1c0f4c6783eff7abd6af996d1e1faa034eb78cb8); do not add overlapping marginal reductions.

## Replay and exact ledger

Use the BigInt inverse recurrence in the all-prefix baseline. For each child replace B by B+2^L i and the class modulus by 2^(L+2). For its forward root s with o odd steps, c as usual and y=(3^o n+c)/2^s, use the actual y mod 3 to skip roots with only a retracing predecessor. Compute the union at the parent through L and for the child through L+2, excluding n=2 mod 3 in each case. If a direct descent slope is <1, or a reverse cylinder is universal, the child union is 2*3^17 (all remaining ternary addresses). Subtract the parent count from each child.

For weights, keep the existing depth-D dyadic code with the documented replacements, and in its unresolved-leaf increment put weight(A,B,d) into bin ((B_leaf−B)/2^L) mod 4. This does not demand an independence assumption. Each unresolved leaf has split at least two parameter bits: before then the native step count is at most L+1, since its current coefficient has dyadic valuation L+d−h at split depth d and step h; it cannot stop at cap 100 or at dyadic depth D. Thus each weighted leaf lies in exactly one child. Sum bins to reproduce the exact unsplit bad2 for all 12 rows. In every row, the unfiltered mass unit is 2^(−m−v−D−2), with D=22 in the first two rows, 20 otherwise; extra address masses are in units of 3^(-18). CRT yields the exact dot product.

|m,v|dyadic weights i=0,1,2,3|new ternary addresses i=0,1,2,3|
|---|---|---|
|1,2|238122,0,71906,71906|81,190315117,81,569303|
|2,2|0,310606,133020,132860|190325638,0,20139,0|
|4,2|206420,104070,104070,28938|0,0,0,105381|
|5,2|140244,140348,249664,53384|0,0,0,2097|
|6,2|180982,180910,80516,291098|0,0,18422,0|
|2,4|28938,75052,0,28902|4293,0,190226366,0|
|7,2|115068,224668,224568,335028|0,0,0,0|
|3,4|53384,43546,0,96618|35490,0,190317700,0|
|4,4|80516,180776,18048,80614|0,0,57834,0|
|5,4|226096,118016,118016,33798|0,0,0,0|
|8,2|260712,146594,364948,258206|0,0,0,0|
|6,4|151078,151666,262052,59742|0,0,0,18422|

The largest-looking four child increments have weight zero: they are already excluded by dyadic descent or a dyadic-only native join. For example 59 mod 128 follows 1101100 with strict descent slope 81/128, while the i=3 child on (1,2), n=123 mod 128, has surviving extra mass.

The exact reduction is 5726674218192/(2^34*3^18) = 0.000000860399283256 of odd starts. From the all-prefix baseline, the new conditional residual upper bound is exactly
115784338505474274195191967341750542500017 / 16092817503733813947007961914233236647575552,
or under 0.719479 percent of odd starts. Potential least-counterexample profiles only, not a density of divergence or convergence.
