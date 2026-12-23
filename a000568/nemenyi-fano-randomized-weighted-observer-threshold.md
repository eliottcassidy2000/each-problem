# Exact state threshold for weighted randomized Fano line flips

**PROVED for the finite syndrome carrier; the tournament interpretation uses only the archived order-seven identity.** Explicit historical session S33, rotation pass 1 (zero-based 47). Source: [Fano continuation spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session33_continuation_states_20261023/FANO_CONTINUATION_SPECTRUM.md).

For r≥2 let the syndrome state s∈F₂ʳ jump by each nonzero column a at independent positive Poisson rate w_a. Observe only whether s=0. For r=3 the archived Paley-line-flip chart reads H=171+18·1[s=0]. Under uniform rates it has two random observation states, while named controlled moves require eight.

## Arbitrary weights: exact observational quotient

For each dual b set L_b=sum_{a:b·a=1}w_a. The probability of a zero observation at time t starting at s is

    p_s(t)=2^(-r) sum_b (-1)^(b·s) exp(-2 L_b t).

Distinct nonnegative exponential rates are linearly independent. Thus s,t have identical one-time observation laws at every time iff their character sums on each level set of L_b agree. This also characterizes equality of the *entire observed zero/nonzero process*: if F_s is the law of first hitting zero, p_s=F_s*p_0 by the strong Markov property; Laplace transforms determine F_s because the transform of p_0 is strictly positive on positive arguments. After the first zero the remaining observed process has the same law for every start. Conversely equal process laws imply identical one-time laws. The result concerns predictive equivalence, not necessarily a Markov lumping of the hidden chain.

## How many rate marks buy back the controlled states?

Take a common positive rate w and perturb only the directions in a set A with span W of dimension k. L_b depends only on b|_W, except L_0=0. If s∉W, the character sum over each full coset of W^⊥ vanishes; omitting b=0 from its coset leaves the same sum −1 for every such s. All states outside W are therefore predictively equivalent, whatever the perturbations. Inside W no merging with outside is possible when the 2^k restrictions have distinct sums, and all 2^k inner states are separated by the character table. Achieve this generically, for example perturb k independent basis directions by small distinct powers of 2. Choose their total smaller than the unperturbed nonzero spectral rate to avoid L_0. The exact number of predictive states then is 2^k+1 for k<r, or 2^r for k=r. Consequently three independent rate marks are necessary and sufficient to recover eight predictive Fano states.

If perturbations are equal on k independent named directions, levels instead depend on Hamming weight of b|_W, and their character sums for s∈W are Krawtchouk polynomials of the Hamming weight of s. The weight-one dual sum is 2^(r−k)(k−2|s|), distinguishing all k+1 inner weight levels. Outside W is one additional state: its level sum is zero at every nontrivial restriction, unlike any inner state (orthogonality excludes identical zero vectors; the weight-k dual group alone has nonzero sum on every inner state). Thus the number is k+2 for 1≤k<r and k+1 for k=r. At k=0 it is two. For r=3 the generic ladder is 2,3,5,8; equal perturbations on an independent basis yield 2,3,4,4.

No theorem here says that all regular tournament triangles have this code identity, nor that the quotient reconstructs full labelled tournaments.

## Supporting structures and next probe
The Fano deck group, fourth-order Hamming-word blindness, and the original session's positive-state 38 versus signed-linear 19 metagraph memory are distinct examples of an operation-dependent observer. The weighted rate ladder generalizes the uniform −1/7 clock without forgetting named direction costs. It connects to [rooted-cycle observations](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-cycle-observations), [exact-vs-noisy traces](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces), and the named-rate versus weighted terminal-distance principle. Next: characterize which refinements under dependent rate marks are Markov lumpings, as opposed to merely predictive partitions.
