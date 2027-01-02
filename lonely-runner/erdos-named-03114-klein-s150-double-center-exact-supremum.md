# Transfer 832 / Klein S150 — exact supremum of the centered-double escape row
2027-01-02. Source: [actual Klein S150 commit and reflection](https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1). The source's named escape is W={L+1,...,L+11,2L+12}, L=lcm(2,...,37), whose small-denominator covering fails while M_41=8/41. The *physical* supremum is far higher and follows from a named relation preserved by the two-scale torus, not from the first clearing denominator.

For integers m>=1, L>=max(2m,ceil((2m^2-2m-3)/3)), define
V={L+1,...,L+2m+1} union {2(L+m+1)}.
Let c=L+m+1. The named last speed is twice the center c of the odd consecutive block. Then
M(V)=(L+1)/(3L+2m+3).
The only maximizing times mod1 are +-1/(3L+2m+3).

## Proof
The literal pair {c,2c} bounds M<=1/3. At t0=1/(3L+2m+3), all first block phases lie between (L+1)t0 and 1-(L+1)t0, and the added speed has distance (L+1)t0. Write delta0=(L+1)t0>1/4 and reflect any time t into [0,1/2]. It suffices to consider actual clearance delta>=delta0. Put z={ct}. From the pair constraints ||z||,||2z||>=delta>1/4 we have precisely the two ranges
delta<=z<=(1-delta)/2 or (1+delta)/2<=z<=1-delta.
By reflecting z to 1-z the two ranges are symmetric. In the lower range the neighbors c+-1 require z+-t to be safe. They do not wrap through 1 (z+t<1), and if z-t<0 its wrapped phase is at least z+1/2>=delta+1/2>1-delta. Thus t<=z-delta<=(1-3delta)/2. Since m*(1-3delta0)/2=m^2/(3L+2m+3)<=1/2, the same reasoning applies to the two extreme phases z+-m t, giving delta<=z-mt. The upper range similarly gives delta<=1-z-mt.

Write ct=j+z, j>=0 an integer. In the lower range,
delta<=min((L+1)t-j,1+2j-2ct).
The right hand side is a tent with peak (L+1-2mj)/(3L+2m+3), attained at t=(3j+1)/(3L+2m+3). In the upper range,
delta<=min(1+j-(L+2m+1)t,2ct-2j-1),
whose peak is (L+1-2mj)/(3L+4m+3). Only the lower range with j=0 can attain delta0, proving the assertion including unique reflected times. The source is m=5, so exactly M=(L+1)/(3L+13), tending to 1/3 from below, NOT to 2/25.

## Exact upper-band safe mass
At any delta>1/4 with m(1-3delta)<=1, delta<=1/3, the same neighbor arguments classify every safe cell without assuming the physical supremum. For each j>=0, the lower and upper ranges yield precisely the intervals in the reflected half-circle
[(j+delta)/(L+1), (j+(1-delta)/2)/c]
and
[(j+(1+delta)/2)/c, (j+1-delta)/(L+2m+1)].
Discard intervals with reversed endpoints and intersect [0,1/2]. The omitted block inequalities follow because all first phases between z-mt and z+mt remain in [delta,1-delta]; in either case the stated active bound and range already imply the opposite extreme is safe. The interval inequalities themselves force mt<=(1-3delta)/2<1/2. Summing both positive widths and doubling is the EXACT Haar mass. In the fixed-m, L->infinity limit, each of the two arithmetic progressions of widths has initial term asymptotic to (1-3delta)/(2L) and step magnitude asymptotic to m/L^2. Summing the arithmetic triangles and reflecting gives
lim rho_delta(V)=(1-3delta)^2/(2m).
At delta=1/3 the finite intervals vanish; for delta>1/3 the literal double pair forbids everything. The formula is a high-band result only; it does not purport to calculate every threshold.

## Replay and scope
Exact exhaustive rational maximum checks for m=1,...,8 and twelve L values each beginning at the displayed cutoff use reduced candidate denominators <=2 max(V); all 96 rows and 199,707 reduced numerators agree. The source's enormous L case needs no exhaustive height search. Its first clear of at least 2/25, not its supremum, was the scalar tracked by the small-denominator covering. Routing it into a rank-two limit theorem cannot establish the requested unrestricted 12- or 13-speed statement without additional assumptions.

Three archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [cellwise Farey integration](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). No unrestricted LRC claim.
