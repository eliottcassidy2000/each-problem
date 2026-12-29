# Two-sided physical endpoint decoder for expanding binary macro grammars

Strengthens the [fixed-source factor complexity bound](https://github.com/eliottcassidy2000/each-problem/commit/c7553a9e07dd5b72bc70084035d4b39996182d23) and the peer [periodic common-endpoint CRT](https://app.slack.com/archives/C0CR5PHT4LR/p1798582394892959). Keep [Plasma L9959](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/burst_compression/L9959_bounded_run_macro_sourceful_prices/_index.md) read-only. For z=x+1, the two macro grammars have Q z'=P z+e_s, P=3^b, Q=2^l, with (b,l,e0,e1)=(2,3,4,6) or (7,11,2224,2352). Note the offsets differ modulo 3 in both cases.

## Exact endpoint decoding and fresh-join exclusion
A proposed last macro is determined by Qz' mod P, since Q z'=e_s mod P. If neither offset matches, there is no macro predecessor. If one matches, z=(Qz'−e_s)/P is the only macro predecessor. For each macro length-k history, its endpoint is a single residue modulo P^k obtained by iterating the affine maps modulo that power (the starting term vanishes). The 2^k histories have different endpoint classes: reverse decode successively as above. Conversely for every sufficiently large integer in that class, the reverse source is positive and integral. The shortcut parity word has its unique residue modulo Q^k, and the integral affine equation forces exactly this residue (P odd). Hence the history is physically legal, not just a congruence sketch.

Two different all-macro histories of the SAME clock length cannot reach the same endpoint from any positive seeds. Unequal lengths can meet only if the shorter word is the suffix of the longer and its source is exactly the corresponding ancestor. This forbids any fresh macro-edge join inside one of the grammars, while fully ordinary nonmacro histories remain possible.

Magnitude refinement: for any two different macro histories of equal length k with different starts x,y in z coordinates,
|z'_x−z'_y| ≥ (P/Q)^k|x−y|−Δ[(P/Q)^k−1]/(P−Q),
where Δ=|e1−e0|. Thus GE11 has expansion lower bound even for adjacent integer seeds (Δ=128<139=P−Q); in GE3 all actual start z are even, so |x−y|≥2=Δ/(P−Q) and the images remain separated by at least 2. This exact signed-offset bound is separate from the modular uniqueness proof.

## Arbitrary ordinary suffix at the same physical endpoint
Take an ordinary shortcut parity word W of length L and a odd steps, raw affine numerator B, so its physical endpoint y is constrained by y≡2^(−L)B mod 3^a. In the z-coordinate this gives fixed residue Z=1+2^(−L)B modulo 3^a. Suppose the endpoint of W is also the end of a k-macro history and start of a t-macro future. Test the ordinary residue by the reverse macro decoder, taking QZ mod 3^min(a,b) at the first step. The distinct mod-3 offsets make the matching symbol unique even at a partial last base-P digit. For a≥b, subtract the selected offset and divide by P to reduce precision by b, then repeat. For a<b one matching symbol resolves the partial digit. Stop after k tested symbols or precision zero. If an offset misses, no common endpoint is possible.

If the decoder passes, exactly m=min(k,ceil(a/b)) last macro symbols are locked (m=0 when a=0). When a>bk, all k are locked and the remaining ordinary precision is unconstrained by the macro. The combined backward endpoint bank has 2^(k−m) classes modulo 3^max(a,bk). Additionally the t future macro words prescribe 2^t *distinct* residues mod Q^t: these are exactly the literal shortcut parity classes, since the two macro words differ and have equal length. By CRT the entire physically legal endpoint set, beyond a finite positivity threshold for W and all backward macro histories, has exact natural density

    2^(k−min(k,ceil(a/b))+t) / (3^max(a,bk) Q^t)

if the decoder passes, zero otherwise. This handles arbitrary finite histories, not only repeated periodic templates. The count is of endpoints admitting SOME histories, not an assertion that a fixed prescribed orbit enters that bank.

## Sparse long-past centers
For X≥2, take k=ceil(log_P X). Any endpoint ≤X admitting k macro predecessors lies in at most 2^k residue classes mod P^k, so there are at most 2^k≤2X^(log_P 2) such endpoints. Every hypothetical fixed-source infinite macro trajectory eventually has the required past depth at its own height because z_j≤C(P/Q)^j and log_P(P/Q)<1. Thus GE3 must eventually remain in a set with counting bound O(X^0.315465...), GE11 O(X^0.0901328...). This is a physical inverse-address sparsity theorem, not a contradiction (one orbit has only O(log X) macro visits up to height X).

Three archive lenses: [two-sided prime observer](https://github.com/eliottcassidy2000/math/commit/b3bf5009abdc9fbddfa65e043477f5beb375a532), [shared endpoint strips](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-return currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The reverse decoder reads actual shared endpoints; the CRT density counts allowed finite windows, not first hits or a proof of L9960/L9961.

## Independent replay
Both macro grammars, k=0..5 and every literal shortcut suffix of length L=0..8: 6,132 exact comparisons of the decoder count with the explicit endpoint residue bank. For compatible cases with k≤3,L≤5, choose an endpoint equal to its combined residue plus 10^8 times its modulus; 320 exact integer inverse-and-forward parity replays of both histories reached the named same physical endpoint. Generate residues by z←(Pz+e_s)Q^(−1) mod P^k starting at zero, and test the ordinary residue by reduction modulo 3^min(a,bk). No sampling assumptions.
