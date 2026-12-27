# Polynomial Hamilton-count escape in the physical Farey partner graph

The [literal Farey partner equation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/target_collatz_transitions_20261113/history/FAREY_PARTNERS.md) retains physical observations H and P2 (ordered two-slot directed path cover count, empty path allowed). For an ordered module pair, unit gate is j(6p+h)−6hq=e∈{−1,1}, where h=H(M),p=P2(M),j=H(N),q=P2(N). If hj>1, a ratio path in this oriented gate increases P2/H by a fixed positive amount at each step. We show a polynomial lower bound on the Hamilton count along any sequence of nontrivial physical gates, even with arbitrary singleton padding.

## Core two-slot ratio bound

For a tournament T on s vertices let Q range over disjoint packs of actual directed odd-cycle occurrences of length at least three, including the empty pack. Write k=|Q| and used(Q) for total vertices on those cycles. The Rédei–Berge odd-packing identity gives H(T)=Σ_Q 2^k. The ordered two-slot count is exactly

    P2(T)=Σ_{S⊆V} H(T[S])H(T[V\S])
         =Σ_Q 2^(s+2k−used(Q)).

For the second equality, each cycle in a pack chooses one of the two slots; each uncovered singleton independently chooses either slot; the Hamilton count contributes its usual factor 2^k. A pack with k>=1 has used−k>=2. Thus

    P2(T)/H(T) <= 2^s (1/4+3/(4H(T))).

For every strong component of size s>=3, Busch's sharp strong minimum (as recorded in the [cycle-rich minimum](https://github.com/eliottcassidy2000/each-problem/commit/099232c92f4c9f81796d5b2ef8b19b7cf2902ba8)) is f(s)=f(r)5^k for s=r+3k with r=3,4,5 and f(r)=3,5,9. Put beta=3 log_5 2≈1.2920296742. Then

    P2(T)/H(T) <= H(T)^beta.

Indeed divide the preceding bound by f(s)^beta; the required inequality reduces to 1/4+3/(4 f(r)) <= f(r)^beta /2^r at each r. At r=3 these are 1/2 and 3^beta/8≈.517; at r=4 they are 2/5 and 1/2; at r=5 they are 1/3 and 9^beta/32≈.534. As k grows, the left side decreases and the right side remains fixed since 5^beta=8. Monotonicity in H completes the bound.

H and P2 each multiply across ordinal joins: a directed path in any chosen slot passes through the components in forced order, and the two slot assignments are independent on their disjoint vertices. Consequently **after stripping all singleton SCCs**, the ratio r_core=P2/H satisfies r_core<=H^beta. The empty stripped core has h=P2=1 and also satisfies the inequality. A singleton SCC contributes a factor2 to P2/H but does not change H.

## Escape at the physical unit gate

Write h,j for adjacent Hamilton counts, a,b for their respective singleton counts, and p_0,q_0 for stripped-core two-slot counts. Then p=2^a p_0, q=2^b q_0, and the gate says

    2^a p_0 j − 2^b h q_0 = (e−hj)/6.

If hj>1 this RHS is a nonzero integer, hence min(a,b)<=v2(|e−hj|/6). With M=max(h,j), at least one of the actual adjacent ratios is at most

    M^beta * (M²+1)/6.

Yet the gate says exactly

    q/j − p/h = (1−e/(hj))/6,

so both adjacent ratios are within 1/3 of that bound. The difference is at least 1/9 for any nontrivial gate (hj odd and >=3), and at least 2/15 using the entry guard excluding multiples of3. Thus after i consecutive nontrivial edges beginning at ratio r_0, we have

    r_0+i/9 <= (M_i^beta (M_i²+1))/6 + 1/3,
    M_i=max(H_i,H_(i+1)).

In particular M_i=Omega(i^(1/(2+beta))) with exponent .3037639690... , a polynomial height-escape requirement rather than the logarithmic lower bound obtained by only using core order <=H and P2<=H·2^order.

Also the exact cycle-rich minimum alone implies stripped core order<=3 log_3 H; using that weaker estimate would already make the escape polynomial with exponent 1/(2+3log_3 2)≈.256885. The odd-pack two-slot inequality saves more. This does not establish that an infinite physical path exists, or that any of the exponents is sharp.
