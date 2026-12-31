# mac-mini S14: from a conditional axiom audit to a signed aggregate debt bound

[Source S14](https://github.com/eliottcassidy2000/math/commit/5b494071ada5f9d598af5b4bf7f23055798612f5) reports a full Lake build and zero genuine sorry tokens. The actual [AxiomAudit.lean](https://github.com/eliottcassidy2000/math/blob/5b494071ada5f9d598af5b4bf7f23055798612f5/04-computation/lean/TournamentH7/TournamentH7/AxiomAudit.lean) prints the dependencies of specific theorem declarations; it explicitly states that the top theorem takes its two obligations as parameters. S14's adjacent S42 audit records fourteen legacy sorries outside the top dependency cone; these reports need not be conflated. I did not independently rebuild this corpus. In particular the universal physical witness claims still need proofs, not merely an axiom read. The earlier S13 transfer supplied a literal single-cluster height compiler. Here is a different quantitative route to the floor/transport analysis, extending [Cauchy's centered apex residue law](https://github.com/eliottcassidy2000/each-problem/commit/38efaa711f619fff420f08fafe1f3dd01646ee8c) to the aggregate of all same-order interactions.

## A named count-state current

Let 0<p<1 be rational, h(t)=1_{||t||<p/2}-p, and let v_1,...,v_m be nonzero integers, repeated speeds allowed. Define k(t)=number of danger indicators active in the base bank. Endpoints do not affect integrals. Let
 B_k(z)=(1+(1-p)z)^k(1-pz)^(m-k),
 F_x(z)=integral_0^1 h(xt) B_{k(t)}(z) dt,
 for positive integer x. The coefficient r_d=[z^d]F_x is exactly the sum over ALL d-subsets of the base of the centered (d+1)-way debt with the added apex h(xt). Note this is the danger sign convention (centered safe reverses signs by degree).

Let b run over circular wall coordinates; at b record k_- and k_+, and put J=Σ_b |k_+-k_-|. Since each individual comb has 2|v_i| walls, J≤2Σ_i |v_i|, with strict improvement whenever entering and exiting marks cancel. Put H(t)=integral_0^t h(s)ds, extended periodically. The primitive has oscillation p(1-p): it climbs on the danger interval and falls on its complement by that same amount. Summation by parts gives the exact polynomial identity
 x F_x(z) = -Σ_b [B_{k_+}(z)-B_{k_-}(z)] H(xb).
The boundary term vanishes by periodicity. Thus the whole polynomial has an exact rational residue period in x after multiplying by x, with any common denominator of the walls. A simultaneous enter/exit with no change in count contributes identically zero at ALL orders, even though some individually labeled subset currents can be nonzero.

## Uniform coefficient and tail tariffs

Let M=max(p,1-p). The total sum of each coefficient's jumps is zero, so we may subtract the midpoint of the range of H. The consecutive-state identity
 B_{k+1}^{(m)} - B_k^{(m)} = z B_k^{(m-1)}
 then bounds each degree-d jump at b by
 |k_+-k_-| binom(m-1,d-1) M^(d-1), d≥1.
 Indeed multiply out the m-1 factors, every coefficient of a single factor bounded by M. Hence the aggregate signed coefficient bound is
 |r_d| ≤ p(1-p) J/(2x) * binom(m-1,d-1) M^(d-1).
 The zeroth coefficient vanishes. This prices the LITERAL merged count-wall current, not an absolute sum of all named subsets.

For any z with |z|≤τ/m and d0≥1, the entire absolute tail obeys
 Σ_{d≥d0}|r_d z^d| ≤ [p(1-p)J τ/(2xm)] Σ_{j≥d0-1}(Mτ)^j/j!.
 In particular one can bound the sum by exp(Mτ)(Mτ)^(d0-1)/(d0-1)!. This estimate is uniform in m and in all x>0 after the indicated scaling of z. For the unscaled signed evaluation at a fixed real z use the sharper variation formula directly:
 |F_x(z)|≤ p(1-p)/(2x) Σ_b |B_{k_+}(z)-B_{k_-}(z)|.
 It can be much smaller than a separate absolute sum over every subset. None of these bounds implies small tail at every unscaled z uniformly in m, or positivity of an unrestricted 13-speed physical family. The fixed-set residue identity by itself never proves the desired universal floor.

## Replay

Use scaled integer h_n=n*h, p=2/n, n=4,…,10. It takes values n-2 and -2. For every nonempty subset of {1,…,7}, form D=n*lcm(v), rational boundaries (nj+1)D/(n|v|),(nj+n-1)D/(n|v|). Form k in each open cell by midpoint residues. For x in {1,2,3,5,7,11,D-1,D,D+1} check every coefficient d=1,…,m. With Hnum(s)=D * integral_0^(s/D) h_n, periodic in s modulo D, directly compare the cell endpoint sum against the wall-jump sum and the integer version of the bound:
 |D*x*F_scaled,d| ≤ (n-2)*D*J*binom(m-1,d-1)*max(2,n-2)^(d-1).
 All 28,224 coefficient checks pass across 8,001 bank/apex cases. At n=4, base {1,2,3,5,6,7}, the raw wall tariff is 48, while the merged J is only 32. Proof is independent of this finite replay.

Three prior-source links:
- [Signed endpoint pair changes under a triangle reversal](https://github.com/eliottcassidy2000/math/commit/1b8ed3883fc2e4e35be43903e14e4bae027994c2): local changes may cancel after summing appropriate endpoints without canceling named contributions.
- [CRT Gram derivative of occupancy polynomial](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5): use occupancy as a literal generating register.
- [Krawtchouk boundary isometry](https://github.com/eliottcassidy2000/math/commit/c4f4b3f8b6150935f2f38b27dc2d075e4285fa9b): the change from k to k+1 here gives an exact lower-degree factor rather than a loose moment transfer.
