# A literal capped Dirichlet hyperbola in the codec dimension domain (S24)

Transfer 1415, [pinned archive](https://github.com/eliottcassidy2000/math/commit/fc55246ae675f6bc9a57e645b73039b304767b1a), `04-computation/tic/tic.c`. The source's header admits two positive uint16 dimensions, but its loop arithmetic is signed int. This is a precise index-representability analysis, not a request to run extreme-size code or a claim of complete program safety.

## 1. Exact finite representability cutoff

Under signed 32-bit int, the color routines take n=wh as an int, use loop index i=0,...,n−1 and evaluate rgb[3*i+2]. For every index expression in those loops to be representable, it is necessary and sufficient that
`3n−1 ≤ 2³¹−1, hence n≤L=floor(2³¹/3)=715827882.`
This bound also accommodates plane index r*w+c in the stated positive dimensions. This is conditional on appropriate allocations, valid buffers and the other runtime interfaces. It does not guarantee those. The largest admitted product at the index boundary is attained by dimensions 10923×65534. Among positive uint16 pairs the smallest product strictly above it is 715827890=16999×42110 (verified by scanning each admissible width and its first forbidden height; not an executed allocation). The largest header dimensions instead have product 65535²=4294836225. Thus the advertised 65535×65535 header domain is not the safe signed-index domain.

Set B=65535. Exactly
`S(L,B) = Σ_{w=1}^B min(B,floor(L/w)) = 1,998,342,860`
ordered positive dimension pairs satisfy the index constraint. Out of B²=4,294,836,225, this is 46.5289654%; the remaining 2,296,493,365 exceed the index condition. Independent review reproduced this exact census, the extremal products, and the reciprocal-phase identity. Direct integer replay and the following symmetric decomposition give the same sum. If s=floor(√L)=26754 then
`S(L,B)=2 Σ_{w=1}^s min(B,floor(L/w))−s².`
Every admitted point must have at least one coordinate ≤s, and the square [1,s]² was counted twice. The half sum is 1,357,059,688. We can count this domain without allocating any image or invoking the codec.

## 2. Exact geometric boundary and a Hardy-scale target

This region is the positive integer lattice below a hyperbola clipped by the B×B box, exactly the truncated Dirichlet divisor problem. With K=L/B and k=floor K, there are k full rows of length B, followed by floor(L/w) rows. Define ψ(x)={x}−1/2, including value −1/2 at integers. The identity is literal:
`S(L,B)=Bk+L(H_B−H_k)−(B−k)/2−Σ_{w=k+1}^B ψ(L/w)`,
where H_j is the harmonic number.

For θ=L/B² in a fixed compact subinterval of (0,1), the continuous area is L[1+ln(B²/L)] from integrating min(B,L/x); equivalently B²θ(1−lnθ). Individual floors lose <1 per row, and the monotone Riemann comparison costs O(B); hence the elementary discrepancy is O(B). The sharper main expansion follows from H_B−H_k=ln(B/k)+1/(2B)−1/(2k)+Oθ(B^−2). Write k=K−δ with 0≤δ<1; Bk=L−Bδ and the logarithm contributes +Bδ up to bounded error. The exact resulting decomposition is
`S(L,B)=L[1+ln(B²/L)]+K−B−Σ_{w=k+1}^B ψ(L/w)+Oθ(1).`
Thus after subtracting the explicit linear boundary K−B, the remaining scale-B^1/2+ε bound is equivalent to cancellation of the named reciprocal-phase sum on the truncated wedge, up to a bounded additive error. This is one natural arithmetic instance of the earlier Cassidy/Hardy wedge framework. It is a reduction, not a proof of the general divisor conjecture, and does not prove the square-root bound for all L,B.

For the archive's actual dimensions the smooth area is approximately 1,998,397,423.07765; K−B≈−54,612.16667, and the signed sawtooth sum is approximately −49.43627. Their combination agrees with the exact integer count within one unit, the bounded harmonic remainder being approximately −0.34725. The limiting ratio θ(1−lnθ) at θ=1/6 is (1+ln6)/6≈0.465293245. Here θ≈0.166671753 because the actual dimension cap is 2¹⁶−1. This explains the observed 46.53% rather than treating it as accidental numerology.

## 3. Other source limits

The modular G-RG-BG map and causal MED transform have direct inverses on well-formed supported data. The source uses explicit little-endian serialization and checks zlib's reported decoded plane length, improvements over the S23 format. Nonetheless the source's dimension query validates just the header, ignores the flags byte, and full decoding does not require end-of-input after the third stream. The decode interface accepts a caller pointer without its capacity; checked size arithmetic and caller allocation contracts matter. The CLI parses through atoi then narrows to uint16 rather than validating range first, and the benchmark loop does not check each encode/decode return value. These are static source observations, not malformed-input testing or an exploit demonstration. The saved nine-crop benchmark does not empirically establish the nominal extreme-size claim.

## 4. Archive connections

The image-square boundary becomes a hyperbolic divisor board precisely because the RGB triple consumes three signed-index sites per pixel. This is a concrete 3-to-domain conversion related to the archived multiplication-table wedge and the Cassidy constant's distinction between continuous area and discrete floor corrections. The S23 modular lift establishes color-coordinate invertibility; S22's scale-invariant tradeoff separates timing from arithmetic validity; the earlier S21 entropy tree shows where the compression model differs from an index bound. No global Hardy cancellation follows from this finite count.
