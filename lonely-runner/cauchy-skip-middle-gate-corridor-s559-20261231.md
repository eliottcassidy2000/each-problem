# All-order skip-middle gate ladder: exact longest corridor and a uniform breaker range (S559)

Source [codex:2026-06-02:S559](https://github.com/eliottcassidy2000/math/commit/cea065e5e8e1cd8c63d8d5b001ff9a500dbfab53), HYP-2063. Its n=17 computation reports the skip-8 ladder positive longest-gap ratio 0.003676... and witness denominator 9248. The full exact formula follows from the only deleted AP difference.

Let k>=2, p=2k+1 (not necessarily prime), h=1/p. Let Q={1,...,2k} minus {k}; denote its closed h-safe set in y by S_Q.

## Exact longest component of S_Q

The maximum length of a connected safe interval is exactly

    W0 = 1/(2kp) = 1/[p(p-1)].

Proof of upper bound. If y in S_Q and ||k y||>=h, then the full AP is safe. Its p orbit points {j y:0<=j<=2k} are pairwise h-separated and thus equispaced, so such times form a finite unit grid. On any positive-length component the only missing constraint must be bad in the interior: ||k y||<h. More explicitly the affine tent crosses level h transversely (h<1/2); if it equaled h at an interior point, one adjacent interval would satisfy the full AP, impossible. Since speed 2k belongs to Q, the distance u=||k y|| must also satisfy 2u>=h (because u<h<=1/5 and ||2k y||=2u). Thus within a positive component h/2<=||k y||<=h. It cannot change branch through an integer or half-integer; it is an affine function of slope ±k. The component length is at most (h-h/2)/k=W0.

Attainment. The literal interval

    [2/p, (2p-1)/(2kp)]

has this length and is entirely safe. For speeds 1<=j<=k-1, j y lies within [h,1-h] without wrapping (the extremal endpoints suffice). For k+1<=j<=2k, j y lies within [1+h,2-h], again by endpoint inequalities. Hence the claimed interval works. It is maximal by the global upper bound.

## Add one primitive breaker to the dilated ladder

Let V={r} union pQ with gcd(r,p)=1; for general p the moving bank has p-1 speeds. The gate safe components have maximum length

    W = W0/p = 1/[p^2(p-1)].

For each l=0,...,p-1 translate the exhibited maximal interval in the y-coordinate by l and divide by p. These p physical intervals have identical length W. The breaker phases at their left endpoints range over a translate of the p-grid, because gcd(r,p)=1. A whole interval survives r iff its left phase lies in [h,1-h-rW], assuming rW<=1-2h. If this allowable arc has length >=1/p then at least one left phase lies within it, regardless of offset. In particular EVERY coprime breaker with

    r <= p(p-1)(p-3)

preserves a whole maximal corridor. Adding a speed cannot enlarge a safe component, so W is exact for every such input. The statement includes all original r=1,...,p-1.

For p=17, W=1/4624, ratio W/h=1/272=0.003676..., and the midpoint of a surviving translated interval is on the denominator 9248 grid before cancellation. This reproduces the source's precise corridor lengths and explains the factor 17*544 in its witness denominator. No fixed breaker range is presumed beyond the explicit bound; very large r can cut the corridor.

## Exact replay of original row and general widths

For k=2,...,10 build all rational boundaries (pj±1)/(p v) for v in Q, retain those in [0,1/2] and the endpoints therein. Sort by integer cross multiplication, test each adjacent midpoint by p min(v a mod b,b-v a mod b)>=b. Merge consecutive admitted cells and compare maximal width to 1/(2kp). This was used on the literal nine k values while deriving the global proof. The endpoint argument above proves all orders without a finite cutoff.

Three archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [folded multiplicity compiler](https://github.com/eliottcassidy2000/each-problem/commit/884ce8feaa1f69a02df1af3da3b12b3ecb9bd382) and [adaptive near-peak dwell collar](https://github.com/eliottcassidy2000/each-problem/commit/c658dd5c28afb656fc8d7884ecdcc0301b4ace31) likewise retain a physical interval, not just an extremal tick. This exact family theorem gives no general LRC(17) assertion.
