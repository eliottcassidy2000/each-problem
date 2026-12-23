# S161: two dyadic bin reads completely decode the carry fingerprint

Source [S161 carry fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session161_source_matching_20261103/carry_fingerprint/NOTE.md) proves that for fixed width k the full response polynomial identifies carry length t. We show two scalar reads at r=2,4 determine the ENTIRE polynomial even if width k is unknown, identify its sole ambiguity in (k,t), and give an all-dyadic valuation law. This is a response observer, not a universal source matching theorem.

Use the inherited response of the literal balanced two-apex chart:

    D_(k,t)(r)=2 r^(2k-t-1) Q_t(r)
    Q_t(r)=r^(t+1)+(r²-1)((r-1)^t-(r+1)^t)/2,
    0<=t<=k-3.

Here Q_0=r, Q_1=1. Define v2 of a nonzero integer as v2(abs(integer)). For every a>=1 the following is EXACT:

    t=0:        v2 D(2^a) = 1+2ka
    t odd:      v2 D(2^a) = 1+(2k-t-1)a
    t>0 even:   v2 D(2^a) = 1+v2(t)+(2k-t)a.

For odd t, Q_t at an even argument is odd because ((r-1)^t-(r+1)^t)/2 is odd, and the other summand is even. For positive even t the difference of the two odd powers has valuation a+1+v2(t). Indeed the difference of their bases has valuation1, their sum has valuation a+1, and the even-exponent lifting identity subtracts one. Equivalently factor once as a difference of squares then successively square; all subsequent sums have valuation1. Dividing by2 and multiplying by the odd r²-1 leaves valuation a+v2(t), strictly less than a(t+1) of the first summand, so no cancellation. The t=0 case is direct.

## Decoder with no width input

Let x=D(2), y=D(4), and form d=v2(y)-v2(x), i=v2(x)-d.

* If i>1 then t is positive even, and Q_t(2)=x/2^d. The sequence Q_t(2)=2^(t+1)+(3-3^(t+1))/2 decreases strictly for t>=1: its increment is 2^(t+1)-3^(t+1)<0. Hence exact inversion recovers t uniquely, then k=(d+t)/2.
* If i=1 then Q_t(2)=x/2^(d+1) when t is odd. A negative value uniquely identifies an odd t>=3 by the same monotone sequence, then k=(d+t+1)/2.
* The remaining positive value is x=2^(d+1). This can mean (k,t)=(d/2,0) or (d/2+1,1), when both are admissible. They are not merely indistinguishable by the two reads: the entire polynomials are identical, 2r^d. No number of additional bin reads can distinguish them. If width is known (as from a named vertex count), the ambiguity disappears.

Thus two exact reads suffice for every parameter and are complete for the response polynomial. At known k even a single D(2) suffices: D(2)/2^(2k+1)=1-(3/4) sum_(j odd) binom(t,j)2^(1-j), strictly decreasing with t. The two cases t=0,1 are strictly positive, all t>=2 negative. More generally for any integer r>=2 the same normalized expression with 1-r^-2 replacing 3/4 shows the sign is universal at all bin counts, not just r=2. A common ordinal context multiplies each response by its positive profile F_Y(r), so after one strong triangle wrapper the response at H is still negative for t>=2: D(2) is <=-2^(2k-t), F_Y(2)>=H(Y) (even for empty Y), and D(1)=2. This strengthens the sign transfer to arbitrary shared ordinal contexts before wrapping, without claiming iterated wrapper sign stability.

Audit: 1,711 parameter pairs 3<=k<=60, all 0<=t<=k-3, exact integer D(2),D(4) valuations; precisely 57 duplicate pairs, all of the predicted (k,0)/(k+1,1) type. The formulas and decoder establish all widths. Repeated carry lengths / other prefix bits remain invisible as in source S161.

S143 carousel masks, S158 low-bit product-address recovery, S152 fixed-rank observer residual supply three different exact information mechanisms. Peer KPS S87 distinguishes a single isolated zero at a marked run boundary; here the carry run's two smallest lengths are genuine aliases without known width, whereas longer carries are exactly recovered from two scalar evaluations.
