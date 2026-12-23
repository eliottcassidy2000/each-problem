# S138 extension: an actual transitive chart, exponential long-arc tariff, and exact adjacent-uncertainty clock

**PROVED.** The weighted determinant stability gap controls a named order and exponentially penalizes nonlocal deviations, beyond variance mass or a scalar spectrum. This replaces the diffuse rounding carrier by a physical one-dimensional path model with quantified loss. It does not close the unresolved exact-coefficient orders 12..41.

Source: [S138 stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/README.md), its [asymptotic theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/asymptotic_stability/PROOF.md), and [S137 new packing gap](https://github.com/eliottcassidy2000/each-problem/commit/3bc29a74a9edc6de01be8868ac1c17e3fbd9f0f2). We use the current S138 navigation status (sharp n=3..11 and n>=42), not its earlier frozen n>=1500 checkpoint as the current frontier.

## 1. An exponentially weighted order-existence theorem

Let A be any real weighted tournament of order n>=4; let T be its independently rounded ordinary tournament. Define b=E C_proper(T), the expected number of directed simple cycles of length <n, counted modulo rotation; let B=E[H(T)-det(I+T)-|det T|]. Inherited S137 gives b<=B, and every nontransitive T has a proper triangle, so P_good=Pr(T transitive)>=1-b.

For an order pi, let t_ij=A_(pi(j),pi(i)) for 1<=i<j<=n, the probability of the arc opposed to the order. Define
g_2=1/3,
g_d=2^(d-1)-1-1_(d=n-1) for d>=3,
E(pi)=sum_(j-i>=2) g_(j-i) t_ij.
**Theorem 1.**
E_T[1_(T transitive) E(its unique order)] <= b.
If b<1 there is an actual supported transitive order pi with
E(pi)<=b/P_good<=b/(1-b).
Consequently for L>=3,
sum_(j-i>=L) t_ij <= b/[(1-b)(2^(L-1)-2)],
and all nonadjacent deviations together satisfy sum_(j-i>=2)t_ij<=3b/(1-b). The same bounds hold with B in place of b if B<1.

**Proof.** Consider the hypercube of all labelled binary orientations, with the product probability of A. From a transitive orientation S, flipping an edge between order positions i,j of distance d>=2 creates a nontransitive orientation U. Its only backward edge is the flipped edge. Every directed cycle uses this edge and is obtained by choosing a nonempty subset of the d-1 intermediate vertices in increasing order. Thus C_proper(U)=2^(d-1)-1-1_(d=n-1). Also it has exactly d-1 triangles. If d>=3, there are at least two triangles, whose common edge is precisely the flipped edge. Any edge whose reversal repairs U to a transitive tournament must belong to every triangle. Thus U has at most one repair neighbor, namely S. If d=2 it has one triangle and at most three repair neighbors; each repair to a transitive orientation necessarily has distance 2 by the triangle formula. Its proper-cycle count is 1 because n>=4.

The product measure satisfies exact detailed balance at each flip: Pr(S) times the probability of flipping the edge from its orientation in S equals Pr(U) times the probability of flipping it back from U, including zero-probability cases. Transport the weighted sum defining the left side along the flip edges. At U with at least two triangles, at most one incoming transitive neighbor pays its full proper-cycle number times a probability <=1. At U with one triangle, at most three neighbors pay 1/3 each times probability <=1. At U with no transitive neighbor nothing is received. Therefore the total received is <=E C_proper(T)=b. Conditional averaging and the explicit weights give all conclusions. No transitivity assumption on the modal orientation is made.

The charge 1/3 accounts for named three-way repairs; the long-arc charge is the actual proper-cycle number, not a fitted penalty. For one uncertain backward long arc and all other arcs deterministic forward, the repair is unique and the conditional bound E(pi)<=b/P_good is not claimed exactly sharp (the reverse flip probability can be <1); as backward probability tends to zero, the unconditioned flow bound becomes asymptotically sharp.

## 2. A physical path repair and conditional algorithm

Choose the supported order pi above. Set all nonadjacent arcs to its forward direction and keep the adjacent probabilities. Coupling original T and repaired T' with the same adjacent draws gives
TV(law(T),law(T')) <= 1-product_(j-i>=2)(1-t_ij) <= 3b/(1-b).
The same holds for every observed statistic of the binary tournament, e.g. H or determinant deficit. This is a distributional comparison, not a claim weighted determinants equal expectations of rounded determinants. If b<1/7, every nonadjacent arc favors pi, so the repair fixes those arcs in their modal directions.

Given a certified upper bound b<1, one can draw independent rounded tournaments, retain transitive ones and test their order's exact E. At least half of the conditional transitive probability has E<=2b/(1-b) by Markov; expected samples <=2/(1-b). In S138's near-candidate normalization Delta/V<=kappa_n, the inherited B<=2n kappa_n^2=O(1/n) makes the total long-arc repair mass O(1/n) and its distance-L tail O(2^-L/n) at large n. This puts near-optimal configurations into actual adjacent-uncertainty charts asymptotically. It also gives a separate geometric charge complementing the greedy matching mass M: not merely that weights are light, but where they live.

## 3. Exact path clock: three scalar streams, two local memories each

For the repaired chart A', label positions 1..n and let x_j=A'_(j+1,j) for j=1..n-1. Every nonadjacent arc is deterministic forward. A directed cycle of length>=3 has interval support [a,b]: to cross each cut between its least and greatest vertices backwards, the only available backward edge is j+1->j. It must use all these consecutive edges, which form the descending path from b to a. The remaining arc is a->b. Hence the unique cycle on that interval has weight product_(j=a)^(b-1)x_j. A weighted two-cycle has weight q_j=x_j(1-x_j). Disjoint cycle collections are precisely disjoint intervals, and determinant v uses interval tilings without singleton tiles.

Let H_m,u_m,v_m be the three weighted statistics on prefix positions1..m, with v_m=(-1)^m det A'_[m]. Write Z for one of these streams. For m>=2 maintain the two sums E_m(Z),O_m(Z) over even length>=2 and odd length>=3 final intervals respectively, weighted by the product of consecutive x and Z on the residual prefix. They obey
E_m=x_(m-1)(Z_(m-2)+O_(m-1)),
O_m=x_(m-1) E_(m-1).
Initialize E_1=O_1=0, H_0=u_0=v_0=1, H_1=u_1=1,v_1=0.
Then exactly
H_m=H_(m-1)+2 O_m(H),
u_m=u_(m-1)+O_m(u)-E_m(u)+x_(m-1)^2 u_(m-2),
v_m=-O_m(v)-E_m(v)+x_(m-1)^2 v_(m-2).
The x^2 correction replaces the artificial length-two weight x by q=x-x^2. This follows directly by choosing the final interval or singleton in the odd-cycle or determinant expansion. It computes all three exact weighted statistics with O(n) arithmetic operations and constant register count, no factorial enumeration. With rational inputs these are rational operations; integer bit sizes are not suppressed in the claim.

There is also an exact quadratic-operation evaluator of the binary baseline B' on this chart, not just mean-matrix Delta'. A transitive cut appears at every forward adjacent edge; the SCCs are the maximal consecutive backwards runs, with singleton or transitive reversed pairs allowed as trivial factors for the product. For a fully backward run on l vertices put c_0=1 and c_l=-sum_(3<=j<=l)c_(l-j), since only interval tiles of size>=3 cover the binary determinant. Its generating function is (1-z)/(1-z+z^3). For each random run partition, |det T'| factors into product |c_l| (block upper triangular determinant). Thus Q_0=1 and
Q_m=sum_(0<=i<m) Q_i (1-x_i) product_(j=i+1)^(m-1)x_j |c_(m-i)|,
with boundary factor 1-x_0=1. Q_n=E|det T'|, evaluable by extending the product backwards in O(n²) arithmetic. For E det(I+T'), use the same u recurrence with x² correction replaced by x, because binary two-cycles never occur. H is already its rounded expectation. Hence B'=H-Eu-Q_n exactly. This is an actual random orientation baseline, not a determinant of the mean.

## 4. Cross-domain structure

* S136 robust group-block supports: its low cut tariff reconstructs block cosets plus named holes; the present tariff reconstructs an actual total-order chart with exponentially small nonlocal error.
* S129 guarded FRACTRAN cycle classification: the three scalar streams with two phase memories are an exact state/cost dictionary, not a bare output count; c(z) is another cubic clock.
* S130 signed reflection packing: cycle collections are separated disjoint intervals with exact parity weights, giving a physical linear stencil rather than an unlabeled moment.
* Peer [Neményi honeycomb energy phase transition](https://github.com/eliottcassidy2000/each-problem/commit/88c2fed51e19af58aaa3de6111a62697523f9615) asks for geometric charges across scales; here the scale is reverse-arc distance, charged by actual proper cycles. Peer S171's unlabelled block storage and [#142 frozen-lane repair](https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9) likewise retain named corrections rather than a scalar moment.

Further work: use the exact path recurrence to optimize Delta'/V' and prove a compatible perturbation inequality for the far-arc charge. This is a defined new subproblem, not a statement that the unproved finite-order coefficient follows already.

## 5. Replay

800 seeded dyadic path charts n=2..9 compared exact direct subset-Hamilton DP and determinant permutation DP with all three recurrences. 320 seeded weighted matrices n=4..7 with 6,574 positive-probability binary outcomes; 82 had supported transitive orders. Weighted flow compared against literal proper-cycle enumeration (tolerance 1e-8 because of the 1/3 weight); exact rational theorem above. 600 additional seeded path charts n=1..12 compared the Q recurrence with all adjacent orientation masks. No statistical extrapolation.

```js
let seed=13842;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let count=0,flows=0,weighted=0,binary=0;
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function det(A){let n=A.length,N=1<<n,D=Array(N).fill(0);D[0]=1;for(let s=0;s<N-1;s++){let i=pop(s);for(let j=0;j<n;j++)if(!(s>>j&1))D[s|1<<j]+=D[s]*A[i][j]*(-1)**pop(s>>>(j+1))}return D[N-1]}
function hdp(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1))dp[s|1<<j][j]+=dp[s][i]*A[i][j];return dp[N-1].reduce((s,x)=>s+x,0)}
function trans(x,type){let Z=[1,type==='v'?0:1],E=0,O=0;for(let i=2;i<=x.length+1;i++){let q=x[i-2],e=q*(Z[i-2]+O),o=q*E;let z=type==='h'?Z[i-1]+2*o:type==='u'?Z[i-1]+o-e+q*q*Z[i-2]:-o-e+q*q*Z[i-2];Z.push(z);E=e;O=o}return Z.at(-1)}
for(let n=2;n<=9;n++)for(let t=0;t<100;t++){let x=Array.from({length:n-1},()=>((rng()>>>16)%5)/4),A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[j][i]=j===i+1?x[i]:0,A[i][j]=1-A[j][i];let H=hdp(A),u=det(A.map((r,i)=>r.map((v,j)=>v+(i===j)))),v=(-1)**n*det(A);if(H!==trans(x,'h')||u!==trans(x,'u')||v!==trans(x,'v'))throw Error("clock");count++}
function proper(A){let n=A.length,c=0;for(let a=0;a<n;a++){function walk(s,j,l){if(l>=3&&l<n&&A[j][a])c++;for(let k=a+1;k<n;k++)if(!(s>>k&1)&&A[j][k])walk(s|1<<k,k,l+1)}walk(1<<a,a,1)}return c}
function chart(A,B){let n=A.length,ord=Array.from({length:n},(_,i)=>i).sort((i,j)=>B[j].reduce((a,b)=>a+b)-B[i].reduce((a,b)=>a+b));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!B[ord[i]][ord[j]])return null;let c=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let d=j-i,g=d===2?1/3:2**(d-1)-1-Number(d===n-1);c+=g*A[ord[j]][ord[i]]}return c}
for(let n=4;n<=7;n++)for(let t=0;t<80;t++){let A=Array.from({length:n},()=>Array(n).fill(0)),B=Array.from({length:n},()=>Array(n).fill(0)),edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=(rng()>>>16)%5===0?((rng()>>>16)%3+1)/4:(rng()>>>17)&1;A[i][j]=p;A[j][i]=1-p;edges.push([i,j,p])}let good=0,avg=0,bad=0;
function rec(k,w){if(!w)return;if(k===edges.length){let c=chart(A,B);if(c===null)bad+=w*proper(B);else good+=w,avg+=w*c;binary++;return}let [i,j,p]=edges[k];B[i][j]=1;B[j][i]=0;rec(k+1,w*p);B[i][j]=0;B[j][i]=1;rec(k+1,w*(1-p))}
rec(0,1);if(avg>bad+1e-8)throw Error("flow");weighted++;if(good>0)flows++}
function vRun(n){let v=[1];for(let j=1;j<=n;j++){let s=0;for(let l=3;l<=j;l++)s-=v[j-l];v.push(s)}return v}
function baseline(x){let n=x.length+1,v=vRun(n),Q=[1];for(let j=1;j<=n;j++){let z=0,w=1;for(let i=j-1;i>=0;i--){let cut=i===0?1:1-x[i-1];z+=Q[i]*cut*w*Math.abs(v[j-i]);if(i>0)w*=x[i-1]}Q.push(z)}return Q[n]}
function literal(x){let n=x.length+1,v=vRun(n),out=0;for(let m=0;m<1<<x.length;m++){let w=1,z=1,sz=1;for(let i=0;i<x.length;i++){if(m>>i&1){w*=x[i];sz++}else{w*=1-x[i];z*=Math.abs(v[sz]);sz=1}}z*=Math.abs(v[sz]);out+=w*z}return out}
seed=888;let checks=0;for(let n=1;n<=12;n++)for(let j=0;j<50;j++){let x=Array.from({length:n-1},()=>((rng()>>>16)%5)/4);if(baseline(x)!==literal(x))throw Error("run");checks++}
console.log({count,weighted,flows,binary,checks});
```
