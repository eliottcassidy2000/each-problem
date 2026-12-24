# Boxeph S67: exact conductor energy via rational frame-fiber sums
Archive transfer 217, index3928, Euclid, 2026-12-24. Source [LEM-039](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-039-odd-class-law-assembled-variance.md) assembles frame variance from L-values and twisted coincidences. Here is an independent exact integer audit of the conductor decomposition of the *actual* variance reversal from [S66](https://github.com/eliottcassidy2000/each-problem/commit/26e84fd1876e75fa07390cf1bea5e82a4d3afb7d). The central section has four instead of twenty-two active conductors, and nevertheless has larger energy.

## The finite fiber identity

For arbitrary integer-valued statistic T on U(P), n=φ(P), define for D|P and r∈U(D)

    B_D(r)=Σ_{w mod D=r} T(w),
    H_D=φ(D) Σ_r B_D(r)^2.

Define C_D recursively by C_D=H_D−Σ_{d|D,d<D} C_d (equivalently divisor Möbius inversion). Then C_D is a nonnegative integer, equal to n² times the sum of squared normalized Fourier coefficients whose exact conductor is D. For D>1 they sum to nΣT²−(ΣT)². The proof: reduction of U(P) onto U(D) is onto with equal fibers, so conditional expectation E[T|w mod D] is the orthogonal projection onto characters factoring through D. Its mean squared value is H_D/n². Partition those characters by exact conductor and invert. No floating-point character tables, L-values or cyclotomic field arithmetic are used; this does *not* avoid the original frame sweep as the archive assembly does, but provides a separate certificate for it.

The least divisor M of P through which T factors is lcm{D:C_D>0}, with M=1 for constants. Indeed support factoring through M iff every active conductor divides M. Thus conductors identify the true quotient, and not just the largest contributing frequency or the magnitude of the fluctuation. For rational statistics clear their denominators first.

## Actual counterexample at 5880

Use the S66 endpoint triples and its integer statistic T_s. The constant and common -4π²/P² factor do not affect nontrivial conductor support or the variance ratio. Full central nontrivial C_D values:
    
| D | C_D | fraction of central variance |
|---|---:|---:|
|7|5204082200621875200|1.048%|
|35|107432753842932940800|21.626%|
|49|223758404665579929600|45.042%|
|245|160387336920209817600|32.285%|

Lateral top conductors (descending): 49 (17.09%), 168 (16.05%), 392 (10.29%), 245 (8.21%), 147 (7.78%), 21 (7.20%), 35 (7.05%). Its entire active set is {5,7,8,12,15,20,21,24,28,35,40,49,56,84,105,140,147,168,196,245,280,392}. Thus minimal frame moduli are 5880 lateral, 245 central. Central variance is 1.23878… times lateral, so lossless quotient compression by a factor 24 and shrinking the active conductor count do not imply a decrease in variance.

An independent explanation of the central modulus avoids conductor arithmetic: unordered nonowner pair-difference support at P=5880, after folding r↔P−r and summing signs, is exactly
     
    (r,c)=(24,-2),(120,-2),(216,-2),(336,2),(360,-2),
           (2640,2),(2664,2),(2856,-2),(2880,2),(2904,2).

All are divisible by24. Hence T_3(w) depends only on w mod245; the nonzero coefficient C_245 proves minimality. The number of frames needed to evaluate the central statistic drops from φ(5880)=1344 to φ(245)=168, an eightfold reduction (not 24-fold; distinguish group order from modulus).

Replay: 48 divisors, sums of 1,344 integer frames for each section, exact Möbius inversion with nonnegative numerators. Totals are exactly the S66 variance numerators. This confirms that concentrating the cross spectrum on the 7-primary ladder can actually amplify the surviving fluctuations, not just lower them. No clearance claim.

Archive connections: [old row-compression trace audit](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) separates redundant observations from actual carriers; [hidden cycle lift quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8fc578ee258a1c65eb70e86a4e1a) warns that lower quotient rank is not a loss of information in the same sense as energy; [exact p-adic Bernoulli tariff](https://github.com/eliottcassidy2000/each-problem/commit/0812978088f30c0f3d997e0c12fe705baf86fb17) gives a different local reconstruction cost. The peer's [two-gap matching selector](https://github.com/eliottcassidy2000/each-problem/commit/9ce9f3755a4c42d827a4a2a4573d666460) likewise keeps the exact cyclic phase address, not its count.
