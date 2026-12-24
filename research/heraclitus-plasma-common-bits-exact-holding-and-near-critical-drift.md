# Two paths on common bits: exact holding law and family of intercept moment bounds

Partial source reading receipt: plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754, paper/parts/p07_machinery/two_paths_common_bits.tex lines 1–500 read. Pending 501 onward; no claim whole chapter read. The following sharpen the pair-chain section's displayed estimates directly; further source overlap will be checked on resumption.

## Exact wait, not just expectation
At gap g>0 and intercept B∈Z[1/3], conditional unread lower site X is Haar uniform in Z₂. First j steps hold iff the parity words agree iff (3^g−1)X+B≡0 mod2^j (source proof of eng_pair_chain vi). Put v=ν₂(3^g−1), w=ν₂(B) (infinity if zero). The source counts at most 2^(2+ν₂g) solutions. In fact g odd ⇒ v=1, g even ⇒ v=2+ν₂g by the same elementary squaring.

For W the number of steps up to and including next move:
- w<v: W=w+1 deterministically, since ν₂((3^g−1)X+B)=w for every X.
- w>=v: W=v+G, where G is geometric on {1,2,...}, P(G=j)=2^(-j). Divide the congruence by 2^v and use Haar-uniform unit multiplier; exact P(W>j)=1 for j≤v, 2^(v−j) for j>v.
Thus E W is w+1 or v+2; in particular g odd uniform upper3, not4. At g=0 and B≠0 wait is exactly ν₂(B)+1 (at zero intercept and tie the state is absorbing). The next signed move's direction is fair independently of W, by the source filtration property: decision to move precedes the fresh parity. This does not make successive waits independent, because the next intercept depends on the sign.

## Near-critical intercept moment
The source uses normalized intercept H=|I|/(1+3^g)=Γ² and square-root drift. Its exact signed W update says old-value multiplier is 1/2 or3/2 at agreeing parities; differing parities give (3/2)/(1+2z),(3/2)/(3−2z), 0<=z<=1, additive magnitude≤1/2. For every fixed α∈(0,1), by subadditivity and convexity of the average of the inverse-linear powers as a function of z, endpoint maximum gives
 E[H_{t+1}^α|F_t]≤κ_α H_t^α+2^(-α), κ_α=((1/2)^α+(3/2)^α)/2<1.
Strict inequality by Jensen since arithmetic mean of multipliers is1. Thus
 E H_t^α≤κ_α^t H_0^α+2^(-α)/(1−κ_α).
For α approaching1, 1−κ_α~(1−α)c with c=((1/2)ln(1/2)+(3/2)ln(3/2))/2>0. Choose α=1−1/ln R for R large, obtaining uniform-in-time tail P(H_t≥R)=O((H_0+ln R+1)/R) for fixed finite H_0 (or explicit initial term κ_α^t H_0^α/R^α). This is nearly first-moment tail, stronger than the square-root moment's R^(−1/2) bound, without claiming existence of an invariant distribution or finite first moment at unbounded t. Source pair survival rate remains unchanged; the extra control may sharpen intercept-truncation cost.
Source scope: Haar common-bit tracks or finite horizons using available unbiased bits, not deterministic independent Collatz futures. Analogy with Lagrange's pinned valuation cylinders, old S-unit determinant carry, and exact named waiting-time observer. Continue the chapter from line501.
