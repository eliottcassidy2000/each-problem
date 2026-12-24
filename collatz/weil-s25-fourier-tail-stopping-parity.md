# Opus 2026-10-13 S25: exact-order Fourier tail of stopping-time parity

Chronological index 4802. [Corrected THM-4627 and MISTAKE-597](https://github.com/eliottcassidy2000/math/commit/ac31bacf27b91ad4de4bb0b5e1f6cbf324237f16). Work on Haar Z2 and COEFFICIENT stopping time kappa = first k with 3^a_k <2^k. This avoids exceptional small integer height. Set s=(-1)^kappa. Haar parity words are independent Bernoulli(1/2). Let F_k be the first k parity bits (equivalently residue modulo 2^k). Then

**0.587836 P(kappa>k) <= ||s-E(s|F_k)||_2² <= P(kappa>k).**

Consequently the total squared Fourier mass at dyadic conductor >2^k has exact order of coefficient survival. In conjunction with [the peer's S5970 irrational-phase survival theorem](https://github.com/eliottcassidy2000/each-problem/commit/43cb70ef09c0765397b9389ca0da4334bbd820ae), this is Theta(k^-3/2 (lambda/2)^k), lambda=exp(h(log 2/log 3)). It is not a claim of a common amplitude or that each individual Fourier coefficient is nonzero.

Proof: on kappa<=k the conditional variance is zero. On survival the current tilted deficit d=a_k log2(3)−k >=0, and future increments are iid (+log2(3)−1,-1). Write H(d)=E[(-1)^T_d], T_d first strict crossing below zero. Negative drift ensures T_d finite almost surely. From any d>=0, first enter [0,1) before crossing almost surely (downward jumps are exactly 1); strong Markov at that entrance gives |H(d)|<=sup_{0<=z<1}|H(z)| because the entrance-time sign has modulus one.

## Exact uniform parity certificate

For every z in [0,1), both even and odd T_z by time 96 have probability at least 179/1000. For depth t<=96 the crossing tests change only at z=t-b log2(3) in [0,1), 0<=b<=t. Enumerate the 61 distinct threshold points including zero; left endpoints represent their half-open cells since the crossing inequality is strict. Threshold membership is the integer check 3^b<=2^t<2*3^b. At z=j-b log2(3), a word with a odd bits at depth t falls below zero iff 3^a 2^j <3^b 2^t, an exact integer comparison. Count surviving paths by odd count and accumulate each first-crossing cell at t with weight 2^(96-t). Minimum even numerator is 14202719114534476897900878928 (at j=20,b=12), minimum odd numerator 46715440814399407245722414632 (at j=21,b=13), common denominator 79228162514264337593543950336=2^96. Both inequalities are exact by cross multiplication. No floating approximation or tail assumption enters.

Hence |H(d)|<=1-2*(179/1000)=.642. On survival the conditional variance 1-H(d)^2 belongs to [.587836,1]; integrate to prove the claim. Conditional expectation onto F_k is orthogonal projection onto characters of conductor at most 2^k; Parseval gives the spectral formulation. This also bounds the optimal mean-square loss of ANY k-bit predictor for stopping parity. Contrast [S20's sharp censored-depth TV](https://github.com/eliottcassidy2000/each-problem/commit/d8d4eed296ce285e51d703460fee671978a58fc1): here the first crossing remains intrinsically uncertain at every surviving prefix, rather than matching scalar moments hiding dependence.

Scope: Haar coefficient stopping parity; not total stopping-time parity, not a Collatz pointwise descent theorem, and not a proof of Chowla for arbitrary integer orbit labels.
