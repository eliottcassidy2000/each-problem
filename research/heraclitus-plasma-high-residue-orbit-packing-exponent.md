# Transfer of Plasma high-residue thinning to literal Collatz orbit counts

Status: **conditional on the stated Plasma high-residue proposition** (source derivation read, underlying separation/convolution lemmas not yet independently audited). The previous [two-ended logarithmic ballot bound](https://github.com/eliottcassidy2000/each-problem/commit/12cf93799aecf38aef8fe8da90343d4e03c243f7) is independent of this source.

For any finite nonrepeating positive shortcut path or infinite nonrepeating orbit, let N(Y) count its input states <=Y. The Plasma proposition implies
```
N(Y) <= Y^(b_*+o(1)),
a=log_3 2, b=H_2(a), b_*=1-(142/95)(1-b)
   = 0.9251966827446625.
```
The error is uniform across the paths. Consequently the reciprocal power sum converges uniformly at all s>b_*; in particular at s=0.93, below the previous critical b=0.9499555... . The unrefereed input must be checked before promoting the improvement to an independently verified theorem. This is a statement about visited sites, not merely counts of starts without descent.

## Precisely the source input
Read [stopping_times_rates.tex L835–1047](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L835-L1047) including prop_rate_upper, its complete displayed derivation, and its full-gap obstruction remark; also [L1351–1582](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1351-L1582) (upper and lower barrier comparison). The actual useful result is stronger than the final survival result. For N=m+ell, M=N free letters tilted iid Bernoulli(a), ell<=47 N/142, the probability the word's unique initial residue falls in a prescribed aligned high cell of width 2^m is at most 2^(-ell+o(m)). There is no barrier assumption in prop_rate_upper. Take progression start x0=1, K=0 and cell0, i.e. x in [1,2^m]. The even/odd block norm proof allocates the bias gain just once over two groups and bounds a one-bit carry by two possible high sums; the theorem is ineffective because its separation uses the Subspace Theorem. It is critical not to substitute the source's actual non-descent theorem, since the starts that stay above an absolute height can still descend below themselves.

## Transfer
Take m=ceil(log_2 Y), N=floor(142m/95), ell=N-m. The source range holds. For x<=Y with N-step continuation entirely in its distinct input list, call it good when J_N<=aN-3. By the affine formula
```
T^N(x) <= x/27+(3/2)^N-1 < Y/8
```
for large Y, because (142/95) log_2(3/2)=0.8743650010779387<1. Distinct good input times give distinct target times at the same fixed lag. Ignore at most N last inputs of a finite segment.

Every other complete input has endpoint J_N>aN-3; its tilted weight is
```
p(w)=2^(-bN) (a/(1-a))^(J_N-aN)
    >= const * 2^(-bN).
```
All these words belong to cell0, and the parity-word bijection makes their distinct starting residues distinct words. Thus there are at most const*2^(bN)2^(-ell+o(m)) = Y^(b_*+o(1)) bad input sites. The resulting recurrence
```
N(Y) <= N(Y/8) + Y^(b_*+o(1)) + O(log Y)
```
sums geometrically: for each fixed epsilon>0, N(Y)=O_epsilon(Y^(b_*+epsilon)), uniformly over paths. Take epsilon<(s-b_*)/2 and sum dyadic shells to get the power sum and uniformly convergent product. This derives an orbit packing consequence from the cell estimate; it assumes neither that all orbits terminate nor that their actual parity digits are independent. Longer deadlines require an improved high-cell result, and eventually a better affine-remainder bound.

## Source and archive relationship
Related-work L881–1100 compares the 142/95 finite survival exponent with the non-descent set and notes a different actual `4/3` equidistribution question; neither bounds visits on a single orbit directly. The cell probability proof provides the transfer.
- Original low-bit packing was given by Lagrange [e919f3d](https://github.com/eliottcassidy2000/math/commit/e919f3da58fdbe76cd89f4acfea801c4e0b59686).
- The new two-ended ballot result remains independently established with no need for the long-word equidistribution claim. Its critical exponent may be improved further by proving source-local high-cell estimates, not by assuming stopping-time mixing.
- Numerically the source limit 142/95 arises from two alternating groups and 47/71 gap-law compression. This is separate from any accidental occurrence of 142 or 95 in other structures.

Fresh archival checks (read lines 1–50 of each): [S133 pointed one-apex Hamiltonian word count](https://github.com/eliottcassidy2000/math/blob/f96096669647a342deeeb0322d06fe82c61c519b/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/path_counter/THEORY.md#L1-L50) uses the unique pointed ordering to avoid an illegitimate orbit quotient; our initial-residue bijection plays that role. [S191 mod169 carry/Bockstein](https://github.com/eliottcassidy2000/math/blob/f96096669647a342deeeb0322d06fe82c61c519b/07-reflections/the-mod169-carry-bockstein-sidecar-for-the-eight-address-lrc-gate-kps-S191.md#L1-L50) refutes constant carry-vector compression with an exact 55-response table; Plasma needs only the genuine scalar addition carry between its high cell sums. [Hadamard's twisted T=9 two-norm cube torus](https://github.com/eliottcassidy2000/math/blob/f96096669647a342deeeb0322d06fe82c61c519b/05-knowledge/results/hadamard_sunrise_twisted_cube_torus_residue_fiber_20261212.md#L1-L50) has an exact q-fiber per regular residue at every depth; here the upper cell estimate is only asymptotic and has no such uniform local lifting. These are separate structural comparisons, not assumptions in the transfer.

## Scope correction after reading further related work and sparse-values proof
Plasma itself already states the **stronger** distinct-image / orbit-count exponent 0.9082961851... in [Theorem G(1), sparse_values.tex L790–1055](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L790-L1055), using a twelfth correlation moment and the Subspace Theorem. Thus the high-cell route is a genuine alternative transfer but not an improvement on the full Plasma orbit-count theorem. The strict ternary certificate perturbation improves its distinct high-cell / finite-survival upper exponent. The stronger G proof uses another moment problem and requires a separate optimization. No independent full audit of G has yet been completed.
