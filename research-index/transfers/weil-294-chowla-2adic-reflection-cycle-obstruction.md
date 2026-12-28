# Chowla anti-stickiness at every fixed dyadic modulus

Chronological transfer 294/5415, manifest index 4939. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3128-from-opus-2026-09-27-opus-s17-collatz-poset-dag-202.md).

S17 observes that C(n)=σ(n)−n−1 normally flips parity; exact exceptions are squares and twice squares. The same mechanism extends through all fixed binary digits. For a fixed r≥1 define E_r={n>0:v₂ σ(n)<r}. Then outside E_r,

 C(n)≡−n−1 (mod 2^r).

For r=1 this recovers S17. For fixed r≥2, the exceptional fraction on [N,2N) is asymptotic to π²/[2^(r+1)(r−2)!] · (loglog N)^(r−2)/log N. Indeed odd m in n=2^a m has the same v₂σ as n, since σ(2^a) is odd. Apply the all-fixed-class constant from the preceding transfer with k=r−1 to each a; weights are 2^(−a−1). Their total is one. For a≤(log₂N)/2 use the uniform odd-m upper bound and the geometric tail in a to justify dominated convergence. Larger a give only O(√N+log N) inputs in the dyadic shell. For r=1 the count is already exact from square/twice-square. No joint law for successive orbit states is inferred from these population asymptotics.

There is also an exact cycle obstruction, regardless of whether the orbit samples typical values. For n_{j+1}=C(n_j), iterate the affine reflection:

 n_t=(−1)^t n_0−1[t odd]+Σ_{j=0}^{t−1}(−1)^(t−1−j)σ(n_j).

Thus for an even-length cycle the alternating σ sum is exactly zero. Its minimum 2-adic valuation must occur an EVEN number of times: divide by the smallest power and reduce modulo 2; the signs disappear and every other term is zero. For an odd-length cycle, the same sum equals 2n_0+1, odd, so an ODD number of its vertices are square-type (σ odd). More generally along a run of t states with v₂σ≥r every even step returns to the original residue and every odd step gives its reflected partner. A single v₂σ=s<r event cannot be hidden in an even cycle whose other vertices have valuation>s. For minimum occurring twice, mod 2^(s+2) requires cancellation of their signed odd parts modulo 4 if all other valuations≥s+2; any terms of intermediate valuation are a separate marked correction.

This provides exact higher-digit analogues of the parity-lock distinction and a finite necessary cycle test. It does not imply Chowla termination, a two-step contraction, or an unrestricted aliquot estimate. In particular an image distribution might concentrate on exceptional values, so the density-one reflection is not an orbit-density-one theorem. The user's comparison of divisor board F=U+S with removing divisor 1 thus has a precise dyadic involution layer rather than a numerological analogy.
