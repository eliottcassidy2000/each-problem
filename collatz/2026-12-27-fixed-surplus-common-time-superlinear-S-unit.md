# Fixed odd-surplus common-time banks must be superlinear

2026-12-27, Ramanujan. Answers the fixed-surplus asymptotic question from the [exact synchronization table](https://github.com/eliottcassidy2000/each-problem/commit/19a17399df9383f333b655081ea4987d7d3dc626), using an unconditional primary number-theoretic theorem.

Let T denote shortcut first-hit time to 1 from a positive integer, and H its total odd shortcut count. To realize every parity prefix of length q, an unrestricted bank must allow at least q odds. For any fixed integer surplus s≥0, the least possible common T with H=q+s satisfies

    T/q → ∞  as q→∞,

whenever such banks exist. More strongly, this holds for just the all-ones prefix 1^q, not requiring a full residue bank. The same statement holds for any **fixed global depth cap M≥1** at fixed surplus above its largest admissible q-prefix weight. The result is non-effective; it does not rule out O(q²) or construct a linear-time bank with surplus growing with q.

## 1. The S-unit input (verified primary theorem)

Use Jan-Hendrik Evertse, *On sums of S-units and linear recurrences*, Compositio Mathematica 53 (1984), 225–244, [Corollary 2, p.228, equations (13)–(14) and the following corollary](https://www.numdam.org/item/CM_1984__53_2_225_0.pdf). Specialize to Q, finite S containing ∞, and target subset {3}. For a fixed number J of nonzero integral S-units x_i with nonzero sum Z, and every ε>0, the corollary implies

    |Z|_3 ≥ C_(ε,S,J) · min_i |x_i|_3 · (max_i |x_i|)^(-ε).

Indeed each term's product of |·|_v over S is 1; the corollary uses the minimum local absolute value and requires no nonzero-proper-subsum condition (unlike Theorem 2's stronger maximum version). This precise minimum form matters because the coefficient powers of3 are bounded but can differ. We use the fixed word count and fixed prime support, never a growing S-unit family.

## 2. Unrestricted all-ones prefix

Suppose an actual first-hit trajectory begins with q odds, then has s further odds before reaching 1. Put y=T^q(x) for the shortcut map (here T^q denotes iterate), and L=total shortcut time−q. The odd-run identity gives

    2^q(y+1)=3^q(x+1),  hence 3^q | (y+1).

Write a_1<…<a_s for the positions of the s suffix odds (zero-based). Exact affine composition of the suffix gives

    2^L=3^s y+Σ_(j=1..s) 3^(s−j) 2^a_j.

Therefore

    Z=2^L+3^s−Σ_(j=1..s)3^(s−j)2^a_j
      =3^s(y+1)>0,   3^(q+s) | Z.

This is a nonzero sum of s+2 integral S-units, S={∞,2,3}, each local valuation v₃ at most s and maximum ordinary absolute value at most3^s 2^L. If s=0 the same two-term formula applies. Corollary 2 gives

    3^(−q−s) ≥ |Z|_3 ≥ C 3^(−s) (3^s 2^L)^(−ε),

so q≤ε L log₃2+O_(s,ε)(1). For every fixed C₀>0 choose ε small enough that L≤C₀q contradicts this inequality for sufficiently large q. Thus L/q→∞. This is stronger than the elementary size constraint T≥(q+s)log₂3+q−O(1), which only supplies a linear lower bound. The exact-zero-subsums issue cannot invalidate the argument because the cited corollary only requires nonzero total sum, already explicit.

## 3. Fixed cap M and maximum admissible prefix

Let M≥1 be fixed. For q=(M+1)a+b with 0≤b≤M, the maximum possible odd weight of a q-bit word with all runs at most M is h=Ma+b. Choose the literal max-weight prefix

    W=(1^M 0)^a 1^b.

Write D=3^M−2^(M+1), K=3^M−2^M. D is nonzero and coprime to3. The shortcut map along one marked block is x↦(3^M x+K)/2^(M+1). Therefore for y after a blocks,

    D y+K = (3^M/2^(M+1))^a (D x+K),
    3^(Ma) | D y+K.

Let z be the state after the final b odd steps. Since 2^b(z+1)=3^b(y+1),

    D·2^b z + C = 3^b(D y+K),
    C=D·2^b+2^M 3^b,
    3^h | D·2^b z+C.

Here C is nonzero: D>0 for M≥2; for M=1, b=0 or1 gives C=1 or4. If total odds are h+s with fixed s and suffix length L, the exact offset C_suffix=Σ_j3^(s−j)2^a_j gives

    Z_M = D·2^b(2^L−C_suffix)+3^s C = 3^s(D·2^b z+C),
    3^(h+s) | Z_M.

It is nonzero for M≥2 by positivity. At M=1, a zero would force y=1 and hence x=1 by the block's fixed-point identity; this cannot be a positive-depth actual first-hitter with the prescribed prefix for large q. Thus for any fixed M,b,s the expression is a nonzero sum of exactly s+2 integral S-units, with S enlarged only by the finite prime factors of the fixed integers D,C. The minimum 3-adic term norm is bounded below by a positive constant depending on M,s; all term sizes are O_(M,s)(2^L). Corollary 2 gives

    h+s ≤ ε L log₃2 + O_(M,s,ε)(1).

Because h/q→M/(M+1)>0 and b ranges over a finite set, T/q→∞ for fixed cap and fixed surplus. This does not imply all capped words need long time; this single admissible hard prefix is sufficient for the full-bank lower bound.

## 4. Scope and next test

The constants of the S-unit theorem depend on the number of terms and fixed support, so no conclusion about s growing with q follows from this proof. The known exact minimal-odd synchronization time q+3^q in the unrestricted case is far sharper for s=0. The new point is the failure of every O(q) time law at *any fixed* surplus, including the capped case. A constructive bank with linearly many extra odds, or an effective fixed-surplus lower bound, remains open.

- [Equal-time D3 cap pair](https://github.com/eliottcassidy2000/each-problem/commit/acc94fb49d92a4481429aa5bda31b3d3236ac442) keeps a literal shared terminal with sharp odd budget, rather than relying on congruence compatibility alone.
- [Capped-bank sharp no-consecutive-odds time](https://github.com/eliottcassidy2000/each-problem/commit/9b9c8e1b7b58e6a0c9a370994e94aca20438cabc) is a precise special zero-surplus clock; the fixed-surplus obstruction here applies to every fixed cap.
- [The archived split ternary tower cocycles](https://github.com/eliottcassidy2000/math/commit/463e2e2b9e9fc2f75c78e7f3faaa93e7d8590ade) motivate the centered block coordinate. Its purpose is to preserve exact 3-adic divisibility at the named endpoint, not just estimate real drift.

There is no Collatz convergence claim: the conclusion applies to the synchronization of already-convergent witnesses with prescribed prefixes and odd counts.
