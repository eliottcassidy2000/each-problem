# Removing r marked vertices can exempt at most 2r blocks from divisibility

Source: [math Session 228, root-deletion SCC divisibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md). Its one-root proof extends to any prescribed nonempty marked vertex set, retaining the correct unrestricted cover counts.

Let R consist of r vertices of T. Let B_i be the strong components of T−R in their forward order; any forward ordered decomposition would suffice. Write Q_i(j) for the number of ordered j-bin spanning path covers of B_i, allowing empty bins, and put g_i=gcd(Q_i(1),…,Q_i(r+1)). At a prime p put a_i=v_p(g_i). Then

    v_p(H(T)) ≥ sum of the a_i after discarding the 2r largest,

with all terms discarded if there are at most 2r blocks.

Proof: partition Hamilton words by the order of their r marked vertices. This creates r+1 bins of unmarked paths; additionally record which bins are empty and, for each nonempty bin, the block of each endpoint adjacent to a marked vertex. There are at most 2r distinct boundary blocks. The two exterior endpoints require no mark. A nonboundary block may assign vertices to exactly those nonempty bins whose block bounds include it, with the exterior lower or upper bound left open. It may use any subset of those allowed bins: the required nonempty endpoints of each bin were already secured in boundary blocks. Thus its local contribution is exactly Q_i(j_i) for the number j_i of allowed bins, or zero if no bin is allowed. Within a boundary block the marked endpoint requirements may instead impose restrictions. Every chosen local path piece concatenates uniquely within its bin because all cross-block arcs point forward. Empty bins between consecutive marked vertices only require checking their direct arc; infeasible profiles contribute zero.

Consequently each nonzero case is divisible by the product of g_i outside its boundary. At p this costs at most the 2r largest nonnegative valuations, regardless of which endpoint blocks coincide or which case is summed. Summing preserves the claimed bound. At r=1 it is exactly the source theorem.

**Explicit family of obstructions.** For a triangle, Q(j)=j(j²+2): assignments of its three vertices to j labelled bins give j³ terms if every induced subset has one Hamilton path, and the j constant assignments each add two. This polynomial is divisible by 3 at every integer j, and Q(1)=3, so g_i=3 for triangle components for every r. If deleting r marked vertices leaves t triangle components interspersed with singleton components, then 3^max(t−2r,0) divides H(T). In particular no prime count other than 3 can occur for that deletion shape when t>2r. Sharpness is inherited only at r=1; the theorem neither realizes all possible valuations nor solves the tournament count conjecture.
