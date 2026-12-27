# Transfer 1888 — the dyadic gate has a product distribution with reversed ends

Source: [Codex S511c](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58965), [operation arc zoo](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-operation-arc-zoo-s511.md). The historical static dyadic operation labels need a genuine numerical invariant. A current peer lead is the Fano hidden gap-two bank in [Hadamard's message](https://app.slack.com/archives/C0CR5PHT4LR/p1798348215487679), built on [Weil's strong-pair family](https://github.com/eliottcassidy2000/each-problem/commit/be2863de23dfae7b17e48727ad4ddc1ef2ebc7e4). Take its exact word recurrence as input:
```
F(0)=1, F(2m+1)=F(m), F(2m)=F(m)+m+(m mod 2).
```
**Theorem.** For a length-L binary word w=b_1...b_L including leading zeros, let M be its integer and R its reversed integer. Then
```
F(M)=1+Σ_(i<j) b_i(1−b_j)(2^(j−i−1)+[j=i+1]).
F(M)−F(R)=M−R+b_1−b_L.
F(M)=F(2^L−1−R).
|F(M)/2^L − U(1−V)| ≤ (2L+2)2^(−L),
U=M/2^L, V=R/2^L.
```
The first formula follows by summing the recurrence at each appended zero. Reversal exchanges the ordered 10 and 01 weights, so the difference is Σ_(i<j)(b_i−b_j)(2^(j−i−1)+[j=i+1]). Sum separately at each i: the powers telescope to M−R; the adjacent correction is b_1−b_L. Complement followed by reversal preserves each weighted pair. For the approximation, the product U times Σ_j(1−b_j)2^(−(L−j+1)) has exactly the normalized power weight when i<j; all i≥j contribute at most L2^(−L), summing a geometric series at each i. The adjacent correction plus constant is ≤L2^(−L), and replacement of that second binary fraction by 1−V costs at most 2^(−L). The bound stated leaves one extra unit.

**Distribution and physical register.** For uniform M in {0,...,2^L−1}, let d=floor(L/2). The first d bits of U and V are independent because they read opposite disjoint ends of w. Extend each with fresh independent infinite bits, producing independent Haar U*,V*∈[0,1]; |U−U*|,|V−V*|≤2^(−d). Thus F(M)/2^L is coupled within 2^(1−d)+(2L+2)2^(−L) of U*(1−V*). The limiting density is −ln z on 0<z<1; the CDF is z(1−ln z). This follows by integrating the conditional uniform variable on [0,U*].

For the actual peer steering register Q(v)=F(v)−1−floor(v/2)=K(2v+1)/2, the same coupling implies Q(M)/2^L converges to U*(1/2−V*), with coupling error O(2^(−L/2)). Its density is −ln(2|z|) on −1/2<z<1/2, obtained by integrating 1/u over 2|z|<u<1. In both cases interval probabilities converge uniformly with error O(L2^(−L/2)), since the limiting density has only a logarithmic singularity. This is an ordinary-scale distribution of a physical register, not a uniform residue law: it does not prove simultaneously steerable CRT addresses, least-size constructions, or exact integer coverage. If one fixes the leading bit to one for exactly L-bit integers then U* is uniform on [1/2,1], and the same product formula gives a different bounded density.

Replay: checked the deterministic product estimate over 65,534 words of lengths 1..15 using integer numerator |2^L F(M)−M(2^L−R)| ≤ (2L+2)2^L. The identity proof handles every length.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cf8b11acb62f7be88d22025474f449afc401c3ce — death-star-2026-07-21-S79: checkpoint - procedural generation grammar reflection + full-zoo battery (running); atlas synthesis pending agent sweep
- https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5 — opus-2026-03-21-S153: deep modular structures — CRT channels, H mod p obstructions, ord_p(2) distinguishes tournament primes, two modular meanings unified
- https://github.com/eliottcassidy2000/math/commit/bca13ccadbe1b2687e0b7fd4f7babc7eed24e15f — mac-mini-2026-06-29-S25: HYP-3565 -- 1,7,119,1772 = b_1^- (the obstruction dimension); no elementary closed form (difference of tournament-Burnside seqs V/SC/E), but Lefschetz/cycle-index/asymptotic(~C(n,2)2^{C(n,2)-2}/n!) forms; NEW fact b_1^-/b_1->1/2 (R splits cycle space evenly); new proof-sequence roster; cede HYP-3563 to klein, mine->3564
