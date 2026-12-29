# Adaptive score-syndrome decoding: exact separation at six sites, and S26 closures

**Proved finite-exact:** for n=5 and n=6, worst-case adaptive arc reads to recover the ordinary Hamilton path count from the full named score vector are 4 and 6, respectively, including a strong-tournament promise. A score-aware nonadaptive bank has worst cost 4 and 9; a bank fixed independently of scores needs 6 and 10 by [Hadamard's fixed-bank theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798505736529909), also under the strong promise. Thus there is a genuine adaptive separation at n=6, not merely a score-dependent choice of bank. The full asymptotic adaptive threshold remains open.

## 1. Exact decision-tree recurrence

Let B be the current set of labeled tournaments consistent with the supplied score vector and observed arcs. An internal tree node queries one named unordered pair e, whose two orientation answers partition B into B_e0 and B_e1. If all H in B coincide then d(B)=0. Otherwise

d(B)=1+ min_{e splitting B} max(d(B_e0),d(B_e1)).

This is exact by induction: every deterministic zero-error tree must make one such query, and the independently optimal subtrees attain the minimum. No advantage from randomization is assumed or needed; this is worst-case deterministic query count. Represent B by a BigInt subset mask, precompute each query bitset and each H-class bitset, and memo every reached state. Relabel the already named score vector into nondecreasing order before choosing queries, which is harmless because the query cost and H are invariant under relabeling. Full labeled enumeration then needs only sorted score fibers.

For a score-dependent but nonadaptive bank U, the necessary and sufficient condition is that U meet the difference support of every pair of fiber members with distinct H. Exhaustively minimizing this hitting set gives its exact static cost. This bank can depend on the entire exact named score vector but not on the arc answers.

## 2. Results

n=5: all nine sorted exact score fibers have H constant except (1,2,2,2,3), with 14 boards and three H values. Its adaptive cost and score-aware static cost are both 4. The universal fixed-bank cost from the earlier theorem is 6.

n=6: there are 22 sorted exact score fibers. The nonconstant ones are

| score | labeled fiber size | distinct H | adaptive cost | score-aware static cost |
|---|---:|---:|---:|---:|
| 1,1,2,3,4,4 | 16 | 2 | 3 | 4 |
| 1,2,2,2,3,5 | 14 | 3 | 4 | 4 |
| 1,2,2,2,4,4 | 28 | 3 | 4 | 5 |
| 2,2,2,2,3,4 | 80 | 2 | 5 | 7 |
| 1,2,2,3,3,4 | 48 | 6 | 6 | 9 |
| 2,2,2,3,3,3 | 132 | 3 | 6 | 6 |
| 1,1,3,3,3,4 | 28 | 3 | 4 | 5 |
| 0,2,3,3,3,4 | 14 | 3 | 4 | 4 |
| 1,2,3,3,3,3 | 80 | 2 | 5 | 7 |

The maximum is 6 adaptive versus 9 static versus 10 fixed. The score fiber attaining the adaptive/static gap (1,2,2,3,3,4) consists entirely of strong tournaments: a nonstrong tournament with no source/sink singleton on six vertices must have at least two nontrivial extreme SCCs of size≥3, hence exactly two directed triangles, with scores (1,1,1,4,4,4). The other hard fiber and n=5 hard fiber are also strong. Therefore the equal upper and lower values for the strong promise hold without a separate restricted search.

**Binary cut parity comparison.** The complete binary Ferrers cut deck of the corpus gives named score parities, not exact scores. At n=5 there are three sorted parity vectors, each with 64 labeled completions, with adaptive H costs 5,5,3 for (0,0,0,0,0),(0,0,0,1,1),(0,1,1,1,1) respectively. Thus the worst cost is 5, below the full-tournament reconstruction dimension 6 but higher than 4 with exact scores.

## 3. S26: order-seven position uniformity and exact coefficient

The archive [S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) asks whether position-uniform (PU) is vertex-transitive at order seven and whether its numerical coefficient formula has a proof.

Exhaustively enumerate isomorphism classes by adjoining a vertex to every (n−1)-class in every possible orientation, then canonicalize adjacency under relabeling. Canonicalization can sort scores first and only permute within equal-score groups, because every isomorphism preserves scores. Class counts for n=2..7 are 1,2,4,12,56,456. For every one of the 456 seven-vertex classes compute exact endpoint-subset path counts E_a(S),B_a(S). The number of complete paths with a at position j is Σ_{S containing a, |S|=j+1} E_a(S) B_a((V\S)∪{a}). This is a bijective split at the marked vertex. For the diagonal M_aa take its alternating sum over j; off-diagonal entries use the usual two-path alternating convolution. Results:

* Exactly two classes are PU, and exactly those same two have M=(H/7)I at Boolean weights.
* Their canonical mask values (score-sorted lexicographic order, increasing ordered-pair bits read high-to-low) are 232512 and 238754. Their H values are 175 and 189, agreeing with the cyclic interval and Paley tournaments respectively. Both are vertex-transitive by translation; these two nonisomorphic examples exhaust the PU classes. There are three regular classes total.
* This is an exact finite result at n=7, not a claim of the conjecture for all odd n.

The next-to-leading coefficient has an all-n proof. Write the Hamilton polynomial with weights r+s_ij, where s_ij=±1/2 and s_ji=−s_ij. The selected skew edges must form a path forest. Reversing a free component of odd edge length cancels. At degree r^(n−3), only two selected skew edges making one length-two path survive. Its center v, unordered leaves u,w, and two orientations give

[r^(n−3)]H = −(n−2)! Σ_v [ (Σ_u s_vu)^2 − Σ_u s_vu² ].

The squared centered-score identity Σ_v(d_v−(n−1)/2)² = n(n−1)(n+1)/12 − 2t3 follows from t3=binom(n,3)−Σ binom(d_v,2). Also Σ_vu s_vu²=n(n−1)/4. Hence

**[r^(n−3)]H = (n−2)! [2t3 − (1/2)binom(n,3)].**

For odd n, the diagonal alternating-position trace is H because the signs over all positions sum to 1; hence this is precisely S26's tr(c_(n−3)) formula. The constant is −(n−2)! binom(n,3)/2, explaining −1/2,−30,−2100. This proof uses the exact two-edge forest, not a spectral heuristic.

## 4. Replay for adaptive and score-aware static thresholds

The following computes all score fibers, Hamilton labels, exact decision depths, and exact static hitting-set minima. Use parity=true,n=5 for the binary cut case (static parity values not needed for the above claim).

```js
function run(n,parity=false){
 const E=n*(n-1)/2,N=1<<n,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 const groups=new Map();
 for(let m=0;m<1<<E;m++){
  let d=Array(n).fill(0);
  for(let k=0;k<E;k++){let [i,j]=edges[k];d[(m>>k&1)?i:j]++;}
  if(parity)d=d.map(x=>x%2);
  if(d.some((v,i)=>i&&v<d[i-1]))continue;
  let s=d.join(),a=groups.get(s)||[];a.push(m);groups.set(s,a);
 }
 let ans=[];
 for(let [score,masks]of groups){
  let Hs=[],colors=new Map(),bitsets=Array(E).fill(0n),f=masks.length;
  for(let i=0;i<f;i++){
   let A=Array.from({length:n},()=>new Uint8Array(n)),bit=1n<<BigInt(i);
   for(let k=0;k<E;k++){let[u,v]=edges[k];A[u][v]=masks[i]>>k&1;A[v][u]=1-A[u][v];if(A[u][v])bitsets[k]|=bit;}
   let dp=new Int32Array(N*n);for(let j=0;j<n;j++)dp[(1<<j)*n+j]=1;
   for(let s=1;s<N;s++)for(let u=0;u<n;u++)if((s>>u&1)&&dp[s*n+u])for(let v=0;v<n;v++)if(!(s>>v&1)&&A[u][v])dp[(s|1<<v)*n+v]+=dp[s*n+u];
   let H=dp.slice((N-1)*n).reduce((a,b)=>a+b);Hs.push(H);colors.set(H,(colors.get(H)??0n)|bit);
  }
  let cs=[...colors.values()],memo=new Map();
  function sol(B){
   if(memo.has(B))return memo.get(B);
   if(cs.some(c=>(c&B)===B)){memo.set(B,0);return 0;}
   let best=E,seen=new Set();
   for(let v of bitsets){let a=B&v,b=B^a;if(!a||!b)continue;let key=a<b?a:b;if(seen.has(key))continue;seen.add(key);let d=sol(a);if(d+1>=best)continue;best=Math.min(best,1+Math.max(d,sol(b)));if(best===1)break;}
   memo.set(B,best);return best;
  }
  let d=sol((1n<<BigInt(f))-1n),dif=new Set();
  for(let i=0;i<f;i++)for(let j=i+1;j<f;j++)if(Hs[i]!==Hs[j])dif.add(masks[i]^masks[j]);
  let best=E;for(let q=0;q<1<<E;q++){let k=q.toString(2).replace(/0/g,'').length;if(k<best&&[...dif].every(x=>x&q))best=k;}
  ans.push([score,f,colors.size,d,best]);
 } return ans;
}
for(let [n,parity,expected]of [[5,false,[4,4]],[6,false,[6,9]],[5,true,[5,null]]]){
 let a=run(n,parity);if(Math.max(...a.map(x=>x[3]))!==expected[0]||(expected[1]!==null&&Math.max(...a.map(x=>x[4]))!==expected[1]))throw Error('worst-case');
 console.log(a);
}
```

## 5. Archive lenses

* [S26 numerical even-r hierarchy](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) now has the exact all-order top correction and complete n7 PU disposition.
* [Ternary Ferrers reciprocity gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md) gives precisely the cut-parity fiber. Here its adaptive count cost is genuinely different from exact-score decoding.
* [Four-class toggle cube](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-class-toggle-cubes-and-hidden-pair-clock_20261215.md) shows the Hamilton read may lose a joint direction even when a full physical face is visible. The minimax decoder may therefore stop before all edge labels are determined; only the H classes, not the entire remaining fiber, must agree.

The exact finite separation does not imply a subquadratic asymptotic query algorithm. [Euler's sensitive Latin-triangle lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798505826503279) remains complementary: upper-bound improvements and lower-bound witness families are separate tasks.
