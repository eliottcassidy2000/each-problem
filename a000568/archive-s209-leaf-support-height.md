# Exact support density on the paired-black leaf carrier

[S209](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/README.md) proves the count support of the fundamental paired-black converse-merged multigraph leaves is exactly `{3^k : k≥1} ∪ {5·9^k : k≥0}`. These are actual leaves under those multigraph conventions, not arbitrary tournaments or ordinary graph degrees.

The two sets are disjoint by the factor 5. Consequently for real X≥5 the number of distinct leaf Hamilton counts through X is exactly `floor(log₃ X)+1+floor(log₉(X/5))`. With an order ceiling n≥4 instead, the corresponding count is `floor((n−1)/3)+1+floor((n−4)/6)`, by the two minimum-order formulas. Imposing both ceilings simply takes the smaller admissible exponent bound within each family. Thus the carrier has zero distinct-count density despite exponentially many possible labeled graphs. The supplier distribution can still strongly favor one family or one order: the exact support count does not decide either of S209’s two typical-value laws.

This is a precise sidecar for comparing the metagraph’s named class incidence to a scalar support statistic, not a new exclusion from the unrestricted tournament spectrum.
