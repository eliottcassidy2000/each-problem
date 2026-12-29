# A marked Dedekind correlation decodes the CRT hexagonal signs

The [primitive Dedekind hexagon ledger](https://github.com/eliottcassidy2000/each-problem/commit/3fc86fb2e5cf06fab029a9902ec1258166aec158) proves that the unshifted full sum and every divisor-stratified primitive sum forget the CRT choice of root of h²−h+1 mod q. A genuinely marked correlation resolves the ambiguity exactly.

Let S_q(r)=((r/q)), using residue r mod q, with S_q(0)=0 and S_q(r)=r/q−1/2 for 1≤r<q. For unit h mod q define
C_{h,q}(a,b)=Σ_(r mod q) S_q(r+a) S_q(hr+b).
The unmarked Dedekind sum is C(0,0).

**Theorem (mixed difference stencil).** With integer forward shifts Δ_a,Δ_b,
Δ_aΔ_b C(a,b)=−1/q+(1/4)·mult_{ {0,−1,h,h−1} }(b−ha),
where multiplicities and comparisons are modulo q.

Proof: ΔS_q(r)=1/q−(δ_{r,0}+δ_{r,−1})/2. Multiply the two first-difference stencils and sum r. The constant and two single-delta contributions give 1/q−2/q=−1/q, since h is a unit. Double-delta overlap occurs for r∈{−a,−a−1} and hr+b∈{0,−1}, exactly the four stated intercepts. ∎

**CRT sign read.** For every ambiguous prime-power factor Q=p^e of a hexagonal root modulus (p≡1 mod3, so p≥7), compute its two roots c,1−c. Neither is 0,1,−1 modulo Q. They are distinct and not adjacent: difference ±1 would imply 2c≡0 or2, impossible. At a=0,b=c the mixed difference of the local C_{h mod Q,Q} is −1/Q+1/4 iff actual local h=c, and −1/Q otherwise. Thus four marked rational correlation evaluations per ambiguous prime power (or one binary stencil decision) recover the sign independently, then CRT recovers h. The prime3 contributes its unique root2 with no decision, and cannot lift to9. This is optimal in the number of binary sign decisions, not a lower bound on raw correlation read complexity.

The local correlation is obtainable from a full modulus q=QR without prior access to h modQ: sawtooth distribution gives Σ_(j=0)^(R−1) S_q(x+jQ)=S_Q(x). Therefore
Σ_(j=0)^(R−1) C_{h,q}(a,b+jQ)=C_{h mod Q,Q}(a,b)
by grouping r into residue classes modQ. So four such aggregated full-modulus reads per factor suffice (each aggregation uses R raw shifts). This identifies the physical marking needed to recover information lost by the unshifted divisor sums.

Full recovery is also possible on the original q without CRT: at a=0 put K_b=4(Δ_aΔ_b C(0,b)+1/q). For 1≤h≤q−1, Σ_(b=0)^(q−1)b K_b=q+2h−2, giving h exactly. Count repeated stencil sites with multiplicity.

## Fourier counterpart

For the unnormalized transform in b with factor exp(−2πikb/q), C(a,b)=C(0,b−ha) by change of index, hence the ratio of Fourier coefficients on consecutive a rows is exp(−2πikh/q). The coefficient at a=0 is `hat S(k) hat S(−kh)`, and for k≠0 with z=exp(−2πik/q),
hat S(k)=−(1+z)/(2(1−z)).
For odd q and unit h both factors are nonzero at k=1, so the ratio identifies h modq. Taking k=q/Q reads the local CRT phase. This is a marked frequency quotient, not a scalar Dedekind sum or a claim that measuring a complex phase is a one-bit read.

## Replay

Integer-scaled sawtooth values 2q S were used to verify 1,314 marked stencil evaluations across all 185 hexagonal roots at odd q≤500. At q=91 the four h values 10,17,75,82 have distinct sign pairs (1,0),(1,1),(0,0),(0,1) using the smaller roots modulo7 and13 as candidates. The unshifted divisor sums cannot distinguish any of the four.

Independent reviewer checked the stencil, local decision and Fourier convention. This complements [physical odd-table carries](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), the [two-coordinate exact Farey comparison observer](https://github.com/eliottcassidy2000/each-problem/commit/3e66a14972c048595e15a59c1ef1adc9442befae), and the [nearest periodic alias bound](https://github.com/eliottcassidy2000/each-problem/commit/f0f012544213dc9af17d267071dd82143a1bd123): labels on physical translates or frequency rows matter where aggregate sums erase orientation. It supplies the missing marked CRT observer, not a general LRC inequality or a proof of Hardy's conjecture.
