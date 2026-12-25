# First-arrival clock moments need a temporal shift tail

The [joint first-visit product limit](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d) uses the [Plasma reciprocal recurrence](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex). Distinguish its exponent-tail estimate for w(a,i)=a−theta i from a tail in the shift time a, where theta=log₂3 and gamma=1−theta/2.

## A physical sufficient condition to check

At fixed target y, let L_y and a_z be the source's strict-cut minima and their first-visit times to y. For any fixed p>0, the additional condition
     
    sum_(z in L_y) (1+a_z)^p/z < infinity
     
suffices to upgrade the joint weak limit to convergence of the absolute p-th diffusive-clock moment, also tested by any bounded continuous mark and starting-position function. It is enough to prove the corresponding weighted absolute bound on B directly. Here is the verification.

In the source's decomposition of B_G, shift by (a_z,k_z) and sum the strict difference rows with total BV norm O_P((l+1)^(-P)) for every P. Multiply by (1+a_z+l)^p ≤ (1+a_z)^p(1+l)^p and sum in l, choosing P>p+1. The cycle part has finite support at fixed y. Thus the displayed cut condition gives a summable weighted BV forcing norm with weights (1+a)^p.

For clarity the required unmarked kernel estimate follows from the usual local binomial Gaussian majorant. On a strip s≤n−theta j<s+1 there are boundedly many j per n and the mass at n is bounded by
     
    C (n+1)^(-1/2) exp(−c(s−gamma n)^2/(n+1)),
     
with constants enlarged for the width-one strips and n=0. Summing this bound with multiplier |n−s_+/gamma|^p gives O_p((1+s_+)^(p/2)). For s≥1 split at n within fixed constant multiples of s/gamma: the middle part is a Gaussian sum of width sqrt(s), while the two exterior parts have exponential decay in s+n. For s≤0 the exponential bound is in n+|s|, again with bounded endpoint exceptions.

Put v=log₂(X/y). For an individual forcing shift, use strips for w(n,j)+w(a,i)−v with upper endpoint O(1) because the terminal mark lies in [D_*,1]. The cutoff weight x/X contributes exponential decay on the negative strips and bounded BV norm in the mark, also when testing it by interval indicators. Comparing s_+ for the *unshifted* kernel strip to v, and n to t=a+n, costs only O(1+a+|strip index|) in the center (since |w(a,i)|≤C a on the source support). Therefore each shift's cutoff-weighted absolute p-th normalized moment is at most C_p(1+a)^p for v≥1. For each fixed shift the Gaussian majorant yields moment tightness on bounded exponent strips, and the exponential strip weights give uniform moment tails over the rest. Approximate bounded continuous joint tests by simple product tests on compact sets and use the uniform moment bound to truncate the forcing shifts. This proves the conditional upgrade without differentiating an unquantified weak limit.

## Why the current exponent tail alone cannot do it

Make a formal, nonnegative binomial-renewal forcing with one baseline atom and, for m≥1, a delayed atom of weight 2^(-m) at (a_m,i_m) where a_m=2^(m²) and i_m=floor((a_m−m)/theta); take m≥2 if desired. It has w(a_m,i_m)∈[m,m+theta). Give each atom the same uniform terminal-mark law in [1/2,1]. This array has summable BV norm and even exponential positive-w tail, so the strip argument yields the same product-form weak limit after normalizing by its total mass. It is a formal recurrence example and is not claimed to come from integer starts or a Collatz basin.

At cutoff v=w(a_m,i_m), the n=0 kernel contribution from that shift alone has mass ≥2^(-m-1) after converting reciprocal weight by r=2^(w−v)D. Its time is exactly a_m. The normalizing cutoff mass remains bounded by the uniform strip estimate and tends to a positive constant. Hence along this subsequence even the first absolute normalized moment, and the signed normalized first moment, diverge: all normalized clocks are bounded below by −O(sqrt(v)). In particular the present black-box recurrence and exponent-tail estimates cannot establish a next-order clock correction, let alone a mark-dependent one.

Three archive comparisons: [primitive first-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) isolates the primitive sites before combining them; [repunit rarity](https://github.com/eliottcassidy2000/math/commit/ce5e055a0a93693232483d106d18af9befacf45f) separates a sparse carrier from its overwhelming fixed-order background; [far-element peel](https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b) distinguishes a physical margin from the formal step count. The exact outstanding estimate is a time-weighted reciprocal cut sum (or a cancellation replacement), not faster decay in w alone.
