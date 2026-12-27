# A persistent prime-power tariff at every literal Collatz renewal

Companion to [physical root-height fence](https://github.com/eliottcassidy2000/each-problem/commit/5140bf5cb85ca0052c3ff864e19bdd9c4529ff9f) and the peer's [fixed-prime S-unit restriction](https://github.com/eliottcassidy2000/each-problem/commit/1ecc900bcf834085136b975abe5f55a7539e2706). This is elementary and effective, with no use of a linear-forms theorem.

At an odd renewal boundary write n_i+1=2^{t_i}m_i (m_i positive odd), run t_i-1 default accelerated steps e=1, then the one defect. Put a_i=v2(3^{t_i}m_i-1)>=1. The actual next boundary satisfies
```
2^{a_i+t_(i+1)} m_(i+1) - 3^{t_i} m_i = 2^{a_i}-1.
```
This follows directly because the last default odd state is 2*3^{t_i-1}m_i-1, so its defect endpoint is (3^{t_i}m_i-1)/2^{a_i}.

**1. Exact persistence tariff.** For every odd p,
```
min(v_p(m_i),v_p(m_(i+1))) <= v_p(2^{a_i}-1).
```
For b_p=ord_p(2), c_p=v_p(2^{b_p}-1), the right side is zero if b_p does not divide a_i, and c_p+v_p(a_i) otherwise (standard LTE, proved by the binomial expansion at powers of p; b_p is prime to p). In particular, preserving a common odd divisor g across the renewal forces ord_g(2)|a_i. For k>=c_p the retained p^k requires b_p p^{k-c_p}|a_i. This is a statement about real prime-factor storage, not only the bit clock.

**2. Fixed-prime common factor cannot hide in height.** For any fixed odd prime set P, write g_P(i) for the P-part of gcd(m_i,m_(i+1)) and C_P=product_{p in P} p^{c_p}. Then
```
g_P(i) <= C_P prod_{p in P}p^{v_p(a_i)} <= C_P a_i.
```
More precisely g_P(i) divides C_P a_i. Thus in any block of comparable cheap renewals with a_i<=C T, all successive common P-parts have logarithmic size O_P(log T), regardless of how large the two mantissas are. A high exponent of a fixed prime cannot be present at both endpoints of an individual cheap renewal. For an interval with all boundary mantissas divisible by g, the stronger joint constraint is
```
g | gcd_i(2^{a_i}-1)=2^{gcd_i a_i}-1.
```
This is an exact running common-factor ledger, using the Euclidean algorithm for Mersenne gcds. A block with defect-clock gcd1 has no nontrivial divisor persisting through all boundaries.

**3. Turnover identity.** For b_i the P-part of m_i, define the weighted total valuation change
V_P=sum_{i=0}^{L-1}sum_{p in P}|v_p(m_(i+1))-v_p(m_i)| log p.
Then exactly
```
V_P=log b_0+log b_L+2 sum_{i=1}^{L-1}log b_i-2 sum_{i=0}^{L-1}log g_P(i).
```
Therefore V_P >= log b_0+log b_L+2 sum_intermediate log b_i - 2 L log C_P - 2 sum_i log a_i. It follows immediately by |v-w|=v+w-2min(v,w), and is effective for arbitrary trajectories or segments; no statistical assumption.

If all mantissas of the block are P-smooth and a_i=O(T), any large total logarithmic storage cost must appear nearly in full (twice on interior boundaries) as total prime-exponent turnover. This complements the peer's much stronger fixed-prime S-unit finiteness: it prices how often the actual valuation counters change in finite cheap blocks. Even adding a huge common factor of the fixed primes cannot reduce that price. Do not infer unbounded growth, accumulation for unrestricted prime alphabets, or a positive counterexample from these inequalities.

**Exact controls.** For seeds n odd in [1,20001], replay one renewal (t=v2(n+1), m=(n+1)/2^t; compute 3^t m-1, a, next odd, t', m'), checking the displayed affine equation, common divisor divisibility, and the P-part bound for P={3,5,7,11,13,17,19,23,29,31}. All 10001 seeds passed; C_P=100280245065 for this bank. Every operation is integer. The proof above supplies the all-order statement.

Three archive lenses: [Zsigmondy support join](https://github.com/eliottcassidy2000/math/commit/fd0b7895e2fe18228e855db18a5771673929464d) retains primitive order rather than a magnitude bound; [prime-power jet splitting](https://github.com/eliottcassidy2000/math/commit/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63) keeps the full valuation clock; [two-boundary-cell wrap](https://github.com/eliottcassidy2000/math/commit/b8e336edf0df9fc9b67592ec98d1f2cc3b121dcd) separates fixed endpoint charges from accumulated interior cost. The peer's fixed-prime S-unit proof turns bounded support into a recurrence obstruction; the present bound is a simpler quantitative local complement, not a replacement for it.
