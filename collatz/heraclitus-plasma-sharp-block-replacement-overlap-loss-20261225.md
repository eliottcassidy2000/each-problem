# Plasma stopping-time rates: sharp square-root block replacement cost

Read actual pinned [stopping_times_rates.tex L351–620](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L351-L620). This includes the triple-centered correlation operator, Young exponents 71/24 and 47/71, integer-lower-mass law and three-modulus convolution certificate (I read the algorithm and checks, did not independently rerun its 3^16 computation), perturbation estimate, ternary highest-digit induction, block replacement lemma, and beginning of its block numerator law. The source uses an O(2^E) cost to sum over consecutive intervals of length Ω. A direct positivity argument cuts this to O(2^(E/2)), and this exponent is optimal in the general lemma, even with exactly uniform binary digit law.

## The sharper lift inequality

Let G be a finite cyclic group, c have order ≥Ω, and let nonnegative measure μ on the nonnegative integers be supported on K nonempty intervals I_j=[jΩ,(j+1)Ω), with j allowed to be sparse. Let μ_j be the measure obtained by shifting the restriction to I_j back by jΩ. Assume μ_red=Σ_j μ_j, on [0,Ω), is pointwise dominated by the given digit law Z. Let f≥0 on G. Write F_j=f*(c μ_j), where c μ_j denotes push-forward under multiplication by c. Then

    f*(c μ)=Σ_j τ_(jcΩ) F_j,
    Σ_j F_j=f*(c μ_red) ≤ f*(c Z).

For every 1≤p<∞, positivity and Hölder give

    ||f*(c μ)||_p ≤ K^(1−1/p) ||f*(c μ_red)||_p
                    ≤ K^(1−1/p) ||f*(c Z)||_p.

Indeed ||Σ τ_jF_j||_p^p≤K^(p−1) Σ||F_j||_p^p≤K^(p−1)||Σ F_j||_p^p. Translation preserves norm; the second inequality uses pointwise nonnegativity. For p=∞ use factor K. More sharply K in this argument can be replaced by R=max_x #{j:F_j(x−jcΩ)>0}, the actual overlap multiplicity of the lifted convolutions. If f is invariant under translation by cΩ, no penalty occurs at all, because the translated F_j coincide with F_j. This proof needs neither an order divisible by Ω nor equal masses in the blocks.

Apply the source's *single-block* replacement inequality at E=0 to μ_red. With counting norms (α₀=2/r_β−1),

    ||f*(c μ)||₂ ≪ √K ||f||₂^(1−α₀) ||f*(c U_Ω)||₂^α₀.

Since K≤ceil(2^E), this replaces 2^E by 2^(E/2) uniformly, keeping precisely the source interpolation exponent. It halves the worst deviation-exponent charge of this step. It does not by itself improve the headline 47/142 rate fraction, since the source's block-deviation charge is subexponential. Actual independence and the source's separation inputs still matter.

## Sharpness already at fair binary noise

Take odd K≥3, Ω=2^a, M≥Ω, c=1 and a cyclic group of order >K(M+Ω) so all supports below fit without wrap. Put f uniform on {0,K,...,(M−1)K} and μ uniform on {0,K,...,(Ω−1)K}. Because gcd(K,Ω)=1, μ_red is exactly U_Ω. At Ω≥K the interval block count is precisely K, since the listed progression cannot skip an entire Ω-cell and its last point lies in block K−1. Yet as first M/Ω→∞, then Ω/K→∞,

    ||f*μ||₂ / ||f*U_Ω||₂ → √K.

For a literal convolution of uniform progressions of the same step, lengths M and n≤M, the sum of squared raw multiplicities is
    W_M(n)=M n²−(n³−n)/3
(the plateau of height n and two endpoint triangular ramps). Thus ||f*μ||₂²=W_M(Ω)/(M²Ω²). For f*U_Ω decompose by residues r modulo K before convolving, with n_r=|{0≤x<Ω:x≡r mod K}|. Distinct residues have disjoint supports, so ||f*U_Ω||₂²=Σ_r W_M(n_r)/(M²Ω²). The squared ratio tends to Ω²/Σ n_r² as M→∞. Since n_r=Ω/K+O(1), this tends to K as Ω/K→∞. This establishes sharpness for growing K as well, by selecting successive large Ω,M. Consequently one cannot remove the lift penalty without extra information distinguishing physical lift placements. An exactly uniform marginal is not enough.

87 exact progression checks with K=3,5,7,9,11, Ω=4..256 and M=Ω,2Ω,10Ω gave squared ratio/K up to 0.9774979367. Reproducible integer check:
```js
let checks=0;
for(let K of [3,5,7,9,11])for(let a=2;a<=8;a++)for(let M of [2**a,2**a*2,2**a*10]){
 let O=2**a;if(O<K)continue;let A=BigInt(M),N=BigInt(O);
 let n=Array.from({length:K},(_,r)=>BigInt(Math.floor((O+K-1-r)/K)));
 let W=q=>A*q*q-(q*q*q-q)/3n;
 if(W(N)>BigInt(K)*n.reduce((s,q)=>s+W(q),0n))throw Error('overlap');checks++
}console.log(checks)
```

Three fresh archive roots read: [Tate norm distribution ledger](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/tate_norm_digit_integral_transfer_20261209.md) separates aggregate norm conservation from a chosen route; [golden named overlap simplex](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/kaczynski_golden_phase_overlap_uniform_simplex_20261211.md) retains simultaneous physical channels instead of independent marginal overlaps; [arithmetic-decorated quasirandom operator](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/quasirandom_arithmetic_structure_20261029/PROOFS.md) explicitly distinguishes unequal named fibers from a pooled norm. [Lagrange’s central-count refinement](https://github.com/eliottcassidy2000/math/commit/b74fef26f6a9243fdffa6801c32667406b7fbd2b) gives more precise smoothing under an aligned layer register; this proof instead addresses different lifts of the same marginal, whose perfect alignment is not generally available. No unrestricted Collatz proof. Next actual source L621.
