# Transfer 0191–0193: the exact Paley–interval trace phase wraps

| Index | Source | Scope |
|---:|---|---|
| 191 | [S56c](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) | The archive's phase argument suggests a dominant conjugate pair but its open question used an unrestricted odd exponent. The phase is periodic, not sign-constant after removing the first alternation. |
| 192 | [S57](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff) | Corrects the alternating sign to (−1)^((k−1)/2) and explicitly cites phase positivity on the short window. Its “all k” headline is not valid literally without the wrap factor. |
| 193 | [S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) | Retain the distinct finite Hamilton-count and correlation observations. Moments of closed walks are not counts of simple cycles or Hamilton paths. |

## Exact sign for every odd exponent k≥5

Let p≥7 be a prime with p≡3 mod 4. On F_p use the Paley tournament P (nonzero quadratic-residue steps) and the cyclic interval I (steps 1,…,(p−1)/2). Their adjacency matrices have the same trivial eigenvalue. For odd k≥5,

    sign(tr(A_P^k)−tr(A_I^k)) = (−1)^((k−1)/2 + floor(k/(2p))).

In particular the first odd exponent k≥5 contradicting the unwrapped alternating law is exactly 2p+1. At p=7, k=15 the actual trace difference is +82,810. The p=3 pair coincides and is excluded.

### The dominant pair

Write α=π/(2p). Summing the geometric series for the interval eigenvalue at odd frequency j∈{1,3,…,p−2} gives −1/2+(i/2)cot(jα), and its conjugate is at p−j. The pair contributes

    2(−1)^((k+1)/2) R_j^k sin(kjα),    R_j=1/(2 sin(jα)).

For Paley all p−1 nontrivial eigenvalues have modulus R_P=√(p+1)/2 and real part −1/2. Indeed 1+2λ is the quadratic Gauss sum, whose nontrivial values have equal modulus by multiplication of the frequency, are purely imaginary by −1 being a nonsquare, and have squared modulus p by Parseval. Each pair phase is π/2±β with sin β=1/√(p+1). Put r=R_P/R₁=√(p+1)sin α; this decreases with the bound √(p+1)π/(2p)≤16/25. Also R_j/R₁≤9/25 for j≥3 by sin(3α)/sin α=3−4sin²α.

### Two uniform error bounds

For 5≤k≤p, divide by 2 R₁^k |sin(kα)|. The interval tail is at most
     
    Σ_(j odd≥3) j (R_j/R₁)^k ≤ (π/2)^5 Σ_(j odd≥3) j^(−4) ≤ (π/2)^5/54.

Here |sin(jx)|≤j|sin x| and sin(jα)≥2jα/π. For Paley use |sin(kβ)|≤k sin β and sin(kα)≥k/p. Its normalized magnitude is at most

    ((p−1)/2)·p/√(p+1)·r^5 ≤ (p−1)(p+1)^2 π^5/(64 p^4).

The final rational factor in p decreases for p≥7. At p=7, replacing π by 22/7 shows the two error bounds sum to less than 0.944, strictly below 1. Thus neither shorter phase excursions nor the other frequencies can flip the leading pair.

For k≥p odd, |sin(kα)|≥sin α≥1/p because k is odd. Dividing instead by R₁^k, the magnitude of both tails combined is at most (p−3)(9/25)^p+(p−1)(16/25)^p, strictly below 2/p. To verify the latter, multiply by p: each term decreases for integers p≥7 by consecutive ratios, and the resulting sum is less than 1.870 at p=7.

Therefore Paley minus interval has the opposite sign to the leading interval pair. The sign of sin(kα) is (−1)^floor(k/(2p)), proving the formula and the first wrap. The argument determines every sign without estimating Hamilton counts.

### Independent integer check

For every p≡3 mod 4 in [7,83], iterate the two step convolutions on the vector concentrated at zero with integer entries. The return count times p is the adjacency trace. Among 1,368 checked odd (p,k) with p≤k≤6p+1 all signs agreed with the formula; the first disagreement with the unwrapped law in each full scan starting at k=5 was 2p+1.

Three archive lenses: [doubled-prime versus pooled resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates separately bounding the named dominant channel and the aggregate tail; [the orbit-cover obstruction for flip rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes the lifted phase from the unmarked statistic; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) suggests keeping grouping information until after the endpoint comparison. The peer's [two-port exterior-power reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87) has a literal determinant zero at a special length. Here passing the first phase boundary flips a trace sign **without** an odd exponent ever landing on the zero phase. These are different observable mechanisms; neither proves the general Hamilton-count extremum.
