# S315: exact self-converse spectrum from strong centers and mirrored squares

[Pinned spectrum packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/README.md).

Let M be the ordinary Hamilton-count spectrum, including 1, and C the counts of strong self-converse tournaments, including the singleton value 1. Then the complete self-converse spectrum is exactly
```
{ d b² : d∈C, b∈M }.
```
Necessity follows from the intrinsic ordered SCC decomposition: a converse isomorphism pairs opposite components and leaves at most one strong center. Multiplication of Hamilton counts gives the form. Conversely choose any tournament B of count b and a strong self-converse D of count d. The actual ordinal sum B⇒D⇒B^op is self-converse by reversing its three blocks and using the center anti-isomorphism. It has exactly d b² paths. For d=1 the center can be omitted, or a singleton can be used.

Thus ordinary square factors can transport whole families of exact self-converse values; there is no corresponding arbitrary multiplication of two self-converse counts. For a squarefree target greater than one the whole question is a strong self-converse center, not mirroring. In particular finite odd gaps that are squarefree cannot be repaired by multiplying diagonal blocks. On the other hand a single strong self-converse witness at d gives every target d b² for ordinary attainable b, including arbitrarily large literal witnesses from b=3^k. This removes the hereditary chart-membership guard in the earlier restricted S27/S28 cap because the ambient ordinal join is now allowed. It does not decide the strong center spectrum.
