# Every finite covering period <=10^46 excluded for 24737, conditional on the established E divisor

This advances the Sierpiński finite-cover obstruction, NOT the existence of a positive-exponent prime or minimality of 78557. Assume the separately established sibling certificate E=2^12·3^6·541^3 divides every finite covering period for k=24737. This pass independently verifies all remaining arithmetic, not the earlier E certificate itself.

Credit: Cauchy's exact geometric chirp proof https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc ; Hardy and Heraclitus merged E with the four witness menus, Gauss independently verified the 10^30 cutoff https://app.slack.com/archives/C0CR5PHT4LR/p1798858226563279 ; Hadamard independently certified both N103,N127 residual primes https://app.slack.com/archives/C0CR5PHT4LR/p1798858288420399 . His later signed-witness bank reached 1.748e43 minimum: https://app.slack.com/archives/C0CR5PHT4LR/p1798858400764009 . This pass uses a different all-positive bank plus exact residual chirp and adds a complete certificate for N151. These methods are compatible.

## Exact antichain and new large prime certificates

A necessary condition for a covering period M is gcd(N_n,2^M−1)>1 for every positive n, N_n=24737·2^n+1. Starting at [E], merge four literal complete factor menus n=7,31,23,43 by taking lcm with the exact doubling order of each possible covering prime and removing divisibility-redundant rays. Six rays remain (smallest 17919667224649764864). Add fully certified menus:

n | prime factors | doubling orders
--|--|--
55 | 31,112967,4461227,57046523 | 5,56483,4461226,57046522
79 | 11,7177613,189384295560294601199 | 10,7177612,94692147780147300599
103 | 2118089,118438357964545250760752535673 | 264761,29609589491136312690188133918
127 | 13736837,306386576128232968429832051732129101 | 13736836,306386576128232968429832051732129100
151 | 267133,264331446691103903881129025813150462044749269 | 89044,264331446691103903881129025813150462044749268

The full recursive Lucas/Pocklington certificate bank is in [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/656470c8964d04d2574776fd5fefb0ba6cf72f6a/sierpinski-78557/24737-period-exclusion-10e46.js), with every n−1 factorization and explicit witness for each factor, and literal modular order checks. All primes below one million are trial-certified; larger primes are recursively certified by complete p−1 factorization, Fermat tests, and gcd tests for each distinct divisor. In particular N151's 148-bit residual is proven prime, not merely probable. The 96 unbounded divisibility-minimal rays have least element 1813532526066188108943101512910868480. All larger than B=10^46 can be discarded safely; eight remain.

## Exact residual cut

N223 has two trial-certified factors 23911,92227 with orders 11955,30742. Its remaining 207-bit integer R=151209905066234703137066130184572531540832255708739629068343901 is left UNFACTORED. The factor product and coprimality are checked. On all eight remaining rays m, use Cauchy's geometric product gcd of R against ∏_(j=1)^floor(B/m)(1−2^(mj)). The widths were 74256,48844,41777,27479,1289,848,2,1. Denominator products are units on the residual, and all eight full product gcds are exactly one. Thus every feasible M must instead contain the order of at least one of the two known factors. The same proof uses the original q-binomial plus packed integer convolution, with no assumption on R's primality. Twelve rays remain.

## Final direct ladder

For each surviving ray test the full geometric product against the next N_n by direct modular multiplication. Factor the resulting SMALL gcd exactly by trial; merge all possible orders and discard above cutoff. No factorization of the large full N_n is needed.

n | distinct product gcds | surviving minimal rays
--|--|--
247 | 1601 | 12
271 | 3412811=47·72613,47,1 | 18
343 | 572111=173·3307,3307,1 | 24
391 | 2335031=701·3331,701 | 24
463 | 131,1 | 23
487 | 1 only | 0

All stages, including the first eight chirp gcds and every direct factor order, were rerun together from the initial four witness menus with the standalone replay, returning PASS. Antichain completeness follows inductively: any m-multiple which passes a literal witness must have some factor order dividing it; the exact product gcd contains every prime from that witness appearing for any multiple <=B. Our next rays therefore retain every possible M, even when the product gcd contains several primes. At n487 the necessary bank is empty.

The prior 10^30 bound is improved by sixteen orders of magnitude, on the same E premise. The finite bound still cannot rule out arbitrarily large periods or covering-free composites. A positive prime witness for 24737 (and four other candidates) remains necessary for the user's actual goal.
