# S247: Middle-charge safe swaps have at most two row outliers
2026-12-24. Exact criterion, not an existence claim for growing physical intervals.
Sources [S247](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S247.md), [safe-token charge slice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/transfer/PROOF.md).

The physical protected-ear count is F(S)=h+2Σ a_i−Σ_{i<j in S}W_ij. Each count is odd, so every W_ij is even (apply formula to two-element cuts). The source tests universal safety of p→q in the k-token slice by the extrema of sorted (k−1)-subset sums of W_qj−W_pj, with safety |ΔF|≤2.

## Exact compression and charge support
Let n≥8 and 4≤k≤n−4. Put N=n−2, m=k−1; for j≠p,q let d_j=(W_qj−W_pj)/2 (integers), and A=a_q−a_p. Then the pair is safe for every k-cut containing p but not q if and only if there exists an integer c such that
    Σ_j |d_j−c|≤2,
    mc+Σ_{d_j>c}(d_j−c)−1 ≤ A ≤ mc+Σ_{d_j<c}(d_j−c)+1.
In this case c is the unique majority value and may be read from the median. In particular every safe pair differs by a constant row potential except at no more than two named sites; each of those two sites has unit perturbation if both occur. One exceptional site may have perturbation ±2.

Proof. Let d_(1)≤...≤d_(N), t=min(m,N−m)≥3. The spread from smallest to largest m-subset sum is Σ_{i=1}^t [d_(N+1−i)−d_(i)] (if m>N/2, subtract the complementary subset). A universally safe pair has spread ≤2. If d_(t)<d_(N−t+1), every summand is ≥1, contradiction. Therefore these values and all between equal c. All deviations are among the first/last t entries, so this spread is precisely Σ|d_j−c|. Conversely if the latter is at most two, at most two entries are exceptional. Since both m and N−m are at least three, the largest m-sum includes every positive exception and no negative exception, with the reverse for the smallest. Applying −1≤A−Σ_R d_j≤1 yields exactly the displayed inequalities. This proof uses actual integrality, not a continuous perturbation claim.

For a fixed pair p,q the same c and two outlier marks now determine the entire middle-charge range in which that pair is universally safe. Set P=Σ max(d_j−c,0) and Q=Σ min(d_j−c,0). The condition is
    A−Q−1 ≤ mc ≤ A−P+1.
Its interval length is 2−P+Q=2−Σ|d_j−c|. If c=0, the pair is either safe in every middle-charge slice or none. If c≠0, it is safe at at most floor((2−Σ|d_j−c|)/|c|)+1 consecutive middle-charge values. In particular a nonzero-potential edge with two unit anomalies can occur at at most one middle charge. Thus one can build the universal safe-pair graphs of all middle charges from O(n²) constant-size edge certificates: median, two named outliers, and an integer interval of admissible charges. No sorting per charge is needed; linear row selection gives O(n³) arithmetic work for constructing the certificates, plus any output graph expansion. Connectedness then gives the physical interval between witness cuts by the source token-graph theorem.

The endpoint slices k=1,2,3 and k=n−3,n−2,n−1 do NOT have this rigidity; they retain the general order-statistic test. A formal row chart with N=6 and d=(0,0,0,1,1,1) can pass a one-element range test, but not the three-element test.

## Replay
84,000 deterministic row/slice checks, comparing the spread test to the median l1 criterion and verifying the two exact extrema whenever it passes:
```js
for(let N=6;N<=12;N++)for(let v=0;v<3000;v++){
 let d=Array.from({length:N},(_,i)=>((Math.imul(v+31,i*8191+113)>>>((i%6)+1))%7)-3).sort((a,b)=>a-b);
 for(let m=3;m<=N-3;m++){
  let L=d.slice(0,m).reduce((s,x)=>s+x,0),R=d.slice(N-m).reduce((s,x)=>s+x,0);
  let c=d[Math.floor(N/2)],E=d.reduce((s,x)=>s+Math.abs(x-c),0);
  if((R-L<=2)!==(E<=2))throw Error("variation");
  if(E<=2&&(L!==m*c+d.reduce((s,x)=>s+Math.min(0,x-c),0)||R!==m*c+d.reduce((s,x)=>s+Math.max(0,x-c),0)))throw Error("extreme");
 }
}
```
These row tests are algebraic controls, not tournament enumerations.

Three roots: [balanced transportation marked ports](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_reconstruction_20261023.md), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431). Peer [Shannon's exact D1/D2 rotation-contact structure](https://github.com/eliottcassidy2000/each-problem/commit/eeb773d75ce678880594508b4a3e41ff72df449f) similarly detects structure in named contacts rather than total score. Here safety forces two exceptional contacts regardless of core size. It does not prove connectedness for any growing physical core or fill arbitrary odd targets.
