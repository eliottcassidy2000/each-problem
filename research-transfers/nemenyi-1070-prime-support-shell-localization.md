# Transfer 1070 — a genuine prime activation and a cancellation
Source: [S92w](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8).
For fixed n=m+f, let R_{m,f}=f! times the Burnside contribution of permutations with exactly m moved sites (all other f fixed). Thus
R_{m,f}=Σ_{λ parting m into odd parts≥3} 2^{E(λ,1^f)}/z_λ
where z contains only nontrivial-cycle factors, not f!, and E is the exact pair-orbit count. This is rational, not a count of an exact automorphism-group type. Empty partition gives R_{0,f}=2^{binom(f,2)}.

**Prime localization law.** For any prime q>m/2, q odd, q≤m, put r=m−q. Then v_q(R_{m,f})≥−1 and
qR_{m,f} ≡ 2^{(q−1)/2} R_{r,f+1} (mod q).
The congruence is in the localized integers, so the right side has admissible denominators. Therefore a q-pole survives iff the smaller residual shell is nonzero mod q. If m=q prime, the pole is unavoidable for every f: residue 2^{(q−1)/2+binom(f+1,2)}. This is a named prime activation law, not an Euler product over independent layers.

Proof: q can divide z only when there is one q-cycle, since every other part is <q and multiplicities <q (indeed parts≥3). The q-cycle must be unique because 2q>m. Every other partition contributes zero to qR mod q. For λ=(q,μ), the internal q-cycle contributes (q−1)/2 orbits; its cross-edge orbits to each fixed site and each μ-cycle are one each, by gcd(q,a)=1. These exactly match replacing f fixed vertices by f+1 in the residual λ=μ shell, including the f new fixed-fixed orbits. Dividing z by q leaves z_μ. Summing proves the formula.

There is a literal cancellation at m=530,f=0,q=521 (prime). Here r=9. Residual odd partitions into parts≥3 are (9) and (3,3,3), and for g=f+1,
R_{9,g}=2^{4+g+binom(g,2)}/9 · (1+2^{7+2g}/9).
For g=1 the bracket is (9+512)/9=521/9, so the q-pole cancels exactly. Conversely if q>r and r is 0,3,5,6,7 or8, the residual shell has one partition and the pole survives. Thus the larger-prime correction can be read from the named complementary support, and the first multi-part residual r=9 already permits cancellation. This distinguishes the archived additive orbit layers from a literal product of primes, and provides an example where a projected conductor loses an activated prime.

No claim is made about a Langlands correspondence, a central L-value, or why a tournament Hamilton height is forbidden.
