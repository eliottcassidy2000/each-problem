# The plateau product fence in every long window of a typical octave

Fix d>=2. The [height fence](./plateau-height-fence-mixed-radix-maximal-products.md) says that if r3 has a complete plateau [s,e] containing n<e, every AP-free mixed-radix product of d actual maximum n-parents has width at least 1+(s-1)(1+e+...+e^(d-1)). The previous global conclusion was lower logarithmic density 1-1/d for the obstruction. It also holds locally in *every* sufficiently long moving window inside a typical octave, with an explicit rate.

For J large, all but O(J^(3/4)) of the octave indices j in [J,2J) have the following property. In any integer window I inside [2^j,2^(j+1)) of length >= 2^j J^(-1/8), the fraction of n for which that width fence prevents a product fitting in [0,n^d) is

    1-1/d + O_d(J^(-1/8)).

This is the proportion certified by the stated numerical fence, not an upper bound on the proportion actually excluded from the product class. It uses actual maxima at every n but neither signed power mean follows, since arbitrary larger extremizers need not be products.

## Good octaves force all intersecting plateaux to be short

Put G_j=log(2^j/r3(2^j)). Use the geometric dyadic partition estimate in [prefix localization without the log loss](./signed-prefix-localization-without-log-loss.md): for every y in octave j, |log(y/r3(y))-G_j| is bounded by C R_j, where
    R_j=sum_(i<=j+1) 2^(-alpha(j+1-i)) (G_(j+1)-G_i), alpha=log_3 2.
The cited proof uses the progression-specific separated digit product and Behrend growth; it gives sum R_j=O(sqrt J) over [J-O(1),2J+O(1)]. Also G_(j+1)-G_j <=R_j. Apply Markov to j and its immediate neighbors (including j+1) with threshold eta=J^(-1/4). Outside O(J^(3/4)) indices, all y in [2^(j-1),2^(j+2)) then have log(y/r3(y))=G_j+O(eta).

If [s,e] intersects the central octave, pick n in that intersection. For any other point y of the same plateau within the enlarged band, the log-loss difference is exactly log(y/n). Hence it is O(eta). Neither end of the plateau can lie outside the enlarged band, since otherwise a point on the plateau at fixed relative distance from n inside the enlarged band gives a contradiction. Thus e-s=O(eta 2^j) uniformly for every plateau touching the central octave.

## Conditional rank becomes uniform within each window

For a complete plateau write D=e-s. Expanding the actual height threshold gives
    [1+(s-1)(1+e+...+e^(d-1))]^(1/d)
       = s+(1-1/d)D+O_d(D^2/s+1).
The number of certified n on this plateau is therefore (1-1/d)(D+1)+O_d(eta (D+1)+1), with rounding and the requirement n<e absorbed in the O(1). Summing over complete plateaux inside I contributes total error O_d(eta |I| + number of plateaux). The two incomplete edge plateaux cost O(eta 2^j) more, or O(J^(-1/8)|I|). The number of touched plateaux is at most r3(2^(j+1))+O(1), so the remaining error divided by |I| is at most O(J^(1/8) r3(2^(j+1))/2^j). The [Kelley–Meka bound](https://arxiv.org/abs/2302.05537v6), in the same weak stretched-exponential form used in the dossier, makes this negligible. The resulting uniform local estimate holds even for windows selected after observing the actual plateau structure. For the equivalent rank observation replace the height threshold by any fixed fractional plateau rank: averaging within any such moving window gives an asymptotically uniform rank variable.

This makes the obstruction local on typical logarithmic scales. It does not say that the exceptional octaves have zero ordinary density or compare the unrestricted maxima at n, n^p and n^(p^2).
