# Transfer 461 / 5415 (S249): sharp length/charge bounds for the one-apex Hamilton compiler

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/sequence_gf_20261110 (README, SYNTHESIS, grammar/PROOF.md, rays/PROOF.md, burnside/README.md, heat/README.md). S249 uses positive catalytic support, clipping, Burnside connected layers and Mahler rays. We sharpen the one-apex witness-length fence, not the general spectrum.

The inherited literal one-apex compiler (H,S,p) starts at (1,0,0). A 0 gives (H+S+p,2S,0); a 1 gives (H,2S+1,1). The word is a transitive chain with one root's incidence bits. Remove all leading zeros and trailing ones: they preserve H, and for H>1 the core starts 1 and ends 0.

## Strict adjacent exchange at all prefix and suffix contexts

Suppose prefix state is (H,S,p), S≥0 and p∈{0,1}. Replacing adjacent 01 by 10 increases immediate H by S+2−p≥1, increases S by1, and changes p from1 to0. If the next letter is zero, its added H difference is 1−1=0. If next is one there is no H change and both p's become1. Either way all later S differences are positive and p is identical, so every subsequent zero contributes nonnegatively. Thus **every adjacent inversion-increasing swap 01→10 strictly increases final H**, for any prefix and suffix. This is specific to the physical one-root compiler; it does not assert the all-k extreme-matching comparison.

Fix core length n, a ones and b zeros (a+b=n, a,b≥1). The unique maximum at fixed a,b is 1^a0^b, since any unsorted pair yields an improving adjacent swap. The unique minimum is 1 0^(b−1) 1^(a−1) 0: sort only the internal letters in the opposite direction, preserving the trimmed endpoints. The minima/maxima are:
- High: H=2^n−2^a−2^b+3.
- Low for a,b≥2: H=1+2^(n−2)+2^(a−1)+2^(b−1).
- Low for a=1 or b=1: H=1+2^(n−1).

They follow directly from the recurrence; e.g. the max after a ones has S=2^a−1 and the b zero contributions sum to (2^a−1)(2^b−1)+1. For the interior min, b−1 initial zeros contribute 2^(b−1), then a−1 ones give S=2^(n−2)+2^(a−1)−1 and p=1, so the last zero contributes 2^(n−2)+2^(a−1).

For fixed n the maximum occurs at balanced a,b because 2^a+2^b is strictly minimized there. The minimum for n≥4 is

m_n=1+2^(n−2)+2^(floor(n/2)−1)+2^(ceil(n/2)−1),

also balanced. At n=4 the extreme counts a=1 or b=1 tie the minimum; for n≥5 their minimum is strictly larger, as with balanced a,b≥2 and one ≥3 the product of 2^(a−1),2^(b−1) strictly exceeds their sum. For n=2,3 the minimum is 1+2^(n−1). Consequently a target h>1 has no trimmed core at a length violating [m_n,2^n−2^floor(n/2)−2^ceil(n/2)+3]. This is a strict refinement of the source's one-sided 1+2^(n−2) bound; it supplies two exact extremal fences while leaving interior membership unresolved.

Exact finite verification used the nonnegative compiler to enumerate all 65,535 trimmed words of n=2..17, checking each fixed-content fence and both global extrema per length. The adjacent swap argument gives the universal proof.

## Three archival connections and peer
- S249 grammar via catalytic exponent rather than mean; lawful monotonicity is why clipping retains meaning.
- S249 rays via Mahler positivity and the actual H−1 index; a length cutoff is not an all-line certificate.
- S246 reset rank guard: physical order, not scalar equality, has to persist between operations.
- Peer 00f9c0cc5b0fb7cf209c9246ca1cd65fc1ab8db2 (extreme matching weighted tails) and 58bad9094b3d543081334048b7962ad9b54afa37 (all positive middle lengths through k=6). The one-apex result gets strict every-context exchange from a monotone carry state, rather than weighted placement-bin coefficients. No general tournament swap-dominance claim.

Chan–Pak remains open. The source's exact absence of H=13 in this grammar still demonstrates why improving length fences alone cannot establish the full spectrum.
