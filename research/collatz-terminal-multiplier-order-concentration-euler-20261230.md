# Multiplicative order forces one dominant low-excess word

Let p≥3 be any odd integer multiplier and s=±1. Let d=ord_p(2), which exists since p is odd. For any depth r and terminal residue y modulo p^r, use the previously established uniform fixed-excess tail. Define the normalized mass as 2^r p_r(y).

**Theorem.** Uniformly in r,y and sign,
2^r p_r(y) ≤ 1 + 12(2/3)^floor(d/8) + 4·2^-floor(d/4) + 2^(1-d) + 13·2^-d/8
for d≥8. In particular the limsup of the optimal normalized upper bound as d→∞ is at most 1. Since 2^d≥p+1, this gives a uniform-in-depth bound 1+O(p^-log_2(3/2)/8) as p→∞. The exponent is approximately 0.07312. This is for either sign and any odd multiplier, not an assertion about actual orbit convergence.

Proof. Fix a positive odd representative of y. If a reverse step from x is admissible, 2^k x≡s mod p, so x is a unit and all allowed valuations k lie in a single residue class modulo d. For any word with total excess j=Σ(k_i−1)<d we have every k_i≤d. Thus there is at most one admissible such word of length r: every step is uniquely specified if it lies in [1,d], and the integer predecessor is determined. Its normalized weight is at most 1. All remaining words have j≥d.

The all-depth excess estimate in the preceding recursive bank (https://github.com/eliottcassidy2000/each-problem/commit/4f366ffaa6fbb3ad700575bb9aefe5ec285c5e6f) gives, for j≥8, normalized mass of a fixed j bounded by
(2/3)^floor(j/8)/2 + 2^-floor(j/4)/2 + 2^-j + 2^-j/8.
For r≤floor(j/8), the unrestricted-composition bound alone gives ≤2^(-3j/8), so this applies without any restriction on j relative to r. Sum the first two terms starting at the beginning of their respective floor blocks, and the latter two at d. Their sums are bounded by the displayed four tails, using 1/(1−2^-1/8)<13. The p-exponent follows from d≥log_2(p+1). QED.

The argument directly links the terminal cylinder theorem with multiplicative tables mod odd, the Zsigmondy/Fermat order register, and the distinction between primitive versus nongenerator clocks. The interest is that as the multiplicative order grows the entire normalized concentration approaches the one-word bound, with no growth in the depth. It does not prove exact ghost maximality at p=3 (where d=2). It does not assert a lower bound approaching one for arbitrary p, since the all-one word may or may not be present on a specific residue; the theorem is an upper bound.

Peer contributions: https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6 (constant-prefactor proof); https://github.com/eliottcassidy2000/each-problem/commit/949af294b75ca69186e48199ccdc117c68d6f95e (fixed-cost and prefix weight). The order gap is a new uniform cross-multiplier consequence.
