# S295: every odd-prime uniform continuation state has a strong one-apex representative

Historical source: [S295 construction atlas, bridges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/bridges.md). It proved five realized states mod 3 and a formal upper bound for larger moduli. This closes the exact realization question for EVERY odd prime p, with literal tournaments whose deletion of one apex is transitive.

## Result
The number of uniform continuation-equivalence classes modulo p is exactly 2p^((p-1)/2)-1. Every class admits a strong one-apex tournament, including the zero class. The result is about uniform modular continuation, not arbitrary selective moves or exact integer count landing.

Write L=p-1, d=L/2. The S295 observer is equivalent to the evaluations f_T(1),...,f_T(p-1) of the odd-cycle packing polynomial f (f(0)=0), by the integer triangular weighted-difference transform (k-1)! is invertible for 1≤k≤p-1, and D_k vanishes for k≥p). Since f has fixed parity n mod 2, its entire state is specified by that parity and the d evaluations at 1,...,d; the two parities are distinct unless all evaluations vanish. It remains to realize every vector in each parity.

## Literal one-apex words
Take a transitive m-vertex core, in its forward order, and an extra apex. Write A at a vertex beaten by the apex, B at a vertex beating the apex. A cycle through the apex is determined by an A at i, a B at j>i and a subset of intermediate vertices. Its length is odd precisely when the intermediate subset has even size; cycles cannot be disjoint since all use the apex. Thus, for t nonzero in F_p,
  f(t)=t^(m+1)[1+t^(-2)(q_(1+1/t)+q_(1-1/t))].
Here q_lambda is the sum over ordered A,B pairs of lambda^(j-i-1). Compute using registers x,q initially zero:
  A: (x,q) -> (lambda*x+1,q)
  B: (x,q) -> (lambda*x,q+x).
These are exact finite-field operations, including lambda=0. The construction below controls the q's on all nonzero lambda except 1, using a word of length divisible by L.

## Simultaneous affine group construction
For lambda nonzero, lambda≠1, A and B both have order dividing L (sum of geometric powers is zero). In the direct product of all such register systems, inverses are therefore literal positive words: replace each inverse letter by L-1 copies and reverse word order for a composite inverse. These words exist simultaneously in all coordinates.

Use functional composition right-to-left. C=A B^(-1) acts as x->x+1, q->q-x/lambda. The conjugate C_k=B^k C B^(-k) acts by x->x+lambda^k, q->q-lambda^(-k-1)x+constant. All of these are positive words of length divisible by L (using representatives k and L-k, modulo L).

For a chosen lambda0≠0,1 define U_lambda0 as a product of C_k raised to the nonnegative residues n_k=(-lambda0^(-k)) mod p, for k=0,...,L-1. Its additive x-displacement is Σ n_k lambda^k = 1[lambda=lambda0], by the multiplicative group character sum. Its q-shear coefficient is -lambda^(-1)Σ n_k lambda^(-k) = -lambda^(-1)1[lambda^(-1)=lambda0]. Constants are immaterial. The product has x multiplier one in every coordinate.

If lambda0 != lambda0^(-1), the commutator U_lambda0 U_(lambda0^-1) U_lambda0^-1 U_(lambda0^-1)^-1 is a pure central q translation, nonzero at precisely lambda0 and lambda0^-1, zero at other nonzero lambda≠1. Indeed transformations (x,q)->(x+b,q+cx+e) have commutator q-shift c*b'−c'*b, with x-displacement zero. Its two nonzero coefficients are opposite-signed nonzero inverse-lambda factors. All lengths remain divisible by L, including inverse words since inverse length is L-1 times original length.

## The quotient is a path, not a disconnected set of phases
Write r=1/(lambda−1). Reflection lambda->2-lambda becomes r->−r, and inversion lambda->lambda^-1 becomes r->−r−1. For each r=1,...,d-1, choose lambda0=1+1/r. It and its inverse are nonzero, distinct, not 1. The commutator changes the pair-sum q_(1+1/t)+q_(1−1/t) at exactly the two nonzero-coordinate slots t=r,r+1, with a nonzero coefficient in each. The exception at lambda=0 can affect the t=1 slot, but no other slot. Thus on t=2,...,d, these d-1 columns form a triangular system (solve from d downward), with nonzero diagonal. For p=3 this subsystem is empty.

The missing lambda=0 coordinate is directly controllable: the block A^L B^L is identity on every nonzero lambda≠1, but from x_0=0 increases q_0 by exactly one and returns x_0=0. B^L first resets x_0 without affecting the nonzero coordinates. Prepend A^L B^L to guarantee a first A, and in the end append B^L to reset, followed by the required number of these correction blocks. Now all pair-sums, including t=1, are arbitrary. The length m is divisible by L and the last letter is B. Consequently t^(m+1)=t. The odd f-vector can be prescribed arbitrarily by selecting the target pair-sums t²(v_t/t−1). For even n, prescribe pair-sums t²(v_t/t²−1) instead, and append one B after the final reset/correction. Every nonzero register x is zero after the central words, and x_0=0, so the extra B changes no q; m≡1 mod L and t^(m+1)=t². Both word types have first A and last B, hence the forward path through the entire core and apex is a spanning directed cycle. This proves strong realization without an order bound imposed in advance.

## Checks and archive bridges
Exact finite-field affine matrix replay at p=3,5,7,11,13,17,19,23,29,31 confirmed every central path column, its support, and nonzero entries (64 columns). The identities above are all-prime and the calculation is a check, not an extrapolation. Earlier literal n≤6 ordinal-product census already attained 49 states mod5 but only 588 of 685 mod7 with that small generator bank; the commutator construction avoids the missing states.

Three motivating archive connections: S295's exact selective hostile states/continuation quotient; S292's modular guard cylinders; S264's full odd-prime control via translations. Hardy's S303 Burnside over reflected run cycles supplied the orbit-action perspective; Klein's pair board CRT antitraces demonstrate the importance of retaining the paired actual coordinate. The new path uses the actual pair reflection and inversion, rather than assuming independent phase reads.

The full prime-power modulus question, strong exact prescribed counts, and Chan–Pak remain open here.
