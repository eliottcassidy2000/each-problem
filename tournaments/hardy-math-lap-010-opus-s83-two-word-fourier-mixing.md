# opus Nov 6 S83: two-word exterior-independent Fourier mixing

**Proved** explicit mixing bound for all moduli, sharp minimal two-word lengths for dyadic and Mersenne/Fermat forms. Does not improve the archived Type II minor-arc or physical collision-energy exponent. Source: [THM-4886](https://github.com/eliottcassidy2000/math/blob/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2/01-canon/theorems/THM-4886-one-apex-exponential-sums-bilinear-weyl-bound.md), [THM-4887](https://github.com/eliottcassidy2000/math/blob/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md), and [S193's universal-bank proof](https://github.com/eliottcassidy2000/math/blob/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2/05-knowledge/results/session193_triangulated_proof_20261105/modular_sync/PROOF.md).

## Two-word switch

For a binary word w, write A(w) for its integer, C(w) for reverse complement's integer, H(w) for its actual one-apex Hamilton count, p(w) last bit and eps(w) the complement of its first bit. By the archived concatenation law, two equal-length words with equal A,C mod M and equal first and last bits have an exterior-independent H difference mod M. We need only TWO alternatives with gcd(H(w1)−H(w0),M)=gcd(2,M), not a complete bank.

Let M=2^k m with m odd, K=max(k,1). For m>1 choose ell>=K with 2^ell=1 mod m. The pair

    w0=0^(ell+2K),   w1=0^K 1^ell 0^K

has matched boundary bits, A difference 2^K(2^ell−1), C difference its negative. Its H difference is D=(2^ell−1)(2^K−1)+1, by appending K zeros to the run of ones. Thus D=1 mod m and D=2 mod2^k, so gcd(D,M)=gcd(2,M). This cuts the old complete-bank block length 2 ell M/g to ell+2K for the mixing task. It does not replace that complete bank for one-shot exact decoding.

For m=1 (M=2^k,k>=1) take u=0^(k−1)1, w=1^k and alternatives u0w,u1w. The boundary A,C agree modulo 2^k since only the central bit is changed. The H change from the binary concatenation law is C(w)+eps(w)−A(u)−p(u)=−2. Length 2k+1 is minimal for any distinct equal-boundary pair: A mod2^k fixes the last k bits and C mod2^k fixes the first k, ruling out all lengths <=2k.

## Mersenne and Fermat boundary

For q=2^ell−1 odd (ell>=2), the pair of length ell+2, zeros versus 0 1^ell 0, is minimal. More generally for odd q, equal first and last bits imply the nonzero A difference must be an even multiple of q, at least 2q, and its maximum is 2^(L−1)−2. Thus L>=1+ceil(log2(2q+2)). That lower bound is attained for every q=2^ell−1 and q=2^ell+1 (ell>=2). For the plus family take zeros versus 0 binary(q) 0: the centered word is palindromic, A and reverse-complement C differences are ±2q. Its H difference mod q is (q+1)/2 by the one-apex recurrence, a unit. In particular the sharp lengths at q=7,17,31,127 are 5,7,7,9. This is a concrete 3/5 and 31/32 structural echo, not a proof concerning prime values.

## All-order characteristic contraction

Let L be the switch length above, T=M/g, g=gcd(2,M). Fix any exterior bits and take N disjoint L-bit blocks of fair independent bits in the remaining middle. For each block record whether it is one of the two switch words. Conditional on that membership pattern and every non-switch block, all switch choices remain independent fair bits. By the exterior-independent difference, replacing any subset adds D times its cardinality modulo M, even when neighboring switches also change. Thus, for any character j not a multiple of T,

    |E exp(2pi i j H/M)| <= [1−2^(1−L)(1−|cos(pi j D/M)|)]^N.

Indeed a block is switch-eligible with probability 2^(1−L); each eligible fair bit contributes a cos factor. The uniform parity-admissible distribution has zero in every such character. Fourier inversion gives TV <= (T−1)/2 [1−2^(1−L)(1−cos(pi/T))]^N for T>=2. For T=1 the parity fibre is trivial. The same bound holds when magnitude boundary windows and arbitrary outer suffix/prefix are pinned, since only interior switch blocks are randomized.

This replaces the complete-bank first-occurrence rate with a two-word spectral rate. For q in the Mersenne/Fermat forms L=Theta(log q); per available bit the guaranteed decay exponent is Omega(1/(q^3 log q)), a polynomial (rather than exponential-in-q) dependence, though the finite transfer matrix gives a stronger actual rate at q=7. For 2^k, the denominator is 2^(2k+1) and T=2^(k−1), giving Omega(2^(−4k)/k) per bit. These are valid for growing moduli, with all constants explicit.

Replays: all M=2..200, and both q=2^ell±1 with ell=2..20, 237 exact BigInt boundary and gcd checks; exhaustive shortest-pair searches at fifteen odd moduli through q=127 confirmed the special-family minima. The analytical contraction is from independent switches and the physical concatenation law, not fitted spectral data.

## Crosswalk and limit

The complete S193 arbitrary-modulus bank, S83's rational Weyl-arc bounds and the separate 2^(n/3) smoothed-energy strip describe three different resources. The same shared-state versus named boundary distinction appears in [Euclid's reflected-layer moment receivers](https://github.com/eliottcassidy2000/each-problem/commit/b7685316bec9ded5a0b8f1b44c9be4f2a915bd3c): here A,C equality makes a localized bit-flip address independent of every exterior. This controls major-arc rational mixing from inside existing words; exact unit-scale occupancy and all-order Chan–Pak remain open.
