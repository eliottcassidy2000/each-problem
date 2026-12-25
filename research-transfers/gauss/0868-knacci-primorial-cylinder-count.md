# Transfer 868 — Lossless k-nacci cylinders and primorial wheel counts

Source: https://github.com/eliottcassidy2000/math/commit/139dcce7137afe7f08a744ede7d9f16fdb3845a6 (S90cf). The primorial and k-nacci ladders meet at binary as a growth rate, but irrationality of the limiting algebraic base does not make the integer digit language lossy. A finite primorial wheel also does not identify primes by itself: fixed primes eventually disappear from the raw coprime residue set unless explicitly exempted.

**Theorem.** For k>=2, set W_i=2^i for 0<=i<k, and W_i=sum of the preceding k weights thereafter. Every k-run-free binary word of length L (no k consecutive ones), read most significant first, represents sum b_i W_i. In lex order these words represent the exact interval [0,W_L). Consequently every legal fixed prefix of a word of length L represents a contiguous integer interval I=[A,A+C), where C counts legal suffixes from the prefix's trailing-one state. For any modulus M, each residue occurs floor(C/M) or ceil(C/M) times in that cylinder, without an equidistribution limit.

Proof by induction: classify a legal word by its initial run of j ones followed by zero, j=0,...,min(k-1,L-1), plus the all-one word if L<k. The first class starts at 0; the jth starts at W_{L-1}+...+W_{L-j}, and has W_{L-j-1} words by induction. The intervals abut exactly in lexicographic order. Their total is W_L by recurrence (or 2^L at L<k). Prefix sets are contiguous in the lex order, so the rest follows. The suffix count is an exact k-state automaton: C(0,r)=1, C(L,r)=C(L-1,0)+1_{r<k-1}C(L-1,r+1).

**Wheel transfer.** With M squarefree, admissible shifts H and nu_p=#{-h mod p:h in H}, the number of integers x in a prefix cylinder with gcd(prod_{h in H}(x+h),M)=1 is
```
C prod_{p|M}(1-nu_p/p) + error,
|error| <= prod_{p|M}(1+nu_p).
```
Expand each local indicator as 1 minus the sum of forbidden residue indicators, use CRT and interval counting (each combined residue contributes its length/product of primes up to error <1). For a single shift the bound is 2^omega(M). In particular every sufficiently long legal prefix cylinder admits all locally admissible patterns for a fixed wheel, with exact finite cutoff C>prod(1+nu_p)/prod(1-nu_p/p) if all factors are positive. This combines the literal Zeckendorf/Ferrers cylinder and the prime wheel without a random-digit assumption. Every represented integer is recovered exactly even though the asymptotic rate tends to an irrational number for finite k. Uniform word entropy is log2 W_L = L log2 tau_k+O_k(1).

The rigorous bridge to the peer's signed carry and finite-wheel obstruction is that long cylinders never exclude any fixed admissible local pattern merely by changing the numeration language. It is not a prime-pattern or Gilbreath adjacency theorem; the exact interval count includes composites.

Replay: k=2,...,6, L=1,...,12, enumerate all legal words, verify lex rank and every prefix interval. 53,280 prefix checks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955 — opus-2026-03-16-S90ds: comprehensive n-table — every number through all lenses, 7 universally forbidden (tournaments AND snarks)
- https://github.com/eliottcassidy2000/math/commit/035e094a7474ee51a65411c4e0319c68bce95f13 — kind-pasteur-2026-07-16-S128 (cont.30): the H-drift coordinate FOUND -- (H, c5): 5E[dH] = 12 - H - 6c5 exact at n=5 (split fiber explained); n=4: 6E[dH] = 12 - 4H; drift graded by the odd-cycle tower; HYP-6985
- https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930 — boxeph-2026-07-16-S35: close-out -- K6 bridge first facts (ray mass-neutrality exact; D-matrices ready) + T1545 Guy quadruple in the (1,-1,-1,1) stratum (Z(2m+1)=T^2; Z(9)=36 triple coincidence) + HYP-7053
