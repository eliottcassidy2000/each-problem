# Conditioned later-site Collatz mergers via adaptive inverse transport

Follow the [sharp Haar gain tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d), [relative CRT shell cut](https://github.com/eliottcassidy2000/each-problem/commit/dbb3a074e394a7d7bcce993c48f4e4bd8c5ed284), and the [28/13 ordinary shared inverse theorem](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-collatz-half-circle-thirteen-digit-twenty-eight-thirteenths-sharp-overhead.md). The latter is a named finite exact transport certificate plus induction.

Fix a forward shortcut parity word w of length n with o≥1 odd departures. All physical starting integers in its dyadic class x=x_0+2^n m have an affine terminal y=y_0+3^o m. The endpoint y is a unit modulo 3 because the last odd shortcut produces residue2 mod3 and subsequent halves preserve being a unit. The correct conditioned ternary root is its one ball mod3^o, not a fresh Haar root.

Use the common inverse transport of o odd blocks throughout that ball, with cost
    A ≤ floor((28o+45)/13).
Its endpoint z=z_0+2^A m, after the o inverse letters that consume the known ternary digits. Set T=max(2,2^(A−n)). From the sharp-tail proof choose the finite gain bank at threshold T, depth K(T)=ln T/δ+O(sqrt(log(2T))), δ=ln3−(4/3)ln2, gain at least 2T. Selected ternary residues of z have Haar measure ≥c T^-2.

Since multiplication by 2^A permutes the residues mod3^K, the allowed m have exactly that same density. The original forward dyadic class is fixed already. Hence the unconditional starting-root population in a large shell [X,2X] equals
    X 2^(-n) π(E_T) · (1+O(2^n 3^K/X)).
In particular, whenever 2^n 3^K≤X^(1−η) for a fixed η>0, a fraction ≥c' T^-2 of that entire dyadic class has a physical witnessed merge by the marked terminal step n. This remains valid for a varying forward word, with a uniform absolute bank bound.

Why the new source is strictly smaller than x: the transport gain is 3^o/2^A, suffix gain≥2T, so combined gain≥2·3^o/2^n, twice the original forward gain. Thus the ancestor x' of y satisfies
    x' ≤ y/[2·3^o/2^n] = (x+C/3^o)/2,
where C is the original affine numerator. For the n-step shortcut word,
    C/3^o = Σ_(j<o) 2^(odd time j)3^(-j−1) ≤2^n/2.
The shell-period margin implies x≥X>2^(n−1), so x'<x. Legal inverse words stay positive and give a real integer arrival. The incoming odd clock is o+O(log(2T)). In particular the whole forward cylinder has a uniformly explicit lower density of smaller-source meetings at or before its marked terminal step, at least
    c''·2^(-2((28/13)o−n)_+)
relative to the cylinder, under the displayed physical margin. Here (·)_+=max(·,0), and the additive transport constant is absorbed into c''.

This transfer does not assume independence between a forward endpoint and its ancestry: the known ternary landing digits are consumed first. It differs from the easier initial-target CRT product, where the starting y itself is independent of its finite forward bits.

## What remains
A smaller-source arrival at y may have passed through x if x already has a smaller visitor. Consequently this does **not** prove a positive *fresh* merger rate among initially novel x. If initial novelty is separately known, the new receipt necessarily avoids x. The open step is an intersection estimate between initial novelty and the later-site suffix bank, or a forced side entry distinct from the principal reverse path. A lower proportion of all forward cylinders does not imply a universal finite time or convergence.
