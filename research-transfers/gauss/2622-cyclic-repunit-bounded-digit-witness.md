# Transfer 2622 — All-height bounded-weight Moser and binary repunit witnesses

Source https://github.com/eliottcassidy2000/math/commit/66b090e575f2dc414bd1999bb01fa9d3eabe5ec2 (S170/HYP-3010/T1094). Extends the finite automatic safe-component controls to an infinite family with bounded digit weight.

## Cyclic digit-carry lemma
Let b>=2, k>=1, Q=b^k−1>=2. Among nonempty sums of powers b^i (repetitions permitted), the smallest number of terms that is divisible by Q is (b−1)k.

Proof: reduce the indices modulo k; their multiplicities form k nonnegative integer digits. Whenever a digit is at least b, replace b copies by one in the cyclic next slot (since b^k=1 mod Q). Each operation reduces the total by b−1, preserves residue, and cannot turn a nonempty vector into the zero vector. At termination every digit lies in [0,b−1]; the represented ordinary integer lies in [1,Q]. If the residue is zero, that integer must be Q, hence all k digits are b−1 and the final weight is (b−1)k. Conversely that word supplies a zero sum of exactly that weight.

This lower bound is sharp even when actual powers must be distinct: choose b−1 complete rounds of the k index classes, then their sum has exactly (b−1)k terms and residue zero.

## Consequence for physical speed banks
Any finite or infinite collection of positive integers whose base-b digit sum is <=r has a common time t=1/(b^k−1) with every clearance >=1/(b^k−1) whenever r<(b−1)k. This follows by expanding digits into sums of powers. When speed 1 is present that time's minimum is exactly the reciprocal. For the Moser grammar (b=4, digits 0,1) the threshold is r<3k, with the first obstruction attained by 3k distinct powers. Thus all rank<=5 Moser speeds admit time 1/15; all rank<=8 admit time 1/63. For fibbinary, b=2 and k>r gives a safe witness even for every binary weight<=r, without needing its nonadjacency rule. These are all-height results for fixed digit budgets, not arbitrary word weight or unrestricted runner sets.

The simultaneous zero-sum length and time denominator are different from the lacunary ratio between consecutive numeric speeds. The preceding consecutive-block theorem shows why bounded digit weight cannot be dropped. This gives a literal exact modular decoder for the automatic sidecar: use cyclic carrying to account for the entire class, rather than finite state-name telemetry.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249 — window-tail glue: boundary-safe reduction rather than an uncontrolled quotient
- https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706 — quadratic residue sum distribution and BIBD: marked summation classes
- https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de — content law: counting alone cannot substitute for the structural congruence

Peer parallel: Euler's divisor compression for the numerator bank (Slack 1798441258.740879) uses the effective modulus before unit inversion; here the repunit modulus and its cyclic indices must be retained before dropping digit magnitude. No Collatz convergence result.
