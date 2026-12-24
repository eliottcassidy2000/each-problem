# The Stirling deficit is local to label support, not a block interaction

Source: [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8). The original observation at k=3 is exact, but the signed forest response remains uniform within a fixed number r of components.

On each prescribed r-label subset of the f free blocks, the guessed signed words number 2r! S(k,r). Of these, precisely 2r! binom(k−1,r−1) have no split label. The true forest contribution is instead 2^r binom(k−1,r−1). Thus the deficit on this subset splits disjointly into
- 2r![S(k,r)−binom(k−1,r−1)] from split-label words;
- (2r!−2^r) binom(k−1,r−1) from excess orders even among contiguous-run words.

The second deficit begins at r=3; the first at k=3,r=2. At k=3 each of r=2 and r=3 contributes four per label subset, giving 4[binom(f,2)+binom(f,3)] = 4 binom(f+1,3). So the archived discrepancy already combines two different mechanisms. For fixed k and f→∞ the no-split proportion tends to 1, but the true-to-guessed ratio tends to 2^(k−1)/k!; asymptotically the entire loss comes from excess label orders. All formulas describe the unpinned cube.
