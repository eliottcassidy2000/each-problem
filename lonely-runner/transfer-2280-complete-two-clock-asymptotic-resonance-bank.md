# Transfer 2280: complete rational-port classification of two-large signed-support limits and a finite Bernoulli–Dedekind extremum bank

Source [codex June19 S23, HYP-2632/T880](https://github.com/eliottcassidy2000/math/commit/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c), actual [Dedekind phase script](https://github.com/eliottcassidy2000/math/blob/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c/04-computation/lrc14_two_large_dedekind_phase_codex_s23.py), [primary repeated-character script](https://github.com/eliottcassidy2000/math/blob/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c/04-computation/lrc14_repeated_character_kernel_codex_s23.py), [hypothesis](https://github.com/eliottcassidy2000/math/blob/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c/05-knowledge/hypotheses/HYP-2632-lrc14-repeated-character-kernel.md), and [reflection](https://github.com/eliottcassidy2000/math/blob/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c/07-reflections/lrc14-two-large-dedekind-phase-codex-s23.md) read. The source asks for a signed two-large physical tail estimate, starting from an unweighted residue kernel. Following the exact one-to-one lag law of [transfer 2279](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), we give an explicit quantitative finite-port approximation for EVERY pair of large integer clocks with fixed small core, classify all their possible common-large limits, and solve the complete asymptotic extremum problem for the previous five actual repeated-residue cores. No uniform arbitrary-core or multi-large Lonely Runner bound is inferred.

## 1. Explicit dissociated remainder and bounded rational ports

Let q≥2, E a fixed finite set of positive core offsets, s=|E|+2 and ambient d≥s. Let h=d−s, T⊂{1,...,q−1}, μ_T=1−|T|/q, g_T(x)=|T|/q−1_{sector(x)∈T}. Put f_T(t)=product_{e∈E}g_T(et), A_E=Σ_{e∈E}e and W_h=Σ_T μ_T^h. The exact signed support contribution with outsiders M,N is
    C(M,N)=∫_0^1 Σ_T (−1)^|T| μ_T^h f_T(t)g_T(Mt)g_T(Nt) dt
by the marked conditional Möbius compiler, as proved in transfer2279.

For H≥1, let g_H be the ordinary degree-H Fourier projection of g_T. Since g_T has mean zero, variance≤1/4 and total variation≤q,
    ||g_T−g_H||_2≤q/(π√(2H)), ||g_T||_2,||g_H||_2≤1/2;
    Σ_(0<|n|≤H)|ĝ_T(n)|≤q(1+log H)/π.
These follow from the elementary step-function coefficient bound q/(2π|n|), the tail sum of 1/n², and the harmonic bound. Since multiplication on the circle by a nonzero integer preserves uniform measure, Cauchy–Schwarz and telescoping the two products show that replacing both g factors costs at most
    E_H=W_h q/(π√(2H)).
No uniform approximation of the discontinuities or Diophantine exclusion is needed. Also f_T has total variation≤q A_E (telescope the product across its jumps, other factors have absolute value≤1), hence |f̂_T(k)|≤q A_E/(2π|k|) for k≠0.

If all low combinations |nM+mN|>K for 0<|n|,|m|≤H, the integral of the low polynomial is bounded absolutely by
    E_HK=W_h q³ A_E (1+log H)²/(2π³ K)
by summing the weighted Fourier products. Thus |C|≤E_H+E_HK: this is the dissociated case with a precise finite threshold, not merely an asymptotic heuristic.

Suppose instead min(M,N)>2HK and some low combination has |nM+mN|≤K. Its signs must oppose. Reduce the pair to a unique primitive direction (B,−A), gcd(A,B)=1, positive A,B≤H, with bounded integer lag
    ℓ=B M−A N, |ℓ|≤K.
For any other low pair (n,m) not parallel to (B,−A), the integer An+Bm is nonzero, and
    A(nM+mN)=(An+Bm)M−mℓ.
Consequently |nM+mN|≥(M−HK)/H>K. Hence all low resonances except multiples of this single primitive direction are separated. The corresponding exact torus model is
    L(A,B,ℓ)=∫∫ Σ_T (−1)^|T| μ_T^h f_T(t)g_T(Ay+ut)g_T(By+vt) dy dt,
where integers u,v solve Bu−Av=ℓ (exist by coprimality). Any such pair is equivalent by a t-dependent common translation of Haar y, since solutions differ by (A k,B k). Both outsider marginals are uniform, because their y slopes are nonzero integers. Low Fourier modes along the primitive direction have identical physical and model t frequency; all other model modes vanish after y integration, and physical modes cost at most E_HK. Applying the same tail replacement also on the model gives the uniform bound
    |C(M,N)−L(A,B,ℓ)|≤2E_H+E_HK.
For any prescribed tolerance choose H first and K second. Above 2HK both clocks either have small contribution, or are within that tolerance of one of the finitely many explicit models with A,B≤H and |ℓ|≤K. This specializes the saturated-relation idea to an exact, elementary and quantitative two-clock port, without assuming that two unrelated large coordinates are automatically independent.

In particular every subsequential limit with min(M,N)→∞ is either0, or a model L(A,B,ℓ). If no fixed combination is bounded infinitely often, the dissociated estimate tends to0 by choosing H,K; otherwise a further subsequence of a convergent sequence has a constant primitive lag, and the finite-mode argument tends to the model. Conversely each primitive lag model is realized as a limit along the integer line M=A k+u,N=B k+v as k→∞ (except A=B=1,ℓ=0 if outsiders must be distinct). This gives a complete classification of common-large limits for fixed core, not a finite-height maximum statement.

## 2. Exact Bernoulli and cubic endpoint formula for every port

For each T let Δ_T(i)=g_T(i/q+)−g_T(i/q−), a signed integer jump. For n≠0, integration of the step transform gives
    ĝ_T(n)=Σ_i Δ_T(i) exp(−2πi n i/q)/(2π i n).
After Haar y integration the two outsider Fourier indices are (B j,−A j), j≠0. Their product is absolutely summable in j. By the periodic B2 Fourier identity,
    R_(T;A,B,ℓ)(t)
    = ∫ g_T(Ay+ut)g_T(By+vt)dy
    = 1/(2AB) Σ_(i,j=0)^(q−1) Δ_T(i)Δ_T(j) B2({ℓ t+(A j−B i)/q}).
This is the exact physical Dedekind-type phase: it retains the lag ℓ=Bu−Av and the slope residues, not only the coimage/table magnitudes. If q is prime and q divides A or B, it vanishes because ĝ_T at nonzero multiples of q is zero.

On a core sector cell I=(a,b), the weight w_(T,I)=(−1)^|T| μ_T^h f_T(t) is constant. Therefore for ℓ≠0,
    L(A,B,ℓ)=1/(6ABℓ) Σ_(I,T,i,j) w_(T,I) Δ_T(i)Δ_T(j)
      [B3({ℓ b+(A j−B i)/q})−B3({ℓ a+(A j−B i)/q})],
where B3(x)=x³−(3/2)x²+x/2, extended periodically and continuously. For ℓ=0 use the constant B2 value times the core-cell length. This follows by integrating B2 on each actual cell; the periodic B3 derivative equals3B2 almost everywhere.

Let D0=q·lcm(E). It follows exactly that ABℓ L for nonzero ℓ depends ONLY on A mod q, B mod q, ℓ mod D0; AB L for ℓ=0 depends only on the two slope residues. A multiple of D0 in the nonzero lag gives zero since the integrand B2 has mean zero and each cell covers integer periods. Swapping the two outsiders gives L(A,B,ℓ)=L(B,A,−ℓ). The equal slopes A=B=1 recover the odd lag-numerator law in transfer2279. For unequal slopes the label order generally matters.

For completeness these limits also obey simple absolute bounds (independent of the residue shell):
    |L|≤W_h q²/(12AB),
    |L|≤W_h q³ A_E ζ(3)/(4π³ AB|ℓ|) for ℓ≠0.
Sum |ĝ(Bj)ĝ(−Aj)|≤q²/(4π²AB j²) in the first; multiply by the bound on |f̂(jℓ)| in the second. This provably restricts persistent nonzero limits to finitely many near-rational directions and lags for every fixed tolerance. It does not require the unweighted kernel to have a sign.

## 3. Full finite compression of the asymptotic extremum bank

Take the five actual four-small cores E={1,8,a,a+7}, a=2,...,6, q7,d9, and restrict M,N to distinct outsiders with M≡N≡1 mod7. Their repeated coimage class (1,1,1,1,a,a) is fixed. The previous transfer solved all equal-slope lag limits. Here we solve the global maximum and minimum of **every possible common-large limit**, including every slope ratio.

The permitted ports satisfy ℓ≡B−A mod7. Conversely this congruence is sufficient for an affine ray of positive distinct large outsiders with those residues: write M=1+7m,N=1+7n, and solve Bm−An=(ℓ−(B−A))/7 by coprimality; adding a sufficiently large multiple of (A,B) solves positivity and distinctness except the excluded equal-clock port. Thus the extrema over ports are physically realized as limits.

To solve every ratio and lag with no arbitrary cutoff, use the exact formula in section2:
* Only slope residues 1..6 need checking, since a zero slope residue kills the port.
* For each ordered residue pair a0,b0, take the smallest coprime positive product AB in that residue pair. For fixed nonzero lag class the magnitude and sign of the numerator are fixed and dividing by a larger AB only shrinks toward zero. To find the minimum product, first use A=a0 and B=b0+7k with k∈[0,a0−1] chosen coprime to A (available by CRT). For the unique prohibited A=B=1 when ℓ=0, use B=8 as a candidate instead. Enumerate A,B with product at most the candidate, giving a complete integer scan.
* For ℓ≠0, enumerate each allowed residue ℓ mod D0, keep its least positive and greatest negative representative separately. All longer same-sign lifts have the same numerator and smaller magnitude, and a sign flip between positive/negative representatives must be retained. Lag residues0 give zero in the nonzero case. For ℓ=0 only equal slope residues are possible and exclude equal clocks.
* Include 0 from dissociation.

All evaluations are exact rational. The table gives the full minimum and maximum of the possible limiting values. A notation (A,B;ℓ) denotes the actual primitive slope and lag, not just its residues. Reversing labels yields (B,A;−ℓ).

|a|D0|port tests|min L (port)|max L (port)|
|---:|---:|---:|---|---|
|2|504|5178|−2678521/4269246912 (1,1;14)|4960523/8538493824 (1,1;7)|
|3|840|8634|−5678879/11859019200 (1,1;14)|2137189/3557705760 (1,3;2)|
|4|616|6330|−2917611/6377516992 (1,2;−20)|7580785/12755033984 (1,1;7)|
|5|840|8634|−8372033/11859019200 (1,1;14)|1003297/1694145600 (1,1;7)|
|6|2184|22458|−21799777/40083484896 (1,1;14)|1773115/4453720544 (2,3;8)|

The full signed bank uses 51,234 evaluations, including both signs for each nonzero lag residue and the allowed zero-lag ports; the zero limits can be included trivially without enumeration. The a3 and a6 maxima, and a4 minimum, require genuinely non-equal slopes. In particular the earlier fixed-lag equal-slope table actually misses the maximal positive physical limits for a3,a6. The most extreme magnitude across these five specified cores is 8372033/11859019200 (a5 negative, equal slopes at lag14). This is a sharp **asymptotic port bound**, not a bound at finite smaller M,N (transfer2279 gives larger finite values). The uniform finite-remainder estimate above implies that for both clocks sufficiently large the actual contribution lies within any prescribed ε of the indicated interval.

Exact integer replay for the endpoint bank: use G_T(r)=q g_T(r), and on each cell store W_(T,I)=(−1)^|T|(q−|T|)^h∏_(e∈E)G_T(label_e). The physical weight is W/q^(d−2). For fixed slope residues aggregate
    K_(I,r)=Σ_T W_(T,I) Σ_(i,j:A j−B i≡r mod q) Δ_T(i)Δ_T(j).
For every core endpoint t=u/D0, combine contributions from the adjacent slabs as previous-minus-next K (cyclic seam). Precompute B3 numerator 2z³−3z²D0+zD0² for z modulo D0. For a lag representative ℓ multiply each combined K by that numerator at z=ℓu+r D0/q mod D0 and sum. Divide by 12 AB ℓ q^(d−2) D0³. For ℓ0 use B2 numerator6r²−6rq+q² and cell widths measured in D0 units, divide by 12 AB q^d D0. Comparing rational cross-products produces the extrema; there is no rounding in the finite compression. An independent implementation reproduced all five minimum/maximum fractions and their ports, including 60 additional trivially zero lag endpoints ±D0, and certified each least coprime product by enumerating every pair up to the finite candidate. The Fourier truncation, Bernoulli primitive, congruence attainability and full limit classification were also independently audited.

For example for a3 the positive extremizing line can be taken M=1+7k,N=3M−2, both residues1 and determinant2. For a4 take N=2M+20 (determinant−20), and for a6 take M=8+14k,N=8+21k (determinant8). All clocks become positive and distinct at large k. These are actual rationally resonant phase paths, not abstract unweighted coimage comparisons.

## 4. The finite repeated-coimage ledger itself does not have a universal 3:1 ratio

The source's signed -108U+54U ledger at d9 is correct. Using the exact integer projector of [transfer 2276](https://github.com/eliottcassidy2000/each-problem/commit/f4bfd7e9943f21b0316a2cf90bdebc0526e26443), let h=d−6. For its same 6 four-plus-two rows (a=0,2,...,6) and 15 four-plus-one-plus-one unordered rows (including zeros), the summed integer coefficient vectors on bases z=1,...,6 are
    P42=(7,−69,230,−298,147,−17),
    P411=(15,−63,90,−66,39,−15),
    Pnet=(22,−132,320,−364,186,−32).
The common physical factor is −7^(5−h)/(2π)^6; at h3 the source U is twelve times its absolute value. Thus Pnet(3)=648, absolute integer mass1944, giving exactly3.

The all-dimension ratio is different: h0,1 all terms zero; h2,3 ratio3; h4≈3.0885, h5≈3.5560, h6≈5.0662. At h7 the ratio reaches its unique overall maximum 26083/1741≈14.9816 (net integer292488, absolute4381944). It drops to≈8.5187 at h8,≈2.7424 at h9,≈1.4514 at h10,≈1.0182 at h11, and equals1 forever for h≥12. The signed net (integer orientation) changes sign between h7 and8, with no other zero h≥2. Proof: the 4+1+1 polynomials are nonpositive in integer orientation by the finite differences in transfer2276. For the zero 4+2 residue polynomial (2,−18,44,−44,18,−2), and the two nonzero 4+2 polynomials, direct checking through h12 followed by leading negative base6 domination at h13 gives negativity forever from h12 (individual zero-residue/nonresidue terms cross already at h11). All terms therefore share sign for h≥12; compare the exact finite ratios through11 to locate the unique peak. The unweighted 3:1 reduction neither stays uniform over dimensions nor transfers automatically to actual weighted physical limits.

Archive connections: [full two-large lag law](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2), [actual conditional Möbius compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [integer residue kernel](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [literal period fibers](https://github.com/eliottcassidy2000/each-problem/commit/638d6497678a1774e5c7371f40f1bf6f348748a6). The reusable method is bounded Fourier truncation followed by retention of the primitive low-frequency relation, exact physical phase via Bernoulli endpoint sums, then finite residue compression of the asymptotic ports. No arbitrary-core, all-multi-large or unrestricted Lonely Runner proof follows.
