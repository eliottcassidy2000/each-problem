# One nearby real base forces the maximal-parent product fence at every power

Fix 0<delta<1. For each large integer n there is a subset of relative Lebesgue measure 1-o(1) in [n,n+n^(1-delta)] such that, for every base x in it and every integer p>=1, the size m=floor(x^p) cannot support an AP-free mixed-radix product of d_p actual maximum m-parents in length m^(d_p), where one may take
    d_p = ceil(n^delta p^2 log n).
This is simultaneous over unbounded p, with no exclusion of base scales n. It is a result for a growing number of digit factors, not a claim for a fixed product arity or for unrestricted r3(m^(d_p)).

The ingredients are the [plateau height fence](./plateau-height-fence-mixed-radix-maximal-products.md), the [common nearby real base](./coherent-all-power-plateau-sampling.md), and a terminal-tail estimate rather than a whole-edge-plateau loss.

## Uncertified portion of an arbitrary plateau

Let [s,e] be a complete plateau of r3 and set L=e-s+1. For s>=3 we have e+1<=2s. The sufficient part of the height fence excludes the maximal-parent product for every integer m in [s,T), where
    T = e ((s-1)/e)^(1/d).
Here T<e, so the required strict pre-endpoint condition is automatic. By the mean value bound, since (s-1)/e>=1/3,
    e-T <= 3 L/d.
For a real y with floor y on that plateau, all uncertified y therefore lie in the terminal strip [T,e+1). Separate [T,e), of length at most 3L/d, from the final unit interval [e,e+1). This separation is important for incomplete edge plateaux.

## Pull back through all p powers

For fixed p, put Y=n^p and Y'=(n+n^(1-delta))^p. In y-space use density w(y)=y^(1/p-1)/p, which converts intervals to their x-lengths. On a whole plateau [s,e+1), w changes by at most a factor two, so [T,e) costs O(1/d_p) of its preimage length. There are at most two incomplete plateaux crossing Y or Y'. Each costs O(n/(p d_p)) in absolute x-length, not the entire plateau's preimage: its full terminal strip costs at most (3L/d_p)w(s), and s is at most Y' and comparable to the touched endpoint. Thus the total terminal-strip relative cost is
    O((1+n^delta/p)/d_p).
Its sum over p is O(1/log n).

For the single final units, choose delta' between delta and 1; partition [Y,Y') into complete tiles of length W=floor(n^(p(1-delta'))) and at most one remainder. Every final-unit start e is followed by an increment r3(e+1)-r3(e)=1. Their number in an integer-endpoint tile is at most r3(W+2) by interval subadditivity. The weight w distorts proportions in one tile by at most 1+W/Y. The weak stretched-exponential form of the [Kelley–Meka bound](https://arxiv.org/abs/2302.05537v6) bounds the fraction for the complete tiles by O(exp(-c(p log n)^beta)), uniformly. The preimage of the residual tile relative to the x-window is at most n^(delta-p delta')/p. Both errors are summable over p, with total o(1). Taking the union of all failure sets proves the assertion.

The relative exceptional fraction is O(1/log n)+O(exp(-c'(log n)^beta)+n^(delta-delta')). More generally any diverging multiplier in place of log n suffices. For each fixed p, changing from n^p to floor(x^p) changes its log-loss by o(1) as in the common-base note, so the proof obstructs the specified high-arity direct product even on common nearby samples preserving both fixed signed defects. It does not estimate their signs or resolve the fixed-length asymptotic.
