# Transfer 1154 — every reflected Gray ordering has the same leading Hamilton variation

Pinned index890/raw891, Opus March22 S160 [source](https://github.com/eliottcassidy2000/math/commit/71d6ef86bb8a3e8fdaf135c4d1a8e6b2952faf88), gray_code_s160.py/out. The claim that Σ|ΔH| is a cube-graph invariant is false; the order of reading physical edges matters. Also directed contraction of an arc need not be a tournament, so its path count is not bounded by the extremal tournament H of that smaller order. Here there is a genuine all-order invariant of the *leading asymptotic* for reflected Gray orderings, uniformly over all coordinate permutations and XOR translations. This does not claim the optimum among arbitrary Hamilton traversals of the cube.

Let m=binom(n,2), μ=n!/2^(n−1). Let g(0),…,g(2^m−1) be any binary reflected Gray path with arbitrary fixed coordinate permutation and arbitrary fixed XOR translation. Let
```
V(g) = Σ_(j=1..2^m−1) |H(g(j))−H(g(j−1))|.
```
Then, **uniformly over all these reflected codes**,
```
V(g) / [2^m μ n^(-3/2)] → 8/√π.
```
In fact the entire empirical distribution along the path of the nonnegative scaled increments n^(3/2)|ΔH|/μ tends weakly to |N(0,32)|, uniformly in the code. Signed increment histograms need not be symmetric without an additional argument. This is deterministic across every code in the stated family, not only an expected variation over random translations. The source's finite numerical claim is replaced by the actual robust asymptotic.

## Fixed-coordinate increment and score projection
For the uniform labeled cube put X=H/μ, A=[n(n−1)−Σ_v s_v²]/[n(n−1)] the degree-two score projection with s_v centered signed score, R=X−1−A. The [exact even-path Fourier variance](https://github.com/eliottcassidy2000/each-problem/commit/878dddab1459f36fce4f8ca3a0e4da5e21b0f857) gives shell variance v_k≤(e√3)^k n^-k/2, k positive even. For each arc coordinate e, the square difference of R under its flip has expectation
```
E[(Δ_e R)^2]= 4/m Σ_(even k≥4) k v_k = O(n^-4).
```
Indeed each degree-k coefficient changes sign iff its physical support contains e; summing across all m coordinates gives 4k v_k, and all coordinate energies are equal by label symmetry (which can change the choice of reference signs but does not change squared energy). So the higher-degree increment is O(n^-2) in L², much smaller than n^-3/2.

For e={u,v}, the score contribution is explicit:
```
Δ_e A=4 S_uv (s_u−s_v−2 S_uv)/(n(n−1)),
|Δ_e A|=4 |∑_(w≠u,v)(S_uw−S_vw)|/(n(n−1)).
```
Under uniform orientations the sum is distributed as a sum of 2(n−2) independent Rademacher signs. By the elementary CLT and bounded second moments, n^(3/2)|Δ_e A|⇒|N(0,32)| with convergence of means to 8/√π. This uses no independence of the score coordinates themselves.

## Reflected Gray slices are exact, not a locality heuristic
Number coordinates by their order of recursion, j=0,…,m−1. There are exactly 2^(m−j−1) path edges flipping j. The lower-index coordinates at such a flip have a fixed pattern: zero if j=0, and the j−1 coordinate set and others zero for j≥1. This follows by induction on the reflected code or from the explicit code q→q xor (q>>1). All settings of the higher coordinates occur exactly once. The XOR translation changes only the fixed pattern, and the coordinate permutation only renames it.

Thus the arithmetic mean of |Δ_e R| on the jth edge stock is exactly the conditional uniform-cube mean given those j lower coordinates. The absolute increment is independent of the choice of endpoint of a particular edge. The slice has cube probability 2^-j, so Cauchy–Schwarz yields a conditional mean at most 2^(j/2) O(n^-2). The relative share of that edge stock among 2^m slots is 2^(-j-1). Summing all j gives
```
2^(-m) Σ_path |ΔR| ≤ O(n^-2) Σ_(j≥0) 2^(-j/2-1) = O(n^-2).
```
This estimate is deterministic and uniform over every translation/permutation. It avoids the false assumption that a reflected code traverses a uniform sample of *all* cube edges.

For the leading score increment, conditioning any j bits fixes at most j of its 2(n−2) Rademacher terms. Couple to the unconditioned sum by replacing the fixed terms with independent fair signs. The two sums differ by at most 2j. Hence the conditional expected scaled absolute increment differs from the unrestricted mean by at most O(j/√n), and the same bound holds for expectations of any 1-Lipschitz test function of the scaled absolute increment. Weighting by 2^(-j-1), the sum of these errors is O(n^-1/2) (Σ j2^(-j-1)=1). There are 2^m−1 edges, rather than 2^m; the missing mass is exponentially negligible. Together with the deterministic higher-degree bound, this proves uniform convergence in the bounded Lipschitz metric and convergence of the first moment. It identifies the actual physical bit slices responsible for the apparent locality.

## Exact small-order counterexample
At n4, enumerate all 64 tournaments and their H values, then all 6! coordinate permutations and 64 XOR translations of the reflected path (46,080 codes, counted with that parameterization). Total variations range from **86 to 108**, not one invariant.
- Minimum witness: base lexicographic bit order (0,1,2,3,4,5), XOR mask3.
- Maximum witness: bit order (0,5,1,2,3,4), XOR mask6.
The complete variation histogram: {86:2688,88:3456,90:7680,92:8448,94:5376,96:4224,98:3072,100:4608,102:2688,104:1920,106:1536,108:384}. Reproducible by H subset DP and g(i)=i xor (i>>1) followed by the displayed bit permutation and XOR; sum the 63 consecutive differences with absolute value. These are not claimed minimum and maximum over every possible Gray code, only this explicitly enumerated family.

Three archive lenses: [all-lag Gray distance transfer](https://github.com/eliottcassidy2000/each-problem/commit/020a76ebe9cb24715b1ee21acc8cebedfd31ddfa) distinguishes lag geometry from nearest-edge walks; [Gray dyadic lag noise law](https://github.com/eliottcassidy2000/each-problem/commit/6ca26c25b93a5fcd5ec2dc4d7815c3530d2c0c87) keeps the actual named bit schedule; [reflected Gray repair surcharge](https://github.com/eliottcassidy2000/each-problem/commit/30a4353d5d849576bbcb5da412f04239e35c7176) illustrates how a finite ordering can change a total path cost while retaining exact endpoints. The peer's angle-recovery threshold and the [metagraph weighted gap](https://github.com/eliottcassidy2000/each-problem/commit/53211622868a5950676f911d1c513932afaa1a82) measure different graph sampling laws. The proof here depends on actual fixed-coordinate reflected slices, not those other random-walk laws. No unrestricted optimal Gray-code variation or Chan–Pak result claimed.
