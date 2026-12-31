# Full first-backward-drop depth law, uniformly in growing progressions

Use the [last-long-record restart](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc). Its charging is valid: on a shortest path from a smaller odd donor, all intermediate sites strictly exceed the target; the source of the last long strict record edge determines its own first lower successor, without requiring the orbit to terminate. The rest of the record chain has only short edges. This supports a stronger law than total event density.

Let L(n) be the shortest actual depth to a smaller positive odd ancestor, or infinity. Let L*(u) be the first shadow-cylinder depth at a 3-adic input, or infinity. Choose uniformly among odds n∈[X,2X) in any residue class a mod Q containing odds. Compare L(n) to the Haar law of L* conditioned on u=a mod 3^v_3(Q). With γ=1−log_3 R=.05004447... as in the donor count, the total variation distance is

    O(Q X^(−γ) (log X)^12.8),

uniform in the residue class and Q<=X/4. In particular it tends to zero uniformly for Q<=X^(γ−ε), any fixed ε>0. At Q=1 this controls all marked depth probabilities jointly, including infinity.

Proof: choose k=floor(log_3 X). Rhin's logarithmic separation gives δ_k=min_(1<=d<=k)||d log_2 3|| ≫ k^(−13.3) (apply the same real lower bound as in the [polynomial guard](https://github.com/eliottcassidy2000/each-problem/commit/6aec156410181997cdd4dcb98169fcbe2121d052) to the nearest integer). Thus Xδ_k>=10k. For each j<=k the exact equality of the through-j events implies equality of the depth-j labels on physical inputs. Disjoint short shadow cylinders intersect the arithmetic progression by CRT; each conditional shell count has error O(Q/X). The total short-label absolute error is O(Q R^k/(X sqrt(k))) using the coarse candidate count, without a factor k.

For the aggregate finite tail j>k, the restart bound from the cited proof is E_k(X)/δ_k in absolute count, or O(Q(r^k+R^k/X)/(δ_k sqrt(k))) after restricting to this progression. Here r=R/3. The conditional Haar finite tail is at most 3^v_3(Q) times the unconditioned tail O(r^k/sqrt(k)), hence no larger than the same error scale. The mass discrepancy of the infinity label is bounded by the short discrepancies plus the two finite tails. This gives the claimed total variation bound on the entire countable depth register. Moreover on actual inputs the two depth labels themselves can disagree only if the actual label is finite and >k: every shadow path is a physical path, and every short actual first label matches its shadow label. Thus the same bound controls their direct mismatch rate.

This result is conditional on the checked restart argument and classical two-log estimate only, not on convergence or a computable search bound for arbitrary individual ancestors.
