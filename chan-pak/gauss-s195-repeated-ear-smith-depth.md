# S195: exact repeated-ear observation and sharp ear-depth growth

Status: **proved** for the actual cyclic two-vertex ear and strong-core grammar. The general Chan–Pak spectrum remains open. No literature-priority claim.

Sources: [pinned S195 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S195.md), especially strong-structure/PROOF.md (the canonical module hull and product lower bound), pathcover-algebra/PROOF.md (fragment polynomial and unbounded rank), and logarithmic-growth/PROOF.md (different rooted grammar). S194 quotient word law supplies the maximal-run perspective. Other roots: S170 integral Smith jets, S188 return multiset factorials, S190 planar observation Smith ladder. Cauchy's Opus S19b distinguishes triangle-only from full cycle data: [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/1b7c15463a82a84e77eae189109f0fee8c2985cc). Here the full path-cover profile is retained, not merely the directed-triangle census.

## 1. A four-diagonal production operator

Let a_j(U) count unordered covers by j nonempty directed paths, a_0=0 for U nonempty, and a_j=0 above its order. Define P_U(k)=sum_j a_j (k)_j, the number of ordered k slots covering U, empty slots allowed. Define E(U) by the actual cyclic ear U -> a -> b -> U.

For every nonnegative integer k,
```
P_E(U)(k) = k P_U(k+1) + k^2 P_U(k) - k P_U(k-1).
```
For k=0 both sides are zero, interpreting the polynomial on all integers. For k>=1, when a,b occupy one path in that order they must be consecutive; split that slot at ab, leaving k+1 ordered slots of U (k choices). When b precedes a in one path, it is b, nonempty U-run, a, so there are k(P_U(k)-P_U(k-1)) possibilities. When they occupy distinct paths, a terminates its slot and b starts its slot, giving k(k-1)P_U(k). These exhaust all possibilities and are reversible.

Expanding in falling factorials yields the nonnegative operator L:
```
j -> j+2 : 1
j -> j+1 : 2j+1
j -> j   : j(j+2)
j -> j-1 : j(j-1)
```
Indeed k^2(k)_j=(k)_(j+2)+(2j+1)(k)_(j+1)+j^2(k)_j, and k[(k+1)_j-(k-1)_j]=2j(k)_j+j(j-1)(k)_(j-1). The zero index is never reached. Consequently H(E^r(U)) is the weighted walk count from the initial profile indices to 1 in r steps. The exact first ear is 3H+2a_2, matching the archive's ordered two-cover count.

## 2. Exact minimal count for prescribed ear depth

Fix an induced nonempty strong core S. In any S195 strong-growth run with r cyclic pair steps (and arbitrary intervening mixed one-vertex additions), select only S and the r actual named pairs in temporal order. Every pair was uniform on the entire earlier core, so the restricted tournament is exactly E^r(S). Induced monotonicity of H gives
```
H(T) >= H(E^r(S)).
```
This is sharp for every S and r: E^r(S) itself has exactly r pair steps in the saturated-core grammar. Each next pair is uniform on the current core and all later pairs are too; no mixed singleton interrupts the chain. This closes the exact minimum without optimizing the much larger ambient graphs.

For any fixed nonempty S, as r tends to infinity,
```
log H(E^r(S)) = 2r log r - 2r log log r + O_S(r).
```
Proof: let n=|S|, and M be the maximum index of a contributing walk j_0,...,j_r=1, j_0<=n. Each step of increment delta has weight at most 3 M^(2-max(delta,0)). Its total positive displacement is at least M-n, so the weight is bounded by 3^r M^(2r-M+n). At most 4^r step words per starting index exist, and 1<=M<=n+2r. Summing over the fixed initial coefficients and bounding by the maximal weight proves the upper estimate. Explicitly if M<=r/log r the exponent is at most 2r log(r/log r)+O_n(log r); otherwise put t=M log r/r>1. For sufficiently large r, log M>=0.5 log r, hence (2r-M+n)log M <= 2r log(r/log r)+r(2 log t-t/2)+O_n(log r). The parenthesized function is bounded above.

For the lower bound, a_1=H(S)>0. Choose odd M within 2 of r/log r. A walk starting at 1 ascends by +2 to M, stays there for r-(M-1)/2-(M-1) steps, then descends by -1 to 1. The ascent has weight 1, stay weight at least M^2 and descents have positive integer weight. The stay product alone has logarithm >=2r log M-O(M log M), exactly the claimed lower estimate. Thus the maximal possible number of forced pair stages below H=X is asymptotic to log X/(2 log log X), for fixed S. The archive's simple product fence had leading coefficient only one in r log r. The new bound separates the true two-leg growth from the number of pair operations.

## 3. One repeated physical probe has exact integral Smith form

Take any fixed cutoff N. Observe y_r=H(E^r(U)), r=0,...,N-1, for a seed of order at most N. Let R_(r,j) be the coefficient of a_j in y_r. Downward steps decrease j by at most one, so R_(r,j)=0 for j>r+1. At j=r+1 the only walk is all downward, hence
```
d_j = R_(j-1,j) = j! (j-1)!.
```
Every walk from j down to 1 must cross down from each h=j,j-1,...,2 at least once, acquiring the distinct factors h(h-1), so every R_(r,j) is divisible by d_j. Therefore R=B diag(d_j), with B lower unit triangular over Z. Left multiplication by its integral inverse gives the diagonal, already in divisibility order since d_(j+1)/d_j=j(j+1). This is the exact Smith form for every N. No rational inversion hides the factorial tax. The first rows are [["1","0","0","0","0"],["3","2","0","0","0"],["15","22","12","0","0"],["123","266","312","144","0"],["1479","4078","7284","7200","2880"]].

For input degree at most N, exact y permits exact recovery of the whole unordered cover profile. The same physical repeated-ear probe bank has rank N on transitive sources of sizes 1,...,N (their Stirling cover matrix is unit triangular). Hence even this *single fixed two-vertex strong ear* context language requires unbounded linear state, a stricter restriction than the archive's growing-context family.

Mod p^b the formal coefficient module kernel has size p^(sum_j min(b,v_p(d_j))); to recover the profile modulo p^a, b>=a+v_p(d_N) is sufficient and necessary for arbitrary coefficient vectors. This last optimality is for the free coefficient module, not a claim that all vectors arise from tournaments. Legendre gives v_p(d_j)=sum_{h>=1}(floor(j/p^h)+floor((j-1)/p^h)). The exact rank modulo p is min(N,p-1). Larger seed coordinates cannot alter these first N observations at all, regardless of seed order.

For modular iteration on arbitrarily long pure-ear ladders, a downward step from p^b to p^b-1 is zero modulo p^b, so the finite positive-index register 1,...,p^b-1 closes. In particular modulo 3, a_2' = 2a_2 and a_1'=2a_2; singleton seeds have a_2=0, so H(E^r(K1)) is divisible by 3 for every r>=1. This does not assert that mixed singleton escapes must retain that divisibility. Mod 5 the singleton sequence of full four-dimensional states repeats after 12 steps, with H residues 1,3,0,3,4,0,4,2,0,2,1,0. Thus 5 divides these counts iff r=2 mod 3. Mod 7 the six-coordinate state has preperiod 2 and period 3, H residues 1,3 then repeating 1,4,2. These small modular checks are independent of the asymptotic proof.

## 4. Replay and limits

Exact integer replay: 8702 coefficient checks against independent subset DP on every labelled tournament of orders 1 through 5 with its ear. Evaluate path counts for every subset by endpoint DP; for unordered covers recursively choose the part containing the least-labelled vertex, multiply by its induced H, and recurse with one fewer part. Compare all coefficients with L. The 18 by 18 read matrix has 324 checked entries, including every divisibility and diagonal. Singleton counts [[0,1,"1"],[1,1,"3"],[2,2,"15"],[3,3,"123"],[4,4,"1479"],[5,5,"23955"],[6,6,"496479"],[7,8,"12725547"],[8,9,"393325815"],[9,11,"14373107907"],[16,23,"47465104421431113960279"],[32,58,"8176688000364855903771499318968810062888722392191938250775"],[64,144,"248909601251360926…"],[128,346,"401838589993949285…"],[256,815,"183592779692451551…"]] (columns: r, decimal digits, exact value or prefix). For larger rows use sparse integer vectors with the four transitions in section 1. The modular register replay starts at e_1 and uses the same transitions modulo p, discarding indices >=p.

These are exact finite tests accompanying all-order proofs. The extremal theorem only controls the forced pairs of S195's specified growth grammar. It does not bound the number of mixed singleton additions, establish prime/7p coverage, or resolve Chan–Pak. The productive next distinction is the exact tax of mixed singleton interruptions versus the forced pure-ear subsequence, not an inferred scalar density from a finite census.
