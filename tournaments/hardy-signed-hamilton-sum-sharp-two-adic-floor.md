# Sharp 2-adic floor of the signed Hamilton path sum

Archive [S35c10](https://github.com/eliottcassidy2000/math/blob/43fc93060744978157d656d0fddb2dc17af5e6e1/03-artifacts/drafts/signed-hp-permanent-skeleton.md) asks for the minimum valuation of S(T)=Σ_{permutations P} ∏ skew edge signs. For even n it vanishes by reversal. For odd n≥3 put N=(n+1)/2 and L=floor(log2(N−1)). Then the **exact minimum over tournaments** of v2(S(T)) is
min(n−1−v2(N), n−L).
Equivalently n−max(v2(n+1), L). Here zero values have valuation infinity.

Proof: the archived OCF Eulerian transform gives W(0) as the sum over disjoint odd-cycle packs of 2^p F_{2m}(0), where p is number of cycles, defect 2s=Σ (length−1), and m=N−1−s. The transitive master is F_{2m}(0)=(−1)^m T_{m+1}/4^m with positive tangent number T. As established by the tangent EGF and von Staudt–Clausen (or the archived [Mersenne-rung calculation](https://github.com/eliottcassidy2000/each-problem/commit/a3f29b9acf9dabeb506dc65503971952361559c5)), v2(T_j)=2j−2−v2(j). Since S=2^(n−1)W(0), each pack contributes a signed term of valuation n−1+p−v2(N−s).
The empty pack gives n−1−v2(N). For a nonempty pack p≥1, 1≤N−s≤N−1, so v2(N−s)≤L; hence valuation≥n−L. This proves the floor.

Sharpness: if the empty floor is no larger than the other bound, use a transitive tournament, so only the empty pack occurs. If the nonempty floor is strictly smaller, the only way to attain it is p=1 and N−s=2^L, the unique positive multiple of 2^L in [1,N−1]. Set ell=2(N−2^L)+1. The coefficient at the floor is therefore c_ell(T) modulo 2. Choose a transitive ell-site core with just the outermost arc reversed, and adjoin transitive singleton sites by ordinal sum to order n. All cycles lie inside the core and it has exactly one directed spanning cycle (use the sole reverse arc, then ascend through all vertices). Thus c_ell=1, attaining the floor. In the tie case the leading coefficient is 1+c_ell mod2, because the empty unit term is odd and exactly this nonempty type can reach the same floor.

Examples: n=3,5,7,9,11,13,15 gives respective sharp valuations 1,4,4,7,9,11,11. The floor is a logarithmic digit law, not floor(n/2)+1. It explains both ancient n=5,7 divisibility and why n=9 is the first nonempty-lowest example. No claim that S=0 follows from valuation parity.

This is a sharp exact all-order refinement of the [weighted OCF formula](https://github.com/eliottcassidy2000/each-problem/commit/9a3a33dccae245faa31fb96b6a212f7262f84e59). It also contrasts with [Littlewood's low Burnside valuation](https://github.com/eliottcassidy2000/each-problem/commit/fa69917dcd6ba912dc77ef907f200427c3045a84), where a unique lowest cycle partition appears in a different counting problem.

Exact signed subset-DP sharp witnesses (n,core size, sum, valuation): [[3,1,"-2",1],[5,1,"16",4],[7,1,"-272",4],[9,3,"5760",7],[11,1,"-353792",9],[13,7,"10721280",11],[15,1,"-1903757312",11]]. All match.
