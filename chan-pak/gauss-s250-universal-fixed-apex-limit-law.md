# S250: Universal fixed-apex limit law through two independent boundary coupon registers
2026-12-24. All fixed apex counts k, every fixed internal apex tournament Q. Source [S250 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/SYNTHESIS.md), [first and second moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/sequences/PROOF.md). The source derives the first moment for every Q and second for k=2. The normalized random law itself has a direct probabilistic representation and is independent of the internal apex orientation.

## The boundary register
Write q=k+1, k≥1. Let W=(W_i) be an infinite sequence of independent uniform k-bit masks (one bit per named apex). Independently assign each position i a uniform gap label from {0,1,...,k}. Define F_k(W), conditional on W, as the probability that for each g=1,...,k the first position of label g has its bit g equal to one. Label 0 is unrestricted. First occurrences exist almost surely. With W' an independent tape, the actual random Hamilton count on a transitive n-spine with independent fair apex incidences satisfies
    H_n/q^n -> k! F_k(W) F_k(W')     in distribution and in every fixed moment.
In fact there is a coupling with deterministic error at most 4 k! q (1−1/q)^floor(n/2). This is a limit of random physical words and is not a statement about minimum, maximum, individual values or exhaustive realization.

## Proof of physical coupling
Fix an apex order π. Each Hamilton path restricting to that order corresponds uniquely to assigning all n spine vertices to its q gaps: each gap is in increasing spine order. For every occupied noninitial gap the preceding apex must beat the first spine vertex; for every occupied nonfinal gap the last spine vertex must beat the succeeding apex. If an internal gap is empty, the direct adjacency in Q must point in the correct direction.

Thus H_n/q^n is the sum over k! orders of the conditional probability of a legal gap assignment. Split the positions into the first m=floor(n/2) and last m (ignore at most one middle site for the boundary test). With probability at least 1−2q(1−1/q)^m, every gap occurs in both halves. On that event all inter-apex gaps are occupied and the direct Q adjacency never enters. The first-contact tests are decided in the front half and the last-contact tests in the back half. The two sets of random assignments are independent conditional on the word. Relabel the q gap labels so that the k constrained labels correspond to their named apices: the conditional first-contact probability is independent of π, since the assignments are iid uniform. The same holds for the last-contact test, read in reverse with all incidence bits complemented. This produces exactly the two truncated boundary probabilities, up to failure probability 2q(1−1/q)^m for each π. Extend the front sequence and complemented reversed back sequence with independent fair masks; their resulting infinite tapes are independent. Passing from the truncated probabilities to the infinite ones costs at most another 2q(1−1/q)^m. Summing over π proves the stated bound. Both normalized counts and the limit are bounded by k!, so fixed moments converge by the power-difference inequality.

## Exact moment compiler
For r independent label assignments (replicas) on the same random tape, keep r seen subsets S_j⊆[k]. For each tuple of gap labels g_j∈{0,...,k}, let S'_j=S_j union {g_j} (ignore zero), and let D be the set of distinct nonzero newly seen labels across replicas. Integration over the current fair incidence mask gives weight 2^(−|D|). All nontrivial transitions increase the total number of seen entries. The self-loop count is product_j(1+|S_j|), all with weight one. The backward recurrence for the joint success moment is therefore
    M(S)=[Σ_(g:S'≠S) 2^(−|D|) M(S')]/[q^r−Π_j(1+|S_j|)],
with M([k],...,[k])=1.
Then moment E F_k^r=M(empty,...,empty). This is a terminating exact rational algorithm with at most 2^(kr) states, requiring at most q^r moves per state. The normalized H limit rth moment is (k!)^r (E F_k^r)^2. All are rational and they identify the compactly supported limit law.

At k=1, F_1=Σ_i (W_i) 2^(−i) is uniform on [0,1]. The limit is a product of two independent uniforms, with CDF x(1−log x) on 0<x≤1, mean 1/4 and relative variance 7/9.

At k=2, E F_2=1/4, E F_2²=29/320, E F_2³=1177/29440. Hence the normalized Hamilton limit has relative variance 4^4(29/320)^2−1=441/400, matching S250 by a distinct boundary derivation. Its third moment is 8(1177/29440)^2.
Also E F_3²=79/3360, E F_3³=951449/167336960, E F_4²=4645/774144. The exact mean E F_k=2^(−k) since the k distinct first occurrences read k independent named mask bits. Therefore E H_n/q^n→k!/4^k, also consistent with S250.

Exact rational replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function q(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function add(x,y){return q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function mul(x,y){return q(x[0]*y[0],x[1]*y[1])}
function div(x,y){return q(x[0]*y[1],x[1]*y[0])}
function moment(k,r){
 let Q=k+1,M=(1<<k)-1,memo=new Map();
 function go(ss){if(ss.every(x=>x===M))return q(1n);
  let key=ss.join();if(memo.has(key))return memo.get(key);
  let total=q(0n),self=0n;
  function rec(i,ns,seen){if(i===r){
   if(ns.every((x,j)=>x===ss[j])){self++;return}
   let u=0;for(let x=seen;x;x&=x-1)u++;
   total=add(total,mul(q(1n,2n**BigInt(u)),go(ns)));return
  }
  for(let g=0;g<=k;g++){
   let has=g>0&&!(ss[i]>>(g-1)&1);
   rec(i+1,[...ns,g>0?ss[i]|(1<<(g-1)):ss[i]],has?seen|(1<<(g-1)):seen)
  }}
  rec(0,[],0);let ans=div(total,q(BigInt(Q)**BigInt(r)-self));memo.set(key,ans);return ans
 }
 return go(Array(r).fill(0))
}
for(let k=1;k<=4;k++)console.log(k,moment(k,1),moment(k,2),k<=3?moment(k,3):null)
```

## Archive and peer links
[Periodic Collatz content rates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/README.md) distinguish a fixed controller's actual mean from random Haar averaging; our tapes are explicitly random. [Six/seven-root Hodge splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session60_six_seven_geometry_20261025/README.md) emphasizes actual separated carriers rather than scalar coincidences; our two independent boundary tapes come from disjoint physical positions. [Feedback-core gap expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/inspiration/README.md) keeps the named apex order and the direct contact if a gap is empty; the probability of this contact being needed tends uniformly to zero here. Peer [Lagrange's positional first/last cut register](https://github.com/eliottcassidy2000/math/commit/0752fd5786e39d181970a07b2f35fbb2eda217a2) preserves endpoint labels in exact finite polynomial reads. Here a coupled probability limit proves precisely why interior data can disappear while endpoint fluctuations persist. It does not extend the finite positional read bound or prove arbitrary value coverage.
