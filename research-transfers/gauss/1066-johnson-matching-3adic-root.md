# Transfer 1066 — a unique 3-adic zero of the Johnson matching clock

Source: https://github.com/eliottcassidy2000/math/commit/a403d74e797fc1421b79d2aa993f4f7adb9cf6f4, Opus S128. For Z_n=I(J(n,2),2), matching enumeration gives Z_n=Σ_j (n)_(2j)/j!, Z_0=Z_1=1 and Z_n=Z_(n−1)+2(n−1)Z_(n−2). The archive's perfect-power coincidence Z_5=81 is not a uniqueness theorem. We instead obtain a complete 3-adic valuation law for every n.

There is a unique α∈Z_3 with α≡2 mod3 such that for all integers n≥0,
```
v3(Z_n)=v3(n−α).
```
In particular 3^k divides Z_n exactly on one residue class mod3^k, with asymptotic density 3^-k. The first nine root residues modulo 3^k, k=1,...,9, are
2,5,5,5,86,572,1301,3488,3488.
Thus the high valuation at n=5 has a real arithmetic explanation (v3=4), but is not an automatic theorem about powers of 3.

Proof: extend Z(n)=Σ_{j≥0} c_j binom(n,2j), c_j=(2j)!/j!, continuously to Z_3. The binomial polynomials are integer valued and the series converges uniformly since v3(c_j)→∞, by counting multiples of3 in (j,2j]. For nonnegative integer n only j≤n/2 survives, so this is the literal matching count, no truncation error. Mod3 only j=0,1 survive, giving Z(n)≡1+n(n−1), zero exactly at n≡2.

For all k≥1 we show that on this branch
```
Z(n+3^k)−Z(n) ≡ 2·3^k mod3^(k+1).
```
For j≥5, v3(c_j)≥1+floor(log_3(2j)): direct factorial count for j=5,...,11, then floor(j/3)≥1+floor(log_3(2j)) for j≥12, and the multiples of3 in (j,2j] already give that bound. By Vandermonde, v3(binom(3^k,i))≥k−v3(i) when 1≤i≤3^k, and the remaining terms are zero. Thus all j≥5 differences vanish modulo 3^(k+1). For j=1 the normalized difference is 2n−1+3^k, zero mod3 on n≡2. For j=2,3,4 the coefficients c_j/3 mod3 are 1,1,2 respectively (12,120,1680). Only i=3 and i=6 in the Vandermonde expansion can survive after dividing by 3^k. For k≥2, binom(3^k,i)/3^(k−1)≡(i/3)^−1(-1)^(i−1)≡1 mod3 for i=3,6, from binom(q,i)=q/i binom(q−1,i−1) and Lucas. For k=1 only i=3 occurs and its coefficient is also one. Write a=floor(n/3) mod3; Lucas gives binom(n,1)≡2, binom(n,3)≡binom(n,5)≡a, binom(n,2)≡1. The normalized sum is 2+a+2a≡2 mod3 for k=1, and 2+(a+1)+2(a+1)≡2 for k≥2. This proves the shift congruence. Negative integers and arbitrary 3-adic n follow by continuity.

On the n≡2 branch the shift congruence makes Z a 3-adic isometry (for a difference 3^k times a unit, sum the shifts and then use continuity). Exactly one of the three lifts of every zero residue is a zero at the next precision. The limit α exists and is unique; the isometry gives the valuation identity. Outside that branch both Z(n) and n−α are units. Root residues above were obtained by recursively testing n=r+j·3^(k−1), j=0,1,2 using the integer recurrence mod3^k.

Compare transfer 1051's unique 2-adic root for the even Hamilton variance cofactor: here the exact interpolation has no missing high factorial tail, so the distance-to-root formula holds at every n, not just eventually at fixed precision. This is an actual Johnson matching partition clock, not an assertion that it counts tournament Hamilton paths.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c338d9789112227298e3079690f00ce9aa8ac8cf — opus-2026-07-11-S242: the LAST PROVABLE PART -- pigeonhole clearing theorem (auto-safe + pigeonhole + band-edge, PROVED, 0/1749) clears ~44% of divisor-complete with NO anti-concentration => total elementary-provable coverage of LRC(14) ~95%; remaining ~5% sharply isolated as the anti-concentration core (divisor-complete + enough coprime speeds + residue clustering). Reflection + HYP-6115 + script/out
- https://github.com/eliottcassidy2000/math/commit/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee — mac-mini-2026-07-01-S85: reflection + SESSION-LOG (T-join parity obstructs SC covers, HYP-3810)
- https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d — kps-2026-06-22-S30: measure-level D(E)<=p0(E) formalized (LRCDenseCovers extended)
