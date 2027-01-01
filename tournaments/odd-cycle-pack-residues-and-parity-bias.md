# Contracted odd-cycle pack law: only the parity bias survives

Use the positive Walsh coefficient law in [Transfer 881](https://github.com/eliottcassidy2000/each-problem/commit/337c8fd8a9a0b7f771531e7f7b10377f29bebf14). There are m contracted blocks, r marked paths, and u=m−r unmarked sites. Let K be the pack order under that coefficient law, after dividing by the coefficient's value at t=1 and removing its common traversal sign. This is a probability on a coefficient's compatible completions, not the cycle-pack law of a particular tournament.

**Result.** For every fixed odd modulus ℓ, K mod ℓ tends to uniform, uniformly over r. For every fixed even ℓ and any residue j,
```
P(K≡j mod ℓ) = [1+(-1)^(m+j) exp(-4u/m)]/ℓ + o_ℓ(1)
```
uniformly over r. In particular at full marking parity is deterministic, whereas at zero marking the parity imbalance tends in magnitude to e^(−4), not zero. The o(1) can be bounded by O_ℓ(m^(−η) log(2m)), with η=min(1−|Re t|) over ℓth roots other than ±1, using η=1 if that set is empty.

**Proof of the parity term.** Under t=1, the blocks follow an odd-cycle permutation weighted by 2 per cycle, with total weight 2m! (m≥1). Its number of cycles is m mod 2. Let U count its unmarked fixed points, which are unused sites rather than actual pack cycles. Then K≡m−U mod 2. A given list of j distinct sites is fixed with probability 2^j/(m)_j for j<m, and at j=m the numerator has an extra factor 1/2, since the empty permutation has weight 1 instead of 2. So
```
E[(-1)^K] = (-1)^m { sum_{j=0}^u (-4)^j (u)_j/[j!(m)_j]
                         − 1[u=m] (-4)^m/(2m!) }.
```
Here (a)_j is falling factorial. The ratio differs from (u/m)^j by at most j(j−1)/(2m): couple j draws without replacement with draws with replacement, changing only a repeat. The exponential series therefore gives exp(−4u/m)+O(1/m) inside braces, uniformly even at the endpoint r=0.

**Other roots.** Set a_i(t)=[z^i]((1+z)/(1−z))^t. For fixed unit t≠±1, put v=Re t. Generalized binomial coefficients of the two factors are respectively O_t((j+1)^(−v−1)) and O_t((j+1)^(v−1)); this follows from the gamma ratio or from the coefficient product recursion. Split their convolution at i/2, obtaining a_i(t)=O_t((i+1)^(|v|−1)log(2+i)). From the two-color EGF, exactly
```
E[t^K] = (1/2) sum_{j=0}^u [2(1−t)]^j (u)_j/[j!(m)_j] * a_(m−j)(t).
```
Uniformly in r, j≤m/2 obeys the same coefficient bound, and the remaining j are negligible by the factorial even when m−j is small. Roots-of-unity inversion now gives the result. The bias is due precisely to the unseen unmarked fixed points and odd-cycle parity; no constraint on raw H values or Chan–Pak realizability follows.
