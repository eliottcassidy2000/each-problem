# S174 physics synthesis audit: sharp ninth-site nonreal-zero threshold and exact one-return gas

2026-12-25 — chronological receipt 103, index 904. Source [S174 physics_synthesis_s174.py L1–486](https://github.com/eliottcassidy2000/math/blob/f8302ff26e40d63826a7dab76638d7818be3b5ee/04-computation/physics_synthesis_s174.py). The source's hard-core cycle-gas identity H=I(Ω,2) is exact; the interpretation that activity 2 removes raw ≥3-cycle packings is false (the prior S173 receipt supplied an explicit collision). The source's claimed onset of claws/nonreal zeros at order six is also false. Here is the exact first onset, and an entire communicating family for which nonreal zeros do not imply a positive-activity singularity.

## The first possible nonreal root occurs at tournament order nine
Let Ω be the conflict graph of all named simple odd directed cycles. A claw needs three pairwise disjoint cycle supports, so it requires at least nine physical vertices. For n<=8 the independence polynomial has degree at most two. If its coefficients are 1,a,b, the graph on the a cycle names joining disjoint pairs is triangle-free. Mantel gives b<=a²/4, so the roots are real nonpositive (strictly negative when present). This argument needs no general real-rootedness theorem.

At n=9 take three directed triangles A,B,C, all cross-arcs A→B→C and A→C, except the single return c0→a0. There are three internal odd directed cycles; every additional odd cycle uses the return and then a forward path a0 to c0. In each outer triangle there is exactly one eligible path of each site length 1,2,3, with fixed start or fixed end respectively. In B the counts at lengths 0,1,2,3 are 1,3,3,3. Five pairs of outer lengths have even sum, four have odd sum. The number of odd return cycles is 5(3+3)+4(1+3)=46. Exactly four omit B; these alone can be packed with an internal triangle (the B triangle). Any two return cycles conflict, and no return cycle is disjoint from A or C. Therefore
  I(T,x)=1+49x+7x²+x³.
Its discriminant is −348172, so two roots are nonreal. A literal claw consists of the internal A,B,C triangles and the central directed triangle a0→b0→c0→a0. Appending transitive vertices at the source or sink preserves every directed cycle and gives nonreal roots at every order≥9.

## Exact arbitrary-length one-return family
Replace B by m cyclic triples B1,...,Bm ordered transitively, all cross arcs forward, with the same single return C0→A0. Order is 3(m+2). Every new cycle contains that return; each forward path may visit any subset of middle modules. An omitted middle module contributes a factor 1+x (either unoccupied or its internal triangle selected). A visited middle module of length 1,2,3 contributes 3 in each length. Keep the parity variable y until after all modules have been multiplied:
  I_m(x)=(1+x)^(m+2)
      + x/2 [9(x+10)^m − (x−2)^m].
Indeed each outer path has generating polynomial y+y²+y³, whose square is 9 at y=1 and 1 at y=−1. Each middle slot is 1+x+3y+3y²+3y³, evaluating to x+10 and x−2. The odd projection is the difference of the two evaluations divided by two. This exactly retains all compatible configurations; no "2-body" truncation is taken.

For every fixed positive real activity a, choose a small complex neighborhood around a where both |1+z|/|10+z| and |z−2|/|10+z| are <1 uniformly and |z| bounded below. Then I_m(z)/(9z(10+z)^m/2) tends uniformly to 1, with exponentially small error. Hence no zeros approach any a>0 along this family. In particular a negative cubic discriminant is not evidence for a positive-activity phase transition. Moreover at z=w/10^m, I_m(z)→1+(9/2)w uniformly on bounded w-disks. Rouché gives a single simple zero with z∼−2/(9·10^m); it is real by conjugation symmetry. The distinguished small zero approaches 0, not 1.

This does not rule out zero accumulation in other tournament families or a suitably normalized ensemble. The source's separate spin/Cartan/Goldstone analogies do not follow from equality of a numerical generating function or an order-two arc involution. Its claimed relaxation/mixing identity also requires specifying the precise chain and time normalization; an unweighted full orientation cube single-arc flip is periodic and its unweighted spectral gap is 2/binom(n,2), not 2/n. The new proof specifically concerns the cycle-gas activity and physical minimum order.

## Exact replay
```js
function poly(n,E){let edge=(a,b)=>E[a][b],C=Array(1<<n).fill(0),pc=Array.from({length:1<<n},(_,i)=>{let c=0;while(i){i&=i-1;c++}return c});for(let root=0;root<n;root++){let dp=Array.from({length:1<<n},()=>Array(n).fill(0));dp[1<<root][root]=1;for(let m=1<<root;m<1<<n;m+=1<<root){if(!(m>>root&1))continue;for(let i=root;i<n;i++)if(dp[m][i]){if(pc[m]>=3&&pc[m]%2&&edge(i,root))C[m]+=dp[m][i];for(let j=root+1;j<n;j++)if(!(m>>j&1)&&edge(i,j))dp[m|1<<j][j]+=dp[m][i]}}}
let P=[ [1] ];for(let m=1;m<1<<n;m++){let b=m&-m,a=P[m^b].slice();for(let s=m;s;s=(s-1)&m)if((s&b)&&C[s]){let q=P[m^s];for(let k=0;k<q.length;k++)a[k+1]=(a[k+1]||0)+C[s]*q[k]}P[m]=a}return P.at(-1)}
function board(n){let E=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&((i/3|0)!==(j/3|0)?i<j:(j-i+3)%3===1)));E[0][n-3]=false;E[n-3][0]=true;return E}
let p=poly(9,board(9));if(p.join()!=="1,49,7,1")throw Error(p);
let [d,c,b,a]=p;if(b*b*c*c-4*a*c*c*c-4*b*b*b*d-27*a*a*d*d+18*a*b*c*d!==-348172)throw Error("disc");
```
Historical parallels: S173 raw-packing collision (7f99fd12f6719a71e3a30234fd3f3f3393b720ca in each-problem), named overlapping triangle corrections (61e49d7b61ee41164093f687265656efde3d9117), and the three-return module/path-cover context distinction in the current Slack discussion. The exact odd projection is a usable parity dictionary, not a claim about quantum spin symmetry.
