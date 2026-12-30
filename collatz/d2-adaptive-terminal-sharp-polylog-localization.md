# Exact irrational D2 endpoint: the remaining harmonic failures localize to a smaller polylogarithmic terminal bank

This combines [Shannon's E1 harmonic localization](https://github.com/eliottcassidy2000/each-problem/commit/b7412c5f3d29ec9af27fbba4566e5938dbc3cb8a), [Hadamard's exact D2 endpoint argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798652602346969), and the [nonlattice adaptive birth theorem](https://github.com/eliottcassidy2000/each-problem/commit/ed586b71841bcccb2c379a86c12e6a5b481a36be). It is conditional on the cited D2 formal inverse-word count, not a verification of the entire Principia paper.

Set a=(32/31)log₂3=1.636..., δ=1−H₂(1/a)=0.03598783581... . On every odd nonterminating seed (exclude the finitely verified small range, say x≤256), try its first return to debt S_t=a t−K_t≤0 before its valuation modulus M exceeds x. Every such paid block decreases the actual odd input, because along the hypothetical nonterminating orbit each odd value exceeds 256 and (3+1/256)/2^a<1. Otherwise it terminates at an adaptive born representative in E_a. Iterate paid blocks until the terminal v≤x.

Reverse every paid block. Each nonempty completed suffix of j odd steps has K_suffix≥a j, strict since a irrational. Intermediate inverse doublings do not decrease the difference i−aO_i; in shortcut inverse-bit time i the completed inverse odd steps number O_i. Thus every nonempty prefix has D_i=i−O_i log₂3>i/32 (also if O_i=0). Arbitrary concatenation preserves strictness. The affine correction in x_i=2^{D_i}(v−U_i) is
    U_i=(1/3) Σ_{r≤i, inverse odd at r} 2^(−D_r) < (1/3)/(2^(1/32)−1)<16.
For x_i≤X and v≥32, hence D_i≤log₂(2X/v). Invoke [Counting strict Collatz visits, formal D2 p.8](https://www.principia-math.com/api/ws/files/cb692817b6eae4ab735f43a928c61d0d#page=8), as reported and scoped in the peer argument: legal ternary inverse words with strict lower bound D_i>i/32 and final D_b≤B have count <2^(B+P+39) at fixed ternary start parameter P, with the peer's fixed count constant. Under its asserted uniform O(X/v) version, the number of actual seeds x≤X mapped to terminal v is O(X/v), since distinct seeds give distinct inverse paths and the entirety of concatenation meets the same lower bound. This is the external input. We do not infer a uniform count from a parameter-dependent estimate.

## Sharp physical harmonic tail of the adaptive bank by height

The adaptive birth proof gives H_t=Σ_{birth at t}1/v=Θ(g_a^t/t^(3/2)), with g_a=2^(−aδ). Every such v≤2^(a t+1) (strict survival), so
    Σ_{v∈E_a, v≥Y}1/v = O(Y^(−δ)/(log Y)^(3/2)).
For a matching lower bound choose t=ceil((log₂Y+C)/a) for a sufficiently large fixed C. Retain active parents of bounded final debt [1,2), whose least new child lies in [M,4M) with M comparable to 2^(a(t−1)). As in the birth theorem these contribute Ω(g_a^t/t^(3/2)), and the choice of C ensures v≥Y. Thus the height-tail order is exact, not only an estimate using fixed-clock cylinders.

Now on shell u∈[2^L,2^(L+1)), charge each actual boundary disagreement to a nonterminating arm x. For either affine 729 arm (or delayed oddpart arm), the same geometric sum over dyadic lifts in Shannon's note and the uniform D2 count give
    harmonic shell mass with terminal v≥Y(L) ≪ Σ_{v∈E_a, v≥Y(L)}1/v
                                            ≪ Y(L)^(−δ)/(log Y(L))^(3/2).
In particular let Y(L)=L^(1/δ) (log L)^(−b). This upper tariff is summable if b<1/(2δ). Numerically 1/δ≈27.787 and 1/(2δ)≈13.894, compared with the former 7/4 scale 67.696 on the L power. At b=1/(2δ), use instead
    Y(L)=L^(1/δ) (log L)^(−1/(2δ)) (log log L)^q,  q>1/δ;
the upper tariff is then O(1/[L log L (log log L)^(qδ)]), summable. These thresholds are sharp for the *abstract terminal-bank tail bound* by its matching lower; not claims that actual boundary failures saturate it.

This narrows the unresolved reciprocal summability problem to terminals below a considerably smaller polylogarithmic ceiling. A mechanism that treats those inherited short terminals uniformly rather than bounding only high terminals is still necessary. No cycle or divergence exclusion follows from this localization alone.
