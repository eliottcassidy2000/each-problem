# March 5 opus S1: one pass for every rooted deletion claim

[Historical computation checkpoint](https://github.com/eliottcassidy2000/math/commit/c03aa6a81a3301aa32caf38b50ea6c8de72f69eb) independently checks Claim A after deleting each marked vertex. There is one shared-support recurrence that evaluates the underlying odd-cycle model for all marks at once and exposes a useful exact consistency check.

Let c(U) be the number of directed Hamilton cycles on the induced set U when |U|≥3 is odd, and zero otherwise; cycles are counted up to rotation. Set Z(∅)=1. For every nonempty mask S, let v be its least vertex. Then

    Z(S)=Z(S−v) + 2 Σ_(v∈U⊆S) c(U) Z(S−U).

The two options are v untouched, or its unique named cycle. Thus Z(S) is the activity-two packing polynomial on S. Compute it bottom-up on all masks. Next recover **each** root deletion difference on the full mask V using

    H(V)−H(V−v)=2 Σ_(v∈U⊆V) c(U) Z(V−U).

The right side uses the shared subset table, while the left can be verified independently using one ordinary endpoint DP for all induced masks. Summing this equation over all vertices makes a useful checksum: the right side becomes 2Σ_U |U|c(U)Z(V−U), where each cycle support is charged once per vertex, not once per cycle.

The Z recurrence has O(3^n) arithmetic summands on all masks; the final all-root accumulation costs O(n2^n). The same c(U) table can be generated with O(n³2^n) arithmetic operations by running endpoint subset DP once per starting vertex and collecting a cycle only when that starting vertex is the least label of its support. Conversely the ordinary Hamilton-path DP uses O(n²2^n) stages; these are intentionally different replays. The recurrence certifies the cycle-side bookkeeping, not a new proof equating it with H. It extends the S13 marked occupation census and keeps the overlap support that the old total cycle histogram lost.
