# Same-depth sliding and pooled windows

In the two-value test, sliding one mark never helps beyond the middle position. With no raw reads, the exact depth-s pooled cost is 2^popcount(s), except at powers of two where one middle mark suffices. [Proof, including adaptive lower bound](https://github.com/eliottcassidy2000/math/blob/e25744850750dd83c8e738a82e0dd3d162b26a4b/research/heraclitus_gilbreath_sliding_pascal_marks_exact_overlap_and_pooled_budget.md). This does not carry over to unbounded half-gaps or establish Gilbreath.
