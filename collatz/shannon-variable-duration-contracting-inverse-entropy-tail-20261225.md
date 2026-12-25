# Variable-duration inverse entropy: a tail obstruction

Extend [Hadamard's fixed-duration entropy obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798204494841859). A variable-duration compiler is not automatically exempt from the counting lower bound. Let y be Haar-uniform on the ternary cylinder y≡2 mod3. Count actual shortcut inverse parity tapes, with E doubling and O inverse odd step (2y−1)/3. A tape with k O steps and K total steps has a unique admissible integer-start congruence modulo 3^k, because its affine output is (2^K y−C)/3^k and final integrality forces all earlier inverses to be integral. If the exit must be 2 mod3 its congruence is unique modulo 3^(k+1). Thus conditional probability of a given tape with that exit mark is at most 3^(−k). Without the exit mark it is at most 3^(1−k). No word independence is assumed.

For fixed lambda>1 and k≥1 allow **every duration** K≤floor(lambda k). There are at most
```
Σ_(K=k)^floor(lambda k) binom(K,k)
 = binom(floor(lambda k)+1,k+1)
 ≤ lambda · 2^[k f(lambda)]
 f(lambda)=lambda log2(lambda)−(lambda−1)log2(lambda−1).
```
The last estimate follows from the binomial entropy inequality and (floor(lambda k)+1)/(k+1)≤lambda. Hence with rho=2^f(lambda)/3, the Haar measure of seeds permitting any such tape with k≥k0 is at most
```
lambda rho^k0/(1−rho)
```
when exit 2 mod3 is required, and at most three times that without the exit requirement. This is the countable union bound, valid regardless of how the chosen duration or tape depends on the actual seed.

At the contracting threshold lambda=log2 3, f=1.5056438879..., rho=.9465045768... . The bound with exit mark is <.122 at k0=100 and <.00777 at k0=150 (without exit mark, multiply by 3). In particular there is no full-residue uniform variable-duration contracting compiler all of whose choices have k≥63 with the exit mark. More generally lambda_*≈1.641794 is the unique root f(lambda_*)=log2 3. For Haar-almost-every ternary y≡2, for every epsilon>0 the legal inverse tapes of slope budget K/k≤lambda_*−epsilon have bounded numbers of odd steps. Apply the geometric tail to each rational lambda<lambda_* or Borel–Cantelli; a countable intersection gives the assertion. This is strictly stronger than a fixed-k word-budget lower bound: varying k over an unbounded range does not buy a full-residue near-contracting compiler once its minimal odd duration grows.

For a finite window k0≤k≤J, the same bound is literally a fraction of residues mod3^(J+1). The Haar conclusion is NOT a natural-density claim for all positive integers with unbounded k: countably many exceptional actual integer starts can lie in the measure-zero set. Also, slope contraction is not the same as the inequality y'<y when an intercept matters. These are inverse-word obstructions and do not decide ordinary forward Collatz convergence.
