# Exact angular correction for Lorentzian join counts at every prime power

Source [Opus Nov4 S73, audited](https://github.com/eliottcassidy2000/math/commit/4884563b3211a656f42c36d640ad65b29af31ccc), [full note §5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/single_cycle_floor_crevasses_lorentzian_joins_20261104.md): literal joins H=h_x h_y+R_x R_y−e_x e_y, rooted triple bank; archive's mod3 excess was partly attributed to zero-vector mass. Here is the exact residual angular operator, including its entire prime-power spectrum. This is a local arithmetic theorem, not the unproved cycle ceiling or Chan–Pak completeness.

## Projective incidence theorem
Let R=Z/p^k, k≥1, X_k primitive vectors in R³ modulo unit scaling. Define symmetric B_k(x,y)=1[x^T J y=0], J=diag(1,1,−1). Same theorem for any symmetric unimodular pairing. The point count N=p^(2k−2)(p²+p+1) follows by dividing primitive vectors by phi(p^k). Degree D=p^(k−1)(p+1) follows by reducing a primitive linear functional to first coordinate and counting projective primitive vectors in R².

Let E_j be the matrix of equivalence mod p^j of projective points, E_0=all ones. Off diagonal, let d be largest j<k with x=y mod p^j (possibly 0). The exact number of common polar neighbors is p^d. Indeed make the two linear forms x,y by invertible change of coordinates into x=(1,0,0), y=(a,p^d,0), a arbitrary (unit if d≥1). When d=0 one can make the residual second coefficient unit regardless of a; for d≥1 the first coefficient is unit. The common orthogonal vectors have v1=0 and p^d v2=0, hence v2∈p^(k−d)R and v3 must be a unit, with unique representative v3=1. Exactly p^d choices. On the diagonal the degree is D. Thus
```
B_k² = E_0 + Σ_{j=1}^{k−1}(p^j−p^(j−1)) E_j + p^k I.
```
This uses actual named projective lines, including their depth of sharing, not independent field projections.

Let V_i consist of functions constant on fibers to X_i, and V_0 constant functions. W_i=V_i⊖V_(i−1), 1≤i≤k. Fiber size of X_k→X_j is p^(2(k−j)) for j≥1 (normalize the first unit coordinate). On W_i, E_j acts as 0 for j<i, and p^(2(k−j)) otherwise. Therefore B_k² has eigenvalue
```
p^k + Σ_{j=i}^{k−1}(p^j−p^(j−1))p^(2(k−j)) = p^(2k−i)
```
on W_i, alongside D² on constants. Multiplicities are p²+p for i=1 and |X_i|−|X_(i−1)| for later i. B_k preserves these mutually orthogonal eigenspaces since it commutes with its square, and acts there as p^(k−i/2) times a symmetric orthogonal involution. All eigenvalues of B_k² above are distinct. **The singular value of a new depth-i direction is exactly p^(k−i/2).**

For arbitrary probability masses u,v on X_k, write u=1/N+Σ u_i and v=1/N+Σ v_i by this nested orthogonal splitting. The exact zero-pair fraction and sharp scale-by-scale error are
```
u^T B_k v = D/N + Σ_i u_i^T B_k v_i
|u^T B_k v − D/N| ≤ Σ_i p^(k−i/2)||u_i||₂||v_i||₂.
```
Each coefficient is attained on the corresponding eigenspace using small signed perturbations of the uniform probability law. No assumption of uniform angular direction is made. At k=1 this reduces to the exact projective-plane polarity Gram pI+J and correction bound sqrt(p)||u−uniform|| ||v−uniform||.

## Full valuation mixture
For independent actual bank draws x,y, partition by r=min(v_p(x_i),k), s similarly. On r+s≥k the pairing is zero mod p^k, with probability1. Otherwise divide by p^r,p^s, project the primitive directions to X_(k−r−s), and the conditional zero probability is exactly the angular formula above. Sum with the actual two valuation masses. This yields the complete law of v_p(Q) truncated at k. If *also* unit scaling is uniform conditional on direction and valuation, any nonzero residue of given valuation has equal probability, obtained by difference of the successive zero probabilities divided by its number of unit lifts. Do not infer this last statement for arbitrary physical banks.

In the uniform-vector control with x,y uniform on R³, normalized target probability p^k Pr(Q=N) is
```
(1−p^(−3)) Σ_{r=0}^{min(v_p(N),k−1)} p^(−2r) + 1[p^k|N] p^(−2k).
```
Because a vector x of valuation r yields uniform pairing on p^rR. If *both* vectors are conditioned primitive, the normalized probability instead is 1/(1−p^(−3)) for unit N, and (1−p^(−2))/(1−p^(−3)) for N divisible by p: the apparent zero-residue bias reverses! This follows by fixing primitive x, choosing y's first coordinate equal to target, and excluding the all-divisible y when that coordinate is divisible. Thus zero-vector excess is not evidence of a uniform primitive model.

## Literal triple bank checks
Subset DP over all labelled tournaments through order6, deduplicating the actual triples (h,R_a starting,e_a ending), reproduces archive cardinalities 12,42,254 at orders≤4,5,6. Compute every pair's residue, choose p=3,5,7. Exact counts (N² denominator) and zero mass count:
```
order<=4, N=12
p=3: zero triples=3; residue counts [93,13,38]; P0=0.645833333, zero-mass-only prediction=0.610576923, directional correction=0.035256410
p=5: zero triples=0; residue counts [36,19,33,22,34]; P0=0.250000000, zero-mass-only prediction=0.193548387, directional correction=0.056451613
p=7: zero triples=0; residue counts [8,24,26,28,14,17,27]; P0=0.055555556, zero-mass-only prediction=0.140350877, directional correction=-0.084795322
order<=5, N=42
p=3: zero triples=7; residue counts [917,393,454]; P0=0.519841270, zero-mass-only prediction=0.519230769, directional correction=0.000610501
p=5: zero triples=2; residue counts [475,288,341,311,349]; P0=0.269274376, zero-mass-only prediction=0.268524614, directional correction=0.000749762
p=7: zero triples=0; residue counts [174,230,293,314,258,234,261]; P0=0.098639456, zero-mass-only prediction=0.140350877, directional correction=-0.041711421
order<=6, N=254
p=3: zero triples=33; residue counts [30155,17089,17272]; P0=0.467403435, zero-mass-only prediction=0.475897452, directional correction=-0.008494017
p=5: zero triples=7; residue counts [15346,11961,12384,12506,12319]; P0=0.237863476, zero-mass-only prediction=0.237385975, directional correction=0.000477501
p=7: zero triples=0; residue counts [8793,9027,9208,9283,9480,9417,9308]; P0=0.136291773, zero-mass-only prediction=0.140350877, directional correction=-0.004059105
```
The zero-mass-only prediction uses uniform nonzero projective directions: 1−(1−z)^2+(1−z)^2(p+1)/(p²+p+1). At order≤6, p3 actually has angular correction −0.008494..., p5 +0.0004775, p7 −0.0040591. Therefore even the sign of the missing correction cannot be assumed. Archive order≤7 zero count 238/2732 would predict 1.46656 ratio of zero to mean nonzero, versus their approximate 1.37 **height-window** ratio; not a matched comparison because the latter filters real heights. The exact angular law is for the full Cartesian bank, not the window-conditioned joint law.

Independent projective checks: (p,k)=(2,1): 7 points, 49 Gram checks; (p,k)=(2,2): 28 points, 784 Gram checks; (p,k)=(2,3): 112 points, 12544 Gram checks; (p,k)=(2,4): 448 points, 2240 Gram checks; (p,k)=(3,1): 13 points, 169 Gram checks; (p,k)=(3,2): 117 points, 13689 Gram checks; (p,k)=(3,3): 1053 points, 5265 Gram checks; (p,k)=(5,1): 31 points, 961 Gram checks; (p,k)=(5,2): 775 points, 3875 Gram checks; (p,k)=(7,1): 57 points, 3249 Gram checks; (p,k)=(7,2): 2793 points, 13965 Gram checks. Total 5,434 row degrees, 56,790 intersection entries (all pairs for N≤150, deterministic five-pair per row sampler otherwise). The projective theorem works in characteristic 2 too; the literal H-bank has extra parity constraints and is not uniformly distributed.

## Bridges
- S173 exceptional projective-line clock: projective quotient group structure explains congruence completeness but not real coverage. Here pair incidence has exact multiscale singular spectrum.
- S166 integral reflection Laplacian: nested row fibers require separate depth prices. Here B_k² decomposes in named reduction-fiber matrices, analogous to the former Smith correction, but over real probability vectors.
- S165 growing-slot Plancherel cutoff: separate radial mass from angular wavelet read; each layer gets a known attenuation after dividing by D, rather than an undifferentiated L² norm.
- Hardy S307 prime-power subgroup fold and Parmenides multipartition Gram: each retained tier has its own exact spectral debt. Germain S157 reaches residues by a thin finite-template bank; this result supplies the actual local occupation law once those directions and radial masses are known.

Remaining challenge: joint angular correction **conditioned on a real height window**, rather than independent Cartesian samples. That is a precise place for a tensor/large sieve estimate; no proof of full spectrum or cycle ceiling follows here.
