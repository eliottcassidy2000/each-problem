# Exact largest primitive Fourier mode of the binary inverse macro address bank

Refines the peer [logarithmic mixing scale](https://github.com/eliottcassidy2000/each-problem/blob/307196e50e255caa19a1ff25c342299093dd9b3d/collatz/binary-macro-address-logarithmic-convolution-mixing.md) and [TV lower bound](https://github.com/eliottcassidy2000/each-problem/blob/b124acf17053592e845f5440b87057a5d0041e28/collatz/binary-macro-address-total-variation-logarithmic-lower.md). For GE3 or GE11 and more generally odd P≥9, gcd(P,Q)=1, α=Q/P≥8/9 with Q<P, let s=(1−α)/P. Normalize endpoint bank by a unit and translation to binary sums Σ_i ε_i P^i Q^(k−1−i) mod P^k. At a primitive frequency u of conductor P^r the coefficient's magnitude, after the irrelevant unit reindexing induced by k, is

    product_(j=1)^r |cos(π u Q^(j−1)/P^j)|.

Here primitive means u coprime P (for these grammars P is a power of 3). Center each phase θ_j=u Q^(j−1)/P^j modulo 1 in [−1/2,1/2]. On lifting u from mod P^j to mod P^(j+1), the next centered phase is α θ_j plus one of P equally spaced grid shifts.

## Claim
Exactly two primitive characters per conductor maximize the absolute coefficient (opposite signs). Their phase sequences are θ_1=±1/P, θ_2=∓s, θ_j=∓s α^(j−2) for j≥2. Consequently the exact maximum is

    rho_r = cos(π/P) product_(j=0)^(r−2) cos(π s α^j),

empty product at r=1, and decreases to positive rho_*.

Proof: choose the stated nearest phase at each lift. At j=2, α/P differs from 1/P by −s, which is closest to zero. Thereafter |α θ_j|<1/(2P) and the zero grid correction is uniquely closest. Every step is achieved by a unique next base-P frequency digit because gcd(P,Q)=1.

Any other initial primitive magnitude has |θ_1|≥2/P, hence coefficient ≤cos(2π/P)≤1−8/P². The candidate whole product is ≥1−π²/[P²(1+α)]>1−8/P², by 1−cos x≤x²/2, multiplication bound ∏(1−a_j)≥1−Σa_j, and geometric sum.

If initial sign agrees but a first deviation occurs at j≥2, its |θ_j|≥1/P−s=α/P. The candidate product from that same stage onward (even infinite tail) is at least 1−π² s²/[2(1−α²)] > 1−2α²/P² ≥cos(πα/P), using π²<10, α≥8/9, and cos(πx)≤1−2x² for |x|≤1/2. All earlier factors agree, and later alternative factors cannot exceed one. So any deviation loses strictly. This proves the exact max and uniqueness up to sign at each r. In particular a maximizing nested sequence of frequency residues exists and its late phases decay geometrically, matching the condition used in the peer's separated-conductor variance proof.

## Consequences
L² discrepancy of the h-fold probability law on P^k is ≥2Σ_(r=1)^k rho_r^(2h) ≥2k rho_*^(2h), with distinct conjugate characters. Thus the optimal lower logarithmic coefficient from a single character per conductor is 1/(−2 log rho_*). GE3: rho_*≈0.9363305691, coefficient 7.6003212643. GE11: rho_*≈0.999998934392, coefficient 469215.4588. The previous simple upper coefficient 1/(−2log cos(π/P)) is about 8.03827 and 484615.91. These are values of explicit convergent products, not an asserted matching cutoff. The selected nested phases are even smaller than those used in the original lower estimate; a TV upgrade may reuse the covariance argument with that substitution, but a matching upper cutoff requires control of multiplicities of nearly maximizing frequencies.

Three archive lenses: [cyclotomic twist modes](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173), [pair-normalized Pascal masses](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). Exact Fourier magnitude on a modular probability law is not a fixed-integer Collatz escape theorem.

GE3 numerical replay through conductor 9^5: maximize the cosine product over every u coprime 3. The positive nested representatives are 1,10,91,820,7381, with their conjugates 8,71,638,5741,51668. The computed magnitudes are 0.9396926208, 0.9389859273, 0.9384279575, 0.9379873452, 0.9376393649. This checks the analytic product, not a floating-point proof of optimality.
