# A 7/4-debt weighted Principia excursion tail (and the missing pointwise tariff)

30 December 2026. Source audit: [Principia Collatz Campaign, pinned dataset revision 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), CC BY-SA 4.0, credit Principia contributors. The downloaded curated verified.parquet SHA256 cf6500b71bff0646db211db6762dde6a16bb4d7e9d08095e7f5c3696fda029f3 matches the export manifest. README v2 explicitly says the conjecture is open; ledger 0 depends on open rows 3 and 4 (cycle and divergence). The export is a text scan, not a new Lean build. In particular, I read the literal declaration and proof text for CollatzConjecture.ATGExcursionTail.last_card, exits_le, children_le, children_tail, remainder_step and last_23; the following is a new elementary mathematical extension of that specific tail result, not a new Lean replay or a claim about the exact wording of an external announcement.

## 1. Exact carrier and the 7/4 register

Use shortcut T(n)=n/2 on even n, (3n+1)/2 on odd n. At clock t write o_t(z) for the number of odd steps, so the affine slope numerator is 3^o, denominator 2^t. Every t-bit parity word occurs once on z∈[0,2^t), by the triangular parity lift. The [archive minimum-credit theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) uses the accelerated odd-step debt 7m−4K_m. It is exactly D_t(z)=7o_t(z)−4t at accelerated endpoints t=K_m, and extends naturally to all shortcut prefixes.

In the cited Lean proof lastSet k B t is contained in the union high t ∪ shifted(high t), where high t consists of residues having 3^o>2^t; more precisely every included residue has at least one of the neighboring arms z,z+1 with slope exceeding B·2^t. children_le prices each live residue by at most 2t+3 and liveSet is a subset of lastSet. The normalization prefixMass is 2^(k.bits)(β/2)^t, as used in exits_le. Unweighted exits_le gives 2^(k.bits+1)(29β/30)^t, so children_tail is a finite geometric remainder for 29β/30<1. The theorem does not by itself establish a global pointwise positive price for an unpaid case.

## 2. Weighted theorem

Let ρ,q≥1 and β≥0. Let
    g(ρ,q) = (ρ^(-4)q^(-29)+ρ^3q^17)/2,
    r = β g(ρ,q).
For each last residue z of the above chart, weight its child charge by ρ^max(D_t(z),D_t(z+1)) (compute the second arm modulo 2^t). This is a nonnegative **parent debt** weight, not a claim about the child's own debt on its subsequent orbit.

For every B≥1 and every t,
    weightedChildren_t ≤ 2^(k.bits+1) (2t+3) r^t.
Consequently for r<1 the entire tail from H onward is bounded by
    2^(k.bits+1) r^H [(2H+3)/(1-r) + 2r/(1-r)^2].
The same bound holds for any finite partial tail. In fact if B≥3^j with j≥0 integral multiply the bounds by q^(-46j).

**Proof.** Since 3^29=68630377364883 < 70368744177664=2^46, any high arm with 3^o>B2^t and B≥3^j satisfies 46o−29t>46j. In particular o/t>29/46>4/7 for t>0, so its D_t is positive. Because D_t increases with o, the arm with larger debt among z,z+1 is a high arm whenever at least one arm is high. Therefore its weight is at most the sum of the high-arm weights on the two arms (each is positive). The shift z↦z+1 mod 2^t permutes residues. Bound one high-arm contribution by q^(-46j) times the sum over all parity words of ρ^(7o−4t) q^(46o−29t), and use independent binary enumeration of the finite word bank (NOT independence along a named integer orbit). Its normalized value is exactly q^(-46j) g(ρ,q)^t. Multiply by the two arms, β^t, k.bits factor and child count bound. Summing the two geometric series produces the remainder.

A simple exact rational choice:
    ρ=q=101/100, β=103/100,
    r = (103/200) ((100/101)^33 + (101/100)^20) < 1,
    r≈0.999250953954049.
No numerical inequality is required: multiplying by 200·101^33·100^20, the condition is
    103(100^53+101^53) < 200·101^33·100^20.
Thus even a strictly increasing exponential charge on the old 7/4 debt is compatible with a shrinking late aggregate at a time tariff 1.03. For β=1.02 the same charge has a substantially larger contraction margin. Unweighted and weighted costs must not be conflated; this is a different, explicit upper budget with the same set and child count.

## 3. Why this is not yet a pointwise proof

The archive shows that the least nonnegative forward 7/4 credit is M(u)=sup_m(7m−4K_m) and its finiteness at every positive odd u is equivalent to Collatz. A finite-cylinder price is not a positive lower bound on the necessary physical payment to a named unresolved seed. In our example a single all-odd cylinder has normalized tilted price (βρ³/2)^t≈0.530605015^t, decreasing to zero even though its debt is 3t. The 2-adic integer −1 follows that word at all depths. Each finite prefix also has positive integer realizations, e.g. 2^t−1. This does not exhibit a divergent positive orbit; it exhibits exactly why even the new exponentially debt-weighted tail cannot alone exclude a named infinite survivor.

A valid additional target would be a proof that whenever a fixed positive seed has not been discharged, a descendant in the actual later-case chart retains a charge bounded below by c(seed)>0 independently of date (or a normalized bundle whose total is at least c(seed)). Such a bound plus the shrinking tail forces its discharge. It is not implied by the weighted lemma. The old immutable-source account and native run interface give receipts on their explicitly permitted library, not coverage of all positive roots.

References: pinned [old 7/4 minimal credit and algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), [immutable-source run credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md), [small-memory selectable inverse policy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-collatz-small-memory-minplus-policy-tradeoff.md). The latter differs from the forward deterministic task. The source's row 232 similarly invokes explicit PositiveUnitPredecessorMass in its implication from vanishing bad-start proportion; do not remove a hypothesis because the aggregate decreases.

No Collatz proof, no new Lean verification, no claim to have located the specific newest unpublished announcement beyond the pinned available export.
