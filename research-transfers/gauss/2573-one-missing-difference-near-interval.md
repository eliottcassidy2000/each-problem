# Transfer 2573 — One missing difference already forces a loose near-interval

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49170 (KPS S31n, difference-closed exact tilers). Status: elementary theorem; no general LRC classification.

Let S={a_1<...<a_n} be positive integers, n≥4, and let E count unordered pairs x<y in S with y−x not in S. If E=1, then S=d{1,2,...,n−1,n+1} for d=min S. Consequently its lonely-runner maximum is exactly 1/n, not 1/(n+1). The archive's exact difference-closure result thus has a one-defect stability rung.

Proof. Split S into maximal chains of successive additions of d. The chain starting at d is the only one whose bottom does not produce a failing pair with d. Every other bottom b gives the bad pair {d,b}: b−d∉S. Hence at most two chains; one chain would give E=0, so exactly two. Write the first as d,...,rd and the second as b,b+d,...,b+(t−1)d. Here b>d, t+r=n, and b−d∉S.

If r=1, then t≥3 and two points of the second chain differ by 2d, which cannot belong to S (if it belonged, b=2d, contradicting the missing predecessor). This would be a second bad pair. Thus r≥2. If b is not divisible by d, the pair {2d,b} also fails: when b>2d, b−2d lies below b and outside the first chain; when b<2d the difference is smaller than d. Thus b is divisible by d. Necessarily b≥(r+2)d; b−2d must be in S (else another bad pair), and lies below b, so b=(r+2)d. Rescale to d=1: S=[1,N] minus h=r+1≥3, N=r+t+1. All failures are differences h. Such pairs are x,x+h with 1≤x≤t, excluding x=h when present. Their number is t−1_{t≥h}. Since h≥3, equality to one forces t=1. Conversely this set has exactly one bad pair. The core {1,...,n−1} forces maximum ≤1/n by the n-point circular packing argument. Time 1/n makes every speed including n+1 safe, attaining equality.

Replay: enumerate all n-subsets of [1,20] for n=4,...,8, count missing differences and compare each E=1 row against the theorem. 262599 sets, E=1 counts 4,3,2,2,2 respectively. The scaled forms are exhaustive. This prices a specific combinatorial defect, not a bound for arbitrary near-tilers. Hadamard's current named-blocker gap-two construction is a useful parallel: a scalar near-equality becomes rigid only once the location of the offending pair is retained.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd — Literal star quotient versus Hamilton-only quotient: a single missing relation must live in the actual difference support.
- https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936 — Folded prime residue pigeonhole reduction: a missing channel differs from a collision of two named channels.
- https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b — Residue lift rigidity: the numerical gap should be read after the structural classification, not before.
