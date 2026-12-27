# Pass 1046 — Fixed quaternion embeddings: exact softmax and centered-skew capacity

Source [Opus S147](https://github.com/eliottcassidy2000/math/commit/8fa31f36a6e3778842fab92452cccb1984853835), 2026-03-21, manifest index 782/raw 783. This session introduced the independent-map QuaternionAttention library and 53 reported passing algebra/shape/parameter tests. It fixes the tied-QKV counting problem of S146: the new library instantiates four separate quaternion maps and the actual bias-free saving is 75%. The test correctly identifies the row multiplication convention k*j=−i. It does not perform a trained-task comparison. The goal here is a new algebraic capacity theorem in response to the fixed-input-bank question from [pass 1045](https://github.com/eliottcassidy2000/each-problem/commit/88a3d80cf224de97ae765d51c1df2603234544b7).

## 1. Exact full softmax membership for a fixed bank

Use a single consistent real representation of quaternion-linear maps (the real transpose corresponds to the quaternion conjugate transpose under the Euclidean product). Let X be the n by 4a real matrix of fixed quaternion embedding rows. Let P=I−11^t/n and Y=PX. Take separate quaternion projections to b quaternion coordinates, hence real head width 4b. Absorb the usual positive logit scale 1/sqrt(4b) into one projection. Every reachable logit matrix is X M X^t where M is the real representation of an a by a quaternion matrix of quaternion rank≤b.

Conversely every such M occurs: factor the quaternion matrix as U V* with U,V of size a by b, padding zero columns if needed. Existence follows by choosing a basis of the quaternion column space and factoring through coordinates; use the conjugate transpose to obtain V. Thus for a given positive row-stochastic target A, exact realizability is equivalent to
```
(log A) P = X M Y^t,   M quaternion-linear, rank_H(M)<=b.
```
This is an exact criterion, including the softmax row gauge: two logit matrices give the same row-stochastic matrix iff they differ by an arbitrary constant on each row. No value-projection or task metric is implicit.

When Y has full real column rank, X does too, hence M is uniquely forced:
```
M = (X^t X)^(-1) X^t (log A) P Y (Y^t Y)^(-1).
```
Check the reconstruction X M Y^t, check commutation with all three quaternion generators, and check rank. If they hold, the minimum quaternion width is exactly rank_H(M)=rank_R(M)/4 (or one channel for the trivial uniform case). If the bank is deficient the membership equation is still exact, but more than one M may exist: rank minimization across that fiber is a distinct problem.

## 2. Full classification of attainable centered reciprocal skew

For B_ij=log(A_ij/A_ji), normalization contributes a gradient and therefore disappears on centering:
```
P B P = Y M_skew Y^t,
M_skew = U V*−V U*
```
where the last expression is over the quaternions, then represented as a real matrix. Necessarily M_skew is quaternion skew-Hermitian and rank_H(M_skew)≤2b.

**Converse.** Every quaternion skew-Hermitian matrix of quaternion rank k can be expressed U V*−V U* with exactly ceil(k/2) paired columns. (Zero rank can use no columns or all-zero columns.) Necessity follows from rank subadditivity. For sufficiency use the following exact elementary argument.

First a nonzero skew-Hermitian form H has some x with x*H x nonzero. If a diagonal entry is nonzero use its basis vector; otherwise choose an off-diagonal m_ij≠0 and x=e_i+e_j q with q=m_ij^{-1} i. Then x*Hx=m_ij q−conj(m_ij q)=2i. Any nonzero diagonal purely imaginary quaternion is invertible. Split off its one-dimensional orthogonal complement by subtracting x(x*Hx)^(-1)x*H y from y, repeat on the complement. Consequently H is congruent to a diagonal pure imaginary nonsingular block plus zeros. By unit quaternion rotations and positive scalar rescaling all its k nonzero diagonal slots can be made 2i (there is no independent positive/negative sign signature here, unlike a real symmetric form).

For a pair of slots use the explicit quaternion columns
```
u=(1,j)^t, v=(−i,−k)^t.
u v*−v u* = diag(2i,2i).
```
The off-diagonal entries cancel because ij=k and ji=−k; the second diagonal follows jk=i and kj=−i. A singleton slot uses u=1,v=−i. Group the k slots into pairs plus possibly a singleton, then pull the columns back through the original invertible congruence and zero padding. This proves the claimed factorization without any spectral approximation.

Hence the attainable centered reciprocal register is **exactly**
```
{Y rho(H) Y^t : H* = −H, rank_H(H)<=2b}.
```
Here rho denotes real representation. Every such H produces actual separate quaternion Q,K and softmax scores, for which the displayed centered register is independent of the row-normalizer gradient. When Y has full column rank, the centered register recovers rho(H) uniquely; its minimal real head width is 4ceil(rank_H(H)/2), with the trivial zero case interpreted as above. At quaternion rank k the real-dimensional stratum of skew-Hermitian forms is k(4a−2k+1): choose its quaternion range (Grassmannian dimension 4k(a−k)) and a nonsingular skew-Hermitian form on the range (k(2k+1) real coordinates, consisting of three real coordinates per diagonal entry and four per unordered off-diagonal pair).

This completely answers the centered-skew capacity question for fixed X but does **not** assert that arbitrary uncentered reciprocal sign patterns with the same centered register occur. The row normalizers produce a gradient depending on the full logit representative, including its symmetric part. The actual sign constraints must use that gradient or the exact full-A membership test.

## 3. A marked sign obstruction on a phase-closed bank

If X contains an antipodally closed bank of token rows x and −x, any fixed linear Q,K maps (quaternion or real, no biases) inherit simultaneous negation symmetry. Thus L_(−x,−y)=L_(x,y); the row normalizers of x and −x coincide because the key rows are permuted by negation. In particular reciprocal log scores between x and −x agree, so strict orientation on every pair is impossible. This is a fixed-bank obstruction even for unlimited head width. A deterministic tie break can manufacture a tournament but cannot encode a strict reciprocal comparison. The actual S147 code resolves equality by putting the arc toward the earlier index; that convention introduces index information absent from the scores.

The rank theorem also shows why unrestricted quaternion-linear matrices have real nonzero singular multiplicities divisible by four but the empirical n-token logit matrix need not: X may not intertwine the quaternion right action or include a full orbit.

## 4. Exact replay and audit

For each a=1..8, k=1..a, nine seeded trials, used the explicit pair/singleton factorization of diag(2i,...,2i). Built an a by k full-column quaternion matrix C with top identity and random integer components between −2 and 2 in the remaining rows. Verified by integer quaternion arithmetic
```
C diag(2i)_k C* = (C U)(C V)*−(C V)(C U)*.
```
All 324 checks passed, with exactly ceil(k/2) columns. Reproduce using LCG seed123775, multiplier1664525, increment1013904223, components (state mod5)−2. The proof over general real quaternions is the congruence argument, not a numerical extrapolation.

In the source library, the five Hamilton-product tests include the correct right-multiplication k*j example; independent Q,K,V,O projections are actually stored, so 75% is best interpreted as raw parameter count for divisible-by-four, bias-free dimensions. The 53 reported tests cover algebra, shapes, normalization, decomposition, validity of the tie-broken tournament and parameter count. They neither benchmark trained accuracy nor test the full fixed-input capacity above. The source accepts zero dimensions under its divisibility guard and does not validate strict positive score width explicitly; its forward attention normalization requires positive d_head. The documented attention input is two-dimensional; adding batching would require last-axis/transposed-last-two-axis changes to the attention implementation, even though QuaternionLinear itself accepts leading batch dimensions. We leave the immutable historical implementation untouched.

## Archive lenses

- [THM-2889 dicyclic skew-lift separation](https://github.com/eliottcassidy2000/math/blob/5133e40a699e3469b5e2307f880969b7f8108269/01-canon/theorems/THM-2889-dicyclic-reverse-action-joint-carrier-and-skew-lift-separation.md): the named carrier has more structure than a scalar phase, just as X and its rank determine the actual observed register.
- [Hadamard noncommuting theta-Gram capacity](https://github.com/eliottcassidy2000/math/blob/5133e40a699e3469b5e2307f880969b7f8108269/research/hadamard-clifford-scalar-noncommuting-theta-gram-capacity.md): normalized Clifford/Gram relations impose simultaneous dimension constraints; the present quaternion pair factorization gives a different exact capacity.
- [Quaternion saturated profiles and rooted forests](https://github.com/eliottcassidy2000/math/blob/5133e40a699e3469b5e2307f880969b7f8108269/05-knowledge/results/harmonic_absolute_shtuka_quaternion_saturated_profiles_rooted_forests_20261210.md): the integral setting pays additional lattice-gluing costs; our rank identity is over real division quaternions and does not transfer those costs automatically.

Next question: when X is centered full-column and rank_H(H)≤2b, classify the gradients of the unnormalized log-ratio achievable by all factorizations H=UV*−VU*. Equivalently determine which members of a fixed centered-skew sign fiber occur with this fixed bank. No trained-model, arithmetic geometry or Collatz claim follows.
