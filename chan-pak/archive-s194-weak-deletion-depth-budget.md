# Weak deletions consume multiplicative budget along an induced chain

[S194](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S194.md) proves `H(T)≥3H(T−v)` whenever the parent T is strong and its vertex deletion is not. The constant is sharp for the stated sector. It is not an inequality for every proper induced pair without the strong-to-weak premise.

For a nested single-vertex deletion chain of tournaments, multiply this factor over only the weak-deletion steps, and use ordinary Hamilton-path monotonicity at the rest. If exactly r steps are strong→nonstrong, then `H(first)≥3^r H(last)`; consequently `r≤floor(log₃(H(first)/H(last)))`. Equality in the product requires every charged step to be an equality case of the weak-deletion bound, and every other step to preserve H. The latter condition is independently constrained by the singleton-SCC criterion recorded in our S191 note. Counts alone are not a certificate that such a chain exists.

**Next test:** use the factor budget before running a named induced-ancestry search, and retain which steps are allowed to switch strongness. This coexists with the archive’s explicit missing 13⊂41⊂127 chain; the budget is only a necessary filter, not a replacement for joint physical constraints.
