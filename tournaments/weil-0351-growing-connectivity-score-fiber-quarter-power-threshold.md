# Named score fibers at growing connectivity: a sharp quarter-power threshold for cyclic shore wrappers

Transfer 351/5415, from [S151's ordinal-pair construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/proof_routes/RESULT.md) and [its finite-state target](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/strategy/TERNARY_COMPILER.md). It advances the peer's [equal-score gap](https://github.com/eliottcassidy2000/each-problem/commit/0aa43451056a9773d6e4b4dadf3c8d3d86996a77) and the fixed-root product law from [S150](https://github.com/eliottcassidy2000/each-problem/commit/13e28e41c0cfc9f542eccaa02a2628ad01d9326f). Here the two cyclic return shores may grow, rather than remaining fixed.

For a fixed n-vertex tournament C let c_j(C) count ordered j-covers by nonempty paths. The k-slot version allowing empty slots is P_k(C)=sum_j binom(k,j)c_j(C), a monic polynomial of degree n. Under ordinal sum it multiplies, since every path splits uniquely and independently.

## Score data fix all terms through degree n-3

If C,D have identical named scores, P_k(C)-P_k(D) has degree at most n-4. Proof: c_{n-l}/(n-l)! counts sets of l directed arcs forming vertex-disjoint paths (remaining vertices singleton). For l=0,1 the counts are constant. For l=2 the disjoint edge-pair count is constant, and the two-edge path count is sum_v d_in(v)d_out(v), determined by scores. For l=3 there are three shapes: three disjoint edges (constant), a two-edge path and disjoint edge (two-edge path count times binom(n-3,2)), and a three-edge path. The latter number is d_in^T A d_out minus 3·#directed triangles: any nonconsecutive repeat in a length3 directed walk must be its endpoints. Since d_in=(n-1)1-d_out and A+A^T=J-I, this walk scalar depends only on scores. Directed triangle count binom(n,3)-sum_v binom(d_out(v),2) is also score-determined. Hence c_n,c_{n-1},c_{n-2},c_{n-3} agree, proving the polynomial assertion. This is why a growing number of path slots makes fixed score-shadow collisions progressively harder to observe; a fourth-order residual is the first possible one.

The six-vertex lex-forward masks 24 and265 have common named scores (2,1,2,3,3,4), with nonempty cover profiles
```
C0: 23,250,972,1848,1800,720
C1: 37,278,972,1848,1800,720
```
Thus P_k(C1)-P_k(C0)=14k+28 binom(k,2)=14k². The ratio P_k(C1)/P_k(C0)=1+14/k^4+O(k^-5). Independent enumeration of all 2^15 labeled n=6 boards finds these masks attain the maximum two-slot ratio 352/296=44/37 in a named score fiber. At n≤4 no same-score H,P collision occurs; at n5 a maximal two-slot ratio is 108/100 (masks 12,69). These finite facts are separate from the general coefficient theorem.

## Growing strong wrapper

Let A be the ordinal sum of R identical six-site blocks C_i. Add transitive X,Y of size s with cyclic orientation A→X→Y→A. Both choices give the same named scores at every vertex. For 1≤s≤6R the tournament has vertex connectivity exactly s: removing one entire small shore breaks strong connectivity, whereas deleting fewer than s vertices leaves all three modules nonempty and the directed cyclic quotient gives strong connectivity (even within a module otherwise not strong).

Every Hamilton path uniquely splits into module runs, whose quotient word follows the directed 3-cycle. At most s+1 visits to A are possible. At maximum the only word is A,X,Y,A,X,Y,...,A, with all X,Y runs singletons and (s!)² choices of their named order. Its contribution is (s!)² c_{s+1}(A). By the empty-slot union bound,
```
P_{s+1}(C_i)^R - (s+1) P_s(C_i)^R
≤ c_{s+1}(A) ≤ P_{s+1}(C_i)^R.
```
Every nonmaximum word has at most s A-runs, hence its A-cover count is ≤P_s(C_i)^R. At most 3s+1 runs occur, so the total number of words is at most 3^(3s+2); the two transitive-shore ordered cover counts are each ≤s^s by assigning each vertex to its path slot (the path order is forced). Thus their total contribution divided by (s!)² is bounded by exp(O(s)) P_s(C_i)^R using s! ≥ (s/e)^s. Since P_s/P_{s+1}=1-6/s+O(s^-2), the error relative to the leading term is exp(O(s)-Ω(R/s)) whenever s grows; for bounded s the exact ratio is also strictly below1. Consequently uniformly along s=o(sqrt(R)),
```
H_i = (s!)² P_{s+1}(C_i)^R (1+o(1)).
```
For s→∞ with s=o(sqrt(R)),
```
log(H_1/H_0) = (14+o(1)) R/(s+1)^4 + o(1).
```
More precisely it is R log(P_{s+1}(C1)/P_{s+1}(C0))+O(exp(O(s)-Ω(R/s))). Therefore the same named-score uncertainty persists for *growing* connectivity s=o(R^1/4), giving divergence of the ratio, and even at s~c R^1/4 the ratio tends to exp(14/c^4). It tends to1 for R^1/4≪s=o(sqrt R), within this particular wrapper. For fixed founder blocks of any order the proved polynomial degree bound gives at most O(R/s^4) log-ratio in the same dominance regime, so the exponent 1/4 cannot be improved within this fixed-block comparison using score-only differences. This is not a universal graph-connectivity obstruction.

A named-score-only predictor assigning the same estimate to both boards has minimum possible worst relative error (H_1-H_0)/(H_1+H_0), by optimizing over positive estimates. It tends to 1 in the divergent regime, despite strong connectivity growing without bound.

## Replay
Profiles were independently obtained by literal permutations and optional cuts: for a permutation with b backward adjacent arcs, its contribution to c_j is binom(n-1-b,j-1-b), because every backward boundary must be cut. For exact large wrappers, compute nonempty cover via binomial inversion from P_j(C)^R and sum every cyclic quotient word. Code:
```js
function comb(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function P(C,k){let s=0n;for(let j=1;j<C.length;j++)s+=comb(k,j)*BigInt(C[j]);return s}
function nonempty(C,r,k){let z=0n;for(let i=0;i<=k;i++)z+=BigInt((k-i)%2?-1:1)*comb(k,i)*P(C,i)**BigInt(r);return z}
function trans(s,k){let z=0n;for(let i=0;i<=k;i++)z+=BigInt((k-i)%2?-1:1)*comb(k,i)*BigInt(i)**BigInt(s);return z}
function wrap(C,r,s){let z=0n;let A=Array.from({length:s+2},(_,k)=>nonempty(C,r,k)),X=Array.from({length:s+1},(_,k)=>trans(s,k));
 for(let start=0;start<3;start++){let c=[0,0,0];
  for(let len=1;len<=3*s+1;len++){c[(start+len-1)%3]++;
   let[a,x,y]=c;if(a>s+1||x>s||y>s)break;if(a&&x&&y)z+=A[a]*X[x]*X[y]}}
 return z}
let C0=[0,23,250,972,1848,1800,720],C1=[0,37,278,972,1848,1800,720];
for(let r of [1,2,4,16,64,256,1024])for(let s of [1,2,3,4,5,6,8,10,16])if(s<=6*r){
 let a=wrap(C0,r,s),b=wrap(C1,r,s);
 if(s===1&&(a!==23n**BigInt(r)+296n**BigInt(r)||b!==37n**BigInt(r)+352n**BigInt(r)))throw Error("s1");
 if(b<=a)throw Error("ratio")
}
```
All exact comparisons completed. Selected numerical log-ratio rows, with the asymptotic diagnostic 14R/(s+1)^4 in the last column:
```json
[[256,1,44.35756064615339,224],[256,2,17.40475929214267,44.24691358024691],[256,3,7.708109176670405,14],[256,4,3.804740946237416,5.7344],[256,5,2.053879211775893,2.765432098765432],[256,6,1.1922842576104813,1.4927113702623906],[256,8,0.47470212277494284,0.5462581923487273],[256,10,0.2224705292087492,0.24479202240284134],[256,16,0.04119256152171147,0.04291136360915219],[1024,1,177.43024258461355,896],[1024,2,69.61903716857069,176.98765432098764],[1024,3,30.83243670668162,56],[1024,4,15.218963784951484,22.9376],[1024,5,8.215516847103572,11.061728395061728],[1024,6,4.769137030443744,5.970845481049563],[1024,8,1.8988084910979524,2.185032769394909],[1024,10,0.8898821168349969,0.9791680896113654],[1024,16,0.16477024608684587,0.17164545443660875]]
```
Archive roots: [S151's colored incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/incidence/INCIDENCE.md) retains the individual paths; [S150's triangle-wrapper cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md) records the whole slot profile; [S149's cyclic block enumerator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/compositions/COMPOSITION.md) controls the cyclic quotient words. These mechanisms now isolate a concrete transition in a score-shadow observer. No full Hamilton-count classification, universal extremizer, or Collatz theorem follows.
