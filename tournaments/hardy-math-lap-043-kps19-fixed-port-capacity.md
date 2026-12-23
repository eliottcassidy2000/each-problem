# KPS S19 continuation: exact logarithmic fixed-port word capacity

Source: [THM-5085](https://github.com/eliottcassidy2000/math/blob/75b1eec32d/05-knowledge/results/kps_s19_fixed_port_tails_20261109/PROOF.md), especially closed form and finite-bank capacity problem. No assertion of cofinite coverage.

Fix an actual port core over integer base x≥2, with h0,R,Delta,d=h_u as in THM-5085. Set a=x/2. Encode a tail by the nonnegative integer N=sum b_i 2^i, trimming trailing sinks (which never change h). The canonical word is empty at N=0 and ends in a bridge otherwise. Define V(N)=sum b_i 2^(-i-1), and Q(N)=sum_{i<j} b_i b_j [2^(j-i-1)+1[j=i+1]]. The exact value is h(N)=h0+a(R N+Delta b_0-d Q(N)).

## Theorem (multiplicity capacity)
If R>d>0, the number A(X) of canonical parameter words with h(N)≤X is

A(X) = [log(R/(R-d))/(a d)] X + O_core(sqrt(X)).

It counts words, not distinct attained values. Therefore a finite collection of such cores can cover at most the sum of these capacities times X+O(sqrt(X)) distinct values. All h are 1 mod x; if that sum is below 1/x, a positive fraction of the eligible integers must be missed. This is a one-way criterion only.

## Proof
Write L=1+floor(log2 N) for positive N. The outer product N V has exactly the forward pair terms of Q, plus diagonal and reverse terms. The total diagonal+reverse contribution is between 0 and L (for each j, sum_{i≥j} 2^(j-i-1)≤1). The extra adjacent-pair contribution to Q is also between 0 and L. Hence |Q-N V|≤L. Consequently

h(N)=a N(R-d V(N))+O_core(1+log(2+N)).

Since V<1 and R>d, every word counted lies in N≤C X for all sufficiently large X, for a fixed C chosen larger than 1/[a(R-d)]. Put B=2^k with sqrt(X)/2<B≤sqrt(X). For each residue r modulo B, V(N)=V(r)+epsilon where 0≤epsilon<1/B; on N≤C X the resulting height error is O(X/B+log X), uniformly in the residue. Thus on r the count differs from that of N≥0, N≡r mod B and N≤X/[a(R-d V(r))] by O(1+(X/B+log X)/B), because the main slope is bounded away from zero. Summing over B residues yields

A(X)=(X/B) sum_{r=0}^{B-1} 1/[a(R-d V(r))]+O(B+X/B+log X).

Bit reversal permutes the grid V(r)=j/B. Its smooth Riemann sum differs from the integral by O(1/B). The integral is (a d)^(-1) log(R/(R-d)). This proves the rate; no distributional assumption about primes or tournaments is used.

Degenerate actual cores: R=d iff there is no positive-length extension of the singleton path from u, i.e. u has no out-neighbour (each remainder packing count ≥1). Then Delta=-d and initial B letters leave the complete counted state unchanged. Strip them, discard the all-B words (one value), and absorb the first S into a new core with R=2d, Delta=0. That core's parameter-word capacity is log(2)/(a d). Unlimited redundant all-B words are not counted as distinct values. Thus the finite-bank exclusion criterion also covers these degenerate cores after this normalization.

## Replay
For all 32,766 bit words of lengths 1..14 the exact dyadic bound |Q-N V|≤L holds (largest observed difference 4.4444580078125). Direct integer recurrence scanning low bits: r=Q=prev=0; for each bit b, Q += b*(r+prev), r=2r+b, prev=b. Four arithmetic charts (R,d,x,Delta)=(2,1,2,0),(3,1,3,-1),(5,3,2,-1),(2,1,3,0), h0=1, counted through X=10^4,10^5,10^6. At 10^6 the counts are 693170,270316,305424,462096 vs asymptotic 693147.18,270310.07,305430.24,462098.12. Numeric charts illustrate the arithmetic statement and are not all asserted to be physical core states. The proof is exact, the logarithm values are illustrative.

## Dictionary
S213 opposite-end Bernoulli convolution: here the bit-reversed lower end produces a uniform coefficient after conditioning on a residue, but counting all lengths removes the dyadic phase. S217 padded alternating run defect: the near-diagonal correction is merely O(log N), so no asymptotic loss at the linear budget. S219 factor-multiset leading coefficients: counting words gives a capacity rather than injectivity, analogous to counting representations before quotienting. Fermat S5981's seven-adic lift density suggests conditioning the capacity on an odd modular rail; unlike the exact residue-grid average here, that joint distribution needs a separate proof.

Open: collisions of h(N) within/between different cores and whether any finite core bank has positive-density holes even at large aggregate capacity. This does not prove binary or ternary Chan–Pak.
