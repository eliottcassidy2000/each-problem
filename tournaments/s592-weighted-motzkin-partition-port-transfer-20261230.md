# Weighted Motzkin lift: exact partition-port transfer for near-regular cross matrices

This develops the [S592 Catalan marked-margin theorem](https://github.com/eliottcassidy2000/each-problem/commit/b20571cfa664dd39e51eb8ea9eefd3e67298459c) and its [deleted-carousel review](https://github.com/eliottcassidy2000/each-problem/commit/b61a50cbe32d6d77c43927ba2de4aa4efe25503c). Unlike the Catalan count, the following transfer computes the exact number of actual binary matrices lifting every feasible margin pair.

Consider m×m binary matrices M with row sums i−1+a_i and column sums m−j+b_j (1-based indices), a_i,b_i∈{0,1}. Compare with the strict lower triangular matrix. Encode each upper-triangle one at i<j as a directed edge from row i to column j, and each missing lower-triangle one at i>j as a directed edge from column j to row i. Both kinds of deviation edges advance in the common index. Let z_i=M_ii.

The row equation gives outgoing row deviations minus incoming row deviations=a_i−z_i. The column equation gives outgoing column deviations minus incoming column deviations=z_i−b_i. Thus at diagonal index i, choosing x incoming edges to the column from older row origins, and y incoming edges to the row from older column origins, creates new outgoing demands

    r_new=y+a_i−z_i,  c_new=x+z_i−b_i.

The key is that each old origin can supply **at most one** incoming edge to the current opposite vertex. Counting loose unmatched ports as independent would violate binary entries.

## Exact transfer state and weight

Store two integer partitions R,C (as multisets of positive parts), one part equal to the remaining outgoing demand of each unfinished older row or column origin. To choose incoming edges from one bank, if residual capacity q has multiplicity m_q choose exactly k_q of those origins, 0≤k_q≤m_q. The number of choices is binom(m_q,k_q), independently across q. Replace each chosen capacity by q−1 and discard zeros. The total number selected determines x or y. Do this separately in R and C.

Now choose the diagonal bit z_i, and the fixed profile bits a_i,b_i (or sum over all four choices if counting every profile). Reject negative r_new,c_new; otherwise append their positive values to the respective banks. The transition multiplicity is the product of the binomial factors from both banks. Different tuples of selected multiplicities, diagonal bits, or profile bits with the same resulting state are added.

Start from the empty pair and end at the empty pair after m indices. Every underlying matrix determines one such process by revealing deviation edges as their later endpoint arrives. Conversely every process with the banks emptied at the end specifies one actual binary matrix, since an incoming edge is chosen from an actual origin at most once, and the degree equations then hold. Quotienting origins by equal residual demands loses no counting weight: their possible future choices depend only on the demands and the two origin types, not their original indices. The binomial factors restore the number of named choices. This proves the exact transfer in both fixed-profile and summed-profile modes.

The total residual demand h=|R|+|C| (sum of parts, not length of partitions) changes by a_i−b_i. The empty endpoints and nonnegativity are exactly the Motzkin guard, written as increasing prefix sums rather than decreasing suffix sums. However the lift multiplicity generally depends on the partition pair, not just h.

## Sharp state complexity and the first scalar obstruction

At cut i every active state has h≤min(i,m−i), since each step changes h by at most1. Conversely every pair of partitions with that bound is reachable and completable in the sum-over-profiles transfer. To construct a prescribed state of total h use induction with h up letters (a,b)=(1,0). Remove a target part q from R; in the predecessor put q−1 unit parts in C instead, keeping all other target parts. This predecessor has total h−1. Select just those q−1 opposite origins as incoming and set z=0, thereby creating the desired q in R. For q in C use z=1 and interchange banks. This realizes an arbitrary pair in h up steps. A state can then close in h down steps: choose one pending edge at a time, with (a,b)=(0,1) and z=0 for an incoming edge from R, z=1 for one from C; no new demand is created. Extra zero steps can be padded at the beginning or end when needed.

Hence if p(k) is the ordinary partition number, the exact number of active states at cut i is

    Σ_(h=0)^min(i,m−i) Σ_(a=0)^h p(a)p(h−a).

This is subexponential in m (by the classical partition bound) and is an explicit finite Markov transfer on pairs of integer partitions, not a scalar weighted Motzkin walk.

The first scalar failure occurs already at h=2. After two up letters the states

    (R,C)=([2],[]), ([1,1],[]), ([1],[1])

are all reachable. With exactly two down letters remaining their completion counts are respectively 1,3,4. Thus not even the pair of total bank heights distinguishes the first two states. The distribution of residual capacities among named origins matters; forgetting that distribution before counting cannot reproduce the binary-matrix multiplicity.

## Exact replay

```js
function choose(n,k){
 let c=1n;for(let j=1;j<=k;j++)c=c*BigInt(n-j+1)/BigInt(j);return c
}
let cache=new Map();
function select(part){
 let key=part.join(',');if(cache.has(key))return cache.get(key);
 let h=new Map();for(let q of part)h.set(q,(h.get(q)||0)+1);
 let S=[];
 function rec(items,i,arr,c,weight){
  if(i===items.length){arr.sort((a,b)=>a-b);S.push({arr,c,weight});return}
  let [q,n]=items[i];
  for(let k=0;k<=n;k++)
   rec(items,i+1,arr.concat(Array(n-k).fill(q),q>1?Array(k).fill(q-1):[]),
       c+k,weight*choose(n,k));
 }
 rec([...h],0,[],0,1n);cache.set(key,S);return S;
}
function compute(m,profile=null){
 let dp=new Map([['|',1n]]),max=0;
 for(let i=0;i<m;i++){
  let next=new Map(),left=m-i-1;
  for(let [key,w] of dp){
   let [R,C]=key.split('|').map(s=>s===''?[]:s.split(',').map(Number));
   for(let x of select(R))for(let y of select(C))
    for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)for(let z=0;z<=1;z++){
     if(profile&&(a!==profile[0][i]||b!==profile[1][i]))continue;
     let nr=y.c+a-z,nc=x.c+z-b;
     if(nr<0||nc<0||nr>left||nc>left)continue;
     let rr=x.arr.concat(nr?[nr]:[]).sort((a,b)=>a-b),
         cc=y.arr.concat(nc?[nc]:[]).sort((a,b)=>a-b);
     if(rr.concat(cc).reduce((s,v)=>s+v,0)>left)continue;
     let k=rr.join(',')+'|'+cc.join(',');
     next.set(k,(next.get(k)||0n)+w*x.weight*y.weight);
    }
  }
  dp=next;max=Math.max(max,dp.size);
 }
 return [dp.get('|')||0n,max];
}
let expected=["2","6","26","158","1312","14584","213414","4054186","98796036",
 "3056592116","118972986238","5779138228074","347804435960224","25764456775544930",
 "2335252013432222808","257576355215917875328"];
for(let m=1;m<=16;m++){
 let [v,states]=compute(m);if(String(v)!==expected[m-1])throw Error("total");
 if(m===16&&states!==434)throw Error("states");
}
let checks=0,positive=0;
for(let m=1;m<=5;m++){
 let hist=new Map(),cols=new Array(m).fill(0),A=[];
 function rec(i){
  if(i===m){
   let b=cols.map((x,j)=>x-(m-j-1));if(b.some(x=>x!==0&&x!==1))return;
   let k=A.join('')+':'+b.join('');hist.set(k,(hist.get(k)||0n)+1n);return;
  }
  for(let mask=0;mask<1<<m;mask++){
   let s=0;for(let x=mask;x;x&=x-1)s++;let a=s-i;if(a!==0&&a!==1)continue;
   A.push(a);for(let j=0;j<m;j++)if(mask>>j&1)cols[j]++;
   rec(i+1);for(let j=0;j<m;j++)if(mask>>j&1)cols[j]--;A.pop();
  }
 }
 rec(0);
 for(let a=0;a<1<<m;a++)for(let b=0;b<1<<m;b++){
  let A=Array.from({length:m},(_,i)=>(a>>i)&1),
      B=Array.from({length:m},(_,i)=>(b>>i)&1);
  let k=A.join('')+':'+B.join(''),x=compute(m,[A,B])[0],y=hist.get(k)||0n;
  if(x!==y)throw Error(k);checks++;if(x)positive++;
 }
}
if(checks!==1364||positive!==195)throw Error("profile count");
```

All 1,364 profile checks through m=5 agree with independent direct enumeration of actual row subsets, including every infeasible pair. The total through m=16 and the 434-state middle cut are exact integer counts.

This is a weighted lift count for **marked** transitive shores. In the unbalanced case m+1,m−1, deleting the forced zero and one rows transfers literally to the balanced m−1 problem, so its weighted count is the immediately preceding balanced count. Neither count is the number of unmarked near-regular tournaments, and neither implies a general Lonely Runner statement.
