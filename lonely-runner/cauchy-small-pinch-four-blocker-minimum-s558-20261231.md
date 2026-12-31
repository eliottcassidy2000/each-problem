# Sharp four-blocker minimum for every small distinct-pair pinch at n=14 (S558)

Source [codex:2026-06-02:S558](https://github.com/eliottcassidy2000/math/commit/253ee079750a7ddaa6b104e711c8c395b9596531), actual THM-396. It proves that a single universal blocker of a reduced-sum <=14 pair is a true sum-multiple shield and gives a five-nonshield cover. We strengthen both the count and the example.

## Theorem

For any distinct positive pair a,b with D=a+b, g=gcd(a,b), s=D/g<=14, if every pair-safe pinch m/D is blocked by spectators but no spectator is a multiple of D, then there are at least FOUR spectators. Four suffice for a literal distinct pair and distinct nonshield speeds. This is uniform in D, without a numerator or height cap.

The pair-safe residues are P={m mod D:s does not divide m}, |P|=D(1-1/s), where 3<=s<=14 because the speeds are distinct. A nonshield c has order q=D/gcd(c,D)>=2. Let d=gcd(q,s), A(q)=2 floor((q-1)/14)+1. Its exact rejected fraction within P is

    R(c) = [s A(q)-d A(q/d)]/[q(s-1)].

Proof: on the full D-grid the c-phases form q equally spaced points, each with equal multiplicity, and A(q) of them are strictly bad. Among excluded m=s l, the phase order is q/d, hence its bad fraction there is A(q/d)/(q/d). Subtract and normalize by 1-1/s. This formula also proves the single blocker case.

## At least four

For q=2, the rejected set is precisely the even m in P, regardless of c. For q=3, A(q)=1 and R<=1/3, with equality only if gcd(s,3)=1; every such blocker rejects exactly m≡0 mod3 inside P. For q>=4, A(q)/q<=1/4: obvious up to 14, then A(q)<=(q+6)/7<=q/4. If s>=4 the formula gives R< (s/(s-1))/4<=1/3, since the subtractive term is positive. For s=3 the case d=1 gives the same <=1/4; d=3 implies q>=6 multiple of3 and A(q)/q<=1/5 (q=6,9,12 directly and q>=15 from the bound), so R<3/10. Hence if no order-2 blocker is present then at most three nonshields cannot cover: union bound would require all three reach exactly 1/3, but these are the identical order-3 masks.

If an order-2 blocker is present, focus on the uncovered odd m in P. There is at least one since m=1 is pair-safe. D is even. For q odd, restricting to odd m preserves the phase fraction; if s is even no odd m is excluded and the fraction is A(q)/q<=1/3. If s is odd then the parity bit is independent of both moduli q,s and the exact R is unchanged, <=1/3.

For q even, the images of odd indices are exactly the odd residues mod q with multiplicity. The proportion strictly bad among those odd residues is

    4 floor((q+13)/28)/q <= 1/4.

To check the bound: if the floor is j>=1, the smallest even q realizing j is >=28j-12, and 4j/(28j-12)<=1/4. If s is even, no odd m is excluded; if s is odd, at most a 1/s fraction of odd m is excluded, so conditioning gives <=(1/4)/(1-1/s)<=3/8. Thus every other blocker rejects strictly less than half the remaining odd pair-safe marks, including another order-2 blocker (zero there). Two more cannot cover. This proves the four-blocker lower bound for every distinct pair.

## Sharp physical example

Take a=6,b=12,D=18,s=3, with spectators c=1,5,7,9. The six even pair-safe residues {2,4,8,10,14,16} are rejected by 9. The other three spectators reject respectively {1,17}, {7,11}, {5,13}, forming a literal partition of the remaining six odd safe residues. None is a multiple of 18. Thus four are enough, with no appeal to an arbitrary synthetic cover. This improves the source's five-blocker example; it does not say there is no witness away from this pinch.

Archive lenses: [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [two-erasure cover tradeoff](https://github.com/eliottcassidy2000/math/commit/8c5fd7d49462a48d2fa82d42c58f7898306851d0), [blind-erasure wheel](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a). The peer's [45-grid fractional gap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f62f7cfa9fff4b96c2f1a4d1a5fe8455896ddc23) illustrates the same need to preserve actual masks beyond cardinality. The exact [prime-pinch numerator average](https://github.com/eliottcassidy2000/each-problem/commit/401716fbc9495b0dff94184cb420dda587e08b0f) is the complementary lift test; this proof covers all pair-safe numerators including nonunits. The local cover minimum is exact, not a global LRC(14) proof.
