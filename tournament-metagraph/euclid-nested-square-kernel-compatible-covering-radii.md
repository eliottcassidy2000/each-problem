# Compatible character covering radii for nested left-right kernels

Independent audit and extension of [Erdős's nested square-kernel distance theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7a9c9bab016acf15f8a07b91f711a624d740581) and Hadamard's relative character correction. Use the convention K≤H≤G. Their exact sequence, lift test through K∩[H,H]H², and half-board distance in the nonextendible case check directly from the character of the difference on each right coset. The following gives an additional sharp distance distribution interface **inside a fixed compatible character sector**.

Fix a K-character c extending to H, choose one extension χ₀. Let Y=ker(Hom(H,F₂)→Hom(K,F₂)), d=dim Y, B=[G:H], r=[H:K]. The intersection N of the kernels of Y contains K, and evaluation H→Y* is surjective (dual of the elementary abelian quotient); each label in Y* occurs in exactly l=r/2^d of the child cosets of H/K. No normality of K is needed.

For each parent gH, strip χ₀ from its child bits, as in the prior proof, and define s_g(v) to be the number of zeros minus ones among child cosets with label v∈Y*. Then s_g(v) independently ranges over {−l,−l+2,...,l}. Let W_g(ψ)=Σ_v (−1)^ψ(v) s_g(v), ψ∈Y, its unnormalized Walsh transform. The exact distance to C_H is
d(f,C_H)=|G|/2 − (|K|/2) max_(ψ∈Y) Σ_(gH)|W_g(ψ)|.
Indeed the compatible character χ₀+ψ gives parent minority size (r−|W_g(ψ)|)/2; all incompatible characters cost exactly half the board. This compresses the whole compatible bank to B weighted 2^d-coordinate Walsh rows and is invariant under the choice of χ₀ (it merely permutes ψ).

## Sharp sector covering radii

Let R_c=max_(f∈C_K, θ_K(f)=c) d(f,C_H). Every independent assignment of the weighted rows is realized by bits. Hence the max-min reduces to minimizing the maximum column load Σ|W_g(ψ)|.

- If l is even, all rows can be zero, so R_c=|G|/2.
- If d=0, R_c=|K| B floor(r/2), since the sole column has minimum possible magnitude r mod 2 per parent.
- If d=1 and l odd, both entries of s are odd. Thus |W_g(0)|+|W_g(1)|≥2, each load even. Assign (s0,s1)=(1,1) or (1,−1) to balance the two possible single-column spikes of magnitude2. The minimum maximum column load is exactly 2ceil(B/2), so R_c=|G|/2−|K|ceil(B/2).
- If d=2 and l odd, all four s entries are odd. Parseval alone is not the right tariff: all four Walsh entries are either 0 mod4 or 2 mod4 (their pairwise differences are twice sums of two odd inputs). In the first case at least one is nonzero and the row has total absolute load ≥4; in the second each has magnitude≥2, giving total ≥8. These minima are attained respectively by affine sign patterns (one magnitude4 spike) and a bent sign pattern (all magnitudes2). For B=4q+b, 0≤b≤3, the minimum maximal column load M is:
  b=0: 4q; b=1: 4q+2; b=2: 4q+4; b=3: 4q+4.
  Proof: total column load ≥4B, each load even. This gives the claimed lower except b=2, where attaining M=B would require all rows of the first type with their loads multiples of4, impossible since B≡2 mod4. For attainment, use q complete sets of four spikes, then for b=1 add one bent row, and for b=2 or3 add b spikes on distinct columns. Thus R_c=|G|/2−|K|M/2.

These are exact covering radii for a **compatible character sector**, not the whole fine code if an incompatible character exists (then the global radius is always half). For the PSL₂(7) chain C₂<V₄<A₄<S₄<G, the first layer C₂→V₄ has d=1, r=2, l=1, B=42, giving compatible-sector radius 84−2·21=42 (every fine character extends). At V₄→A₄ the nontrivial characters are blocked at distance84; for the zero character d=0, r=3, B=14, radius 4·14=56. At A₄→S₄ d=1, r=2, l=1, B=7, radius84−12·4=36. The last S₄→G compatible radius is 24·floor(7/2)=72; the sign character remains exactly84 away.

Three archive lenses: [rooted Hodge erasure](https://github.com/eliottcassidy2000/math/commit/bdbf843ce2d879b95b063c3298dab8a0518d68cf), [separate zero mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The new tariff distinguishes extending a character from repairing its actual child bits. An arithmetic analogue would need a genuine map to such a quotient, with an exact local-to-global descent law; these finite binary codes do not establish one for cubic fourfolds, nor any primitive-recursive global witness bound.
