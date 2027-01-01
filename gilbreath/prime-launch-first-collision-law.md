# A single prime launch removes one label from the stopped collision law

This extends the [CRT shift histogram](https://github.com/eliottcassidy2000/each-problem/blob/4ff0ecc9121ac6e03f90f647ca0a180314e23724/gilbreath/crt-shift-histogram-beyond-energy.md) from a uniform modular shift to a **single actual prime condition**. It is about fixed finite footprints and does not impose that their sites are prime, that the gaps are consecutive prime gaps, or that there is a Gilbreath counterexample.

Fix a finite nonempty bank of pairs of nonempty finite integer sets (A_i,B_i), let D be the union of their difference sets, and write m_i(d) for the number of pairs in A_i×B_i giving d. Fix integer c and set D*=D minus the singleton {-c}; assume D* is nonempty. Pick h uniformly in [1,H] with h+c prime, omitting exact overlaps h∈D. Let Y=log log log H (only the asymptotic tail matters). Let Q be the first prime p>Y for which some h≡d mod p, d∈D, with Q=∞ if none. Define
```
L_i,Y(h)=sum_{p>Y} log(1+I_i,p(h)/(p−|A_i|−|B_i|)),
I_i,p(h)=#{(a,b) in A_i×B_i: a−b≡h mod p}.
```
For H large the denominator is positive and the distinct elements of D remain distinct mod every p>Y. With the convention that the second coordinate is zero if Q=∞,
```
(log Q / log Y, (Q L_i,Y)_i)  →  (Z,(m_i(d))_i),
Pr(Z>u)=u^{−|D*|} for u≥1,
d uniform on D*, independent of Z.
```
In particular compared with all-residue shifts, conditioning on just one prime deletes the marked difference −c whenever it was present, both from the Pareto exponent and from the limiting mixture. The event p=h+c can still give this deleted mark at a late prime; it does not survive the limit at bounded log-scale.

**Early clock.** For fixed u, take N=Y^u and W_N=∏_{p≤N}p. Chebyshev gives log W_N=O(N)=o(log log H). Siegel–Walfisz (Montgomery–Vaughan, Multiplicative Number Theory I, Cor. 11.21) therefore makes the distribution of h+c mod W_N approach the uniform unit distribution in total variation, even summed over all classes. Primes h+c≤N and the finitely many omitted h have vanishing probability. CRT makes the coordinates independent under the unit law. Each p>Y now has |D*| distinct collision classes of equal mass 1/(p−1). Thus the first mark is uniform independently of Q in the truncated model. The no-hit probability through Y^u is ∏(1−|D*|/(p−1))→u^{−|D*|} by Mertens's reciprocal-prime estimate.

**Post-hit tail.** For q≤N, condition on Q=q, its mark, and any allowed class mod W_q for h+c. This event is a union of full unit residue classes, ignoring prime launches ≤N and the finite overlaps, whose total probability tends to zero. For an allowed class the prime denominator is asymptotic to Li(H)/φ(W_q) uniformly, by Siegel–Walfisz. For q<p≤H^(1/3) and d≠−c, the extra condition h≡d mod p is a unit class mod W_q p (once Y exceeds |d+c|). The [Montgomery–Vaughan Brun–Titchmarsh bound](https://doi.org/10.1112/S0025579300004708) gives conditional probability O(1/p), since log(H/(W_q p)) is comparable to log H. For d=−c there is only the exceptional prime h+c=p. The probability of h+c≤H^(1/3) in any admissible W_q class is O(H^(−2/3) φ(W_q) log H), so its contribution is negligible uniformly even after scaling by q. Primes p>H^(1/3) have total contribution O(H^(−1/3)) after omitting exact overlaps: each fixed nonzero h−d has only O(1) prime divisors above that threshold. The conditional expected later log-tail in each coordinate is therefore O(1/(q log q))+o(1/q), using Chebyshev and dyadic summation of reciprocal prime squares. The first term is m_i(d)/q+O(q^(−2)). Markov's inequality gives the joint convergence up to Y^u, then let u→∞. All comparisons are uniform in q≤Y^u and allowed unit classes. No estimates for prime pairs are used.
