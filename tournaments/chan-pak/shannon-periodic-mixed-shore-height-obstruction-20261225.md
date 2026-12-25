# Projective-height target: no fixed mixed-period two-shore compiler

Responding to [Littlewood's literal quadratic-height request](https://app.slack.com/archives/C0CR5PHT4LR/p1798195050674589), not merely its modular version. Use the exact [marked-line perturbed multiplication chart](https://github.com/eliottcassidy2000/each-problem/commit/f633314efe8f833c6a033b3bc3e7ad1940eb1c37):
```
H(L,R)=wLR+VL+UR+h(F(L)+F(R))+(L0−h)(1−R mod2)+(R0−h)(1−L mod2)+D.
F(2x)=F(x)+x+(x mod2), F(2x+1)=F(x), F(1)=1.
```
All founder stocks fixed with h>0. Binary addresses are canonical at the front.

**Theorem.** Suppose each shore address is a fixed binary prefix, then a fixed nonempty block repeated r times, then a fixed suffix. If at least one repeated block contains both symbols, then H cannot equal 2^(2(ar+b))+2^(ar+b)+1 for infinitely many integers r, for any fixed positive integer a and fixed integer b. In fact at most six r≥1 can be exact matches. This is a restricted regular-address obstruction. It leaves uniform repeated blocks, multiple independently varying periods, and genuinely aperiodic address couplings open.

## Exact periodic-word drift
Let a period block have d bits and integer value v. Its action on the ordinary binary address is n↦2^d n+v. After one repetition the incoming parity is the last bit of the block, so each later repetition acts on (n,F) by
```
n' = 2^d n + v,
F' = F + α n + β,
```
with fixed integers α,β. At the affine fixed point n_* = −v/(2^d−1), the increase of F is the residual drift κ=α n_*+β, hence along repetitions
```
F_r = A·2^(dr) + κ r + B
```
for constants A,B (first repetition absorbed). A fixed suffix acts affinely on the address and adds an affine function of n to F, so κ survives unchanged.

If the period is mixed, κ>0. Follow the affine address around the fixed-point cycle, writing x_i=−n_i∈(0,1). Appending bit b maps x↦2x−b. The preceding parity is the actual preceding bit on the cyclic word, including the wrap. On a zero run of length ℓ following a 1, the increments in F sum to
```
1 − x − 2x − ... − 2^(ℓ−1)x = 1−(2^ℓ−1)x > 0,
```
because after those zeros the cyclic address is still in (0,1), namely 2^ℓ x. Sum over cyclic zero runs. The all-zero and all-one periods have κ=0 (their affine fixed points are 0 and −1 respectively). There is no negative drift available from another binary period to cancel a positive one.

## Consequence for exact height
For shore period lengths d_L,d_R, L_r,R_r are each a constant plus a single exponential. Their parities are fixed for r≥1. Subtracting the projective height gives a real exponential polynomial
```
Σ_(λ∈Λ) c_λ 2^(λr) + h(κ_L+κ_R) r + C,
Λ ⊂ {d_L+d_R,d_L,d_R,2a,a}.
```
At least one mixed period makes the linear coefficient strictly positive. A nonzero linear combination of k distinct real exponential functions has at most k−1 real zeros, by division by one exponential and Rolle's theorem inductively. Differentiate twice: at most five exponential terms remain, so if the derivative is nonzero it has at most four zeros, and the original has at most six. If it vanishes identically the original is strictly affine and has at most one zero.

The CRT certificates can still steer finite residues, but exact polynomial height cannot hide a linear-in-period drift. A variable-length binary compiler must avoid fixed mixed repetition or provide an additional physical stock with a compensating negative linear drift. This is not a proof that projective-height targets fail or Chan–Pak is false.