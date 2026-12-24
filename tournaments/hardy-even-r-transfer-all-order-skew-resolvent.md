# The archived even-r transfer identity, all orders

Archive index 77: [Opus S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62613). The remaining even-r powers gap closes by a formal transfer factorization, not numerical spectral analogy. Continue [S20's weighted c-tournament identity](https://github.com/eliottcassidy2000/each-problem/commit/8b60c00afd4964b3235673674c32daeb0be20a46).

Set A=r(J−I)+S, S skew and diagonal zero, with outside outgoing vector r1+s_a, incoming r1−s_a. Work on squarefree core ring. Put w=X(I−SX)^−1 1, G=1ᵀw, F_a=1+s_aᵀw. As before, the diagonal update −rI disappears because a repeated vertex variable vanishes. Sherman–Morrison on the rank-one rJ update gives
```
v=X(I−AX)^−1 1=w/(1−rG),
B_a=F_a/(1−rG),  1+2r·1ᵀv=(1+rG)/(1−rG).
```
Substitute into S20:
```
M_ab(r,x)=F_a F_b/(1−r²G²).
[r^(2l)] M_ab= F_a F_b G^(2l),   [r^(2l+1)] M_ab=0.
```
Hence for every marked subset, every odd r coefficient vanishes integrally. This is stronger than the archived scalar symmetry, and holds in all characteristics when S is alternating.

What is counted: G is the signed sum over all nonempty core paths. Reversing paths with an odd number of edges pairs opposite signs; consequently G has only odd cardinality terms (over the integers, and by polynomial identity after any base change). Thus each even r coefficient is a pack of an even number of ordered odd-block skew paths, alongside at most two distinguished outside-start paths. This keeps physical disjointness via squarefree multiplication. It is an exact coefficient-level map, not an eigenvalue formula: the ordinary scalar matrix inverse permits revisits and is not the claimed evaluation.

## Replay
For 30 sampled skew integer boards at each order 3..8, r=−3,...,3, directly enumerate all weighted paths into port a and out of b; compare every marked subset's alternating convolution to the independent skew path series formula. 26,460 exact equalities; includes negative and zero arc weights.

## Archive lenses
[Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342), and [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) suggest the parity and support separation. [Littlewood's exact defect polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c5cebff5c80bae39516fa5ab6c9fc81a2197bedf) likewise charges the actual no-revisit cost. The common-core r-coefficient identity does not settle sharpness of the 2k+1 unmarked cumulant deck threshold.
