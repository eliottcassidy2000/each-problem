# Fair marks of every bounded stationary shortcut profile

Let T be the positive shortcut Collatz map, S_t(n)=3^K n/(2^t T^t(n)) with K the odd count to time t. Suppose |p|<=1 and p(n)=S_1(n)p(Tn). Neither positivity nor an asymptotic mean is required. This proof uses the [affine joining estimate](https://github.com/eliottcassidy2000/each-problem/commit/656adc09ca85e6065aa052dac3d4897709370f68), not convergence to 1.

For q>=1 let W_X(r)=sum_{n<=X,n=r mod q} p(n)/n and W_X=sum W_X(r). Uniformly for X>=3,

    sum_r |W_X(r)-W_X/q| / log X  <<  min(1,sqrt(log(2q)/log X)).

In particular every subsequential logarithmic mean c has *all* fixed residue masses c/q, including dyadic parity words (a bijection with the dyadic residues) and ternary nonunit cells. This is simultaneous total discrepancy for each modulus up to subpower size, not a relative error per cell in that growing range.

## Proof

For any H>=1 and n>=1, iteration and T^i n>=n/2^i give

    |p(n)-p(T^H n)| <= 1-S_H(n) <= sum_{i<H} 1/(3T^i n) <= 2^H/(3n).

Here the product only loses factors at odd steps. Thus a short exact merge is sufficient even though p need not be invariant under merging.

For 0<=b<q on Y<=n<2Y take H=floor(log_2(Y)/2). On any subinterval of this block, the count failing the full-cylinder joining test for n and n+b by H is at most

    C Y sqrt(log(2q)/log Y) + O(2^H),

by the integer shift case of the cited estimate and counting residues, for Y>=4. On successes the discrepancy is O(2^H/Y). Weight by 1/n and sum dyadic blocks, using the trivial estimate at the bottom. Thus the sum of |p(n+b)-p(n)|/n through X is O(sqrt(log(2q) log X)). Reindexing n+b back to n costs O(log(2q)) in total absolute mass (omitted first b terms, harmonic weight change, terminal overhang). For q<=X this is absorbed; otherwise use the trivial bound. Hence W_X differs in l1 from each translate by at most the same order. Averaging the translates gives the claim.

## A pointwise strengthening on odd progressions

If q is odd and q<=sqrt(Y), even the individual unweighted class means on [Y,2Y) differ from the whole mean by

    O(sqrt(log(2q)/log Y)).

Indeed compare two classes by the shift b<q taking one to the other. Use H=floor(log_2(Y/q)/2). On the first progression, consecutive terms run through a full set of residues mod 2^H in each period because q is odd. The relative exceptional proportion is O(sqrt(log(2q)/log Y)+2^H q/Y); a bounded number of endpoint terms costs O(q/Y). Apply the same short-merge inequality and average over the second class. This uses the actual progression, not a division of the total discrepancy estimate by q.

Fixed-mark fairness alone does not control the long postcritical clock, unsigned mass c, or signed terminal contrast of a moving survival profile. Compare the [arrival-profile reciprocal averaging step](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L755-L816), which works with a different section function and does not presume that function is stationary.
