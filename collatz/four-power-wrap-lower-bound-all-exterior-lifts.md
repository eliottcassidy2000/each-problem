# Exterior lifts do not remove the half-wrap cost at logarithmic depth

For R≥9 set p=3^R. Take (a,c)=(5,7) for odd R and (7,5) for even R, x=(3p−a)/2 and q=(p+c)/2. Then q is odd and coprime to 3, and R is the one-block cutoff (3(3^R−1)/2+1≥2q, but the preceding depth fails that sufficient test). Among ALL R-digit sums U_R=Σ3^i{1,2,4,8} congruent to x mod q, the least q-only cyclic tariff is

**ord_q(2) floor(R/2)−1.**

This extends the [fixed literal lift](https://github.com/eliottcassidy2000/each-problem/commit/c29c5ef69bfc7d12042409352914c72b0fce5c07) to the entire integer bank, including the exterior components. The starting exponent is zero. This result is restricted to this fixed start, depth and digit bank, with no ternary guard.

## Classify the exterior representatives

All sums lie in [(p−1)/2,4(p−1)]. The only possible representatives are x+jq, −1≤j≤4. The j=−1,2 entries are multiples of 3, impossible. The j=1 entry is 2p+1 in odd depth and 2p−1 in even depth; neither is in the bank. Indeed, a putative expansion for 2·3^s−1 must start with the low digit 2: 8 would leave a multiple of 3, whereas 2 leaves 2·3^(s−1)−1. The base value 5 is absent at s=1. A putative expansion for 2·3^s+1 either starts with 1, leaving an impossible multiple of 3, or 4, reducing to the previous case; the base 7 is also absent.

For j=4 the entry is (7p+C)/2, with C=23 (odd) or 13 (even). The high digit must be 8 since even the maximum starting with high digit ≤4 is less than (7p+C)/2. After its removal the remainder is (5·3^(R−1)+C)/2. Its high digit must be 4: it is above the maximum with high digit ≤2, and below the minimum with high digit 8 when 3^(R−2)>(C+1)/2. For even R≥4 and odd R≥5 this inequality holds. Removing the two high digits returns exactly the same expression at depth R−2. At the base r=2 with C=13, and r=3 with C=23, the value is greater than the bank maximum. Thus j=4 is absent as well.

## Compare the two remaining cases

The j=0 term has the unique alternating tape from the fixed-lift proof, with floor(R/2) wraps and final exponent 1. The j=3 term is 3p+b with b=8 in odd depth and 4 in even depth. Reading low digits gives offset transitions b→(b−d)/3. The only viable edges, omitting transitions to multiples of 3 when digits remain, are 8→2 by digit 2; 2→−2 by digit 8; 4→1 by digit 1; 1→−1 by digit 4; −2→−2 by digit 4 or −2→−1 by digit 1; −1→−1 by digit 2. At the terminal stage the offset must be −3 (the remaining integer itself must be zero); this permits only exit −1→−3 by digit 8. Thus the possible odd-depth digit tapes have form 2,8, followed by a run of 4, then 1, a run of 2, and 8. The even-depth forms are 1,4, then a run of 2, and 8. Even allowing empty runs, there are at most two strict decreases, so the j=3 tape has at least R−2 wraps. Since the terminal exponent is at most 3 and ord_q(2)>3, this tariff is larger than the j=0 tariff. This proves the claimed minimum without a statistical assumption about collisions or the order of 2.

No claim about longer words, other digits, variable starting orbit, or ordinary Collatz convergence.
