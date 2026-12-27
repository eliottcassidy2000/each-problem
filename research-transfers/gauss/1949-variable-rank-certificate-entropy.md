# Transfer 1949 — sharp variable-rank certificate entropy

Source https://github.com/eliottcassidy2000/math/commit/f632b6e16334d9249c4b129dc0a233be8d6da191 (Codex S601 / HYP-2152).

The archive uses B_H(M)=sum_{h=0}^H binom(M,h) for a possible local infeasibility witness among M languages. Its logarithm is a literal lossless index budget, not an algorithmic runtime by itself. Fixed H gives H log M−log(H!)+o(1). The variable-rank law is different:
- For 1≤H≤M/2, the elementary bounds binom(M,H)≤B_H(M)≤binom(M,H)·(M−H+1)/(M−2H+1) follow from the ratio of successive smaller terms being ≤H/(M−H+1).
- If H→∞ and H=o(M), Stirling and expansion of the falling factorial give log B_H(M)=H log(M/H)+H−(1/2)log(2πH)+O(H²/M+1/H+H/M). In particular the apparent H log M bill overcharges by log H! at growing rank.
- If H/M→λ∈(0,1/2), and λ_M=H/M, then
 B_H(M)∼binom(M,H)(1−λ)/(1−2λ),
 log B_H(M)=M h(λ_M)−(1/2)log(2πM λ_M(1−λ_M))+log((1−λ)/(1−2λ))+o(1),
where h(x)=−x log x−(1−x)log(1−x). The ratio limit follows by summing the convergent geometric ratios for terms H−j (fixed j), dominated uniformly by a geometric series.
- If H≥M/2 then 2^(M−1)≤B_H(M)≤2^M, so the index needs M−O(1) bits. There is no logarithmic dividend at linear rank.

The count is a sharp universal index-space bound, not just a rough combinatorial estimate: any nonempty h-subset I of language names can occur as the UNIQUE minimal empty family. On universe [h], identify its h members bijectively with sites; let language at each selected member omit precisely its own site, and all unselected languages equal the full universe. Intersection is empty iff the selected index set contains I. Thus if an identifier is required to name the unique minimal empty subfamily across arbitrary such banks of rank≤H, it has at least B_H(M)−1 possible outputs, requiring ceil(log₂(B_H(M)−1)) fixed bits; lexicographic indexing attains it. This proves a naming bound without implying computational search lower bounds or actual physical realization.

At a compressed ambient scale M≈(log N)^a, fixed H yields a H loglog N index budget, but H growing like (log N)^b already raises it to order (log N)^b loglog N (for 0<b<a). The six-way determinant-language countermodel in Transfer 1947 warns that observed constant Helly ranks do not yet give the hypothesis globally. The theorem tracks exactly which rank and compression assumptions produce iterated logs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902 — kind-pasteur-2026-03-16-S116j6: 6174 = 2^1 * 3^2 * 7^3 — the staircase of the forbidden primes
- https://github.com/eliottcassidy2000/math/commit/177f4ed83c6cfafb5c86b4e4bcdc1f9572251db8 — opus-2026-04-02-S21: JPEG-XL comparison — JXL wins 6/10, honest assessment of our niche
- https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5 — opus-2026-03-22-S210: session close — G_5 through every lens, the Rosetta Stone

Kaprekar's finite digit normalization, codec benchmark tradeoffs and the G5 Rosetta quotient all distinguish naming a compressed object from reconstructing the original. The binomial law is an exact index count, not an assertion that every proof system enumerates the bank.
