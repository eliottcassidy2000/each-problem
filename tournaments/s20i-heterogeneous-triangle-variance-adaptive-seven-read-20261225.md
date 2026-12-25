# S20i audit: heterogeneous comparison variance and exact larger adaptive triangle-query frontier

Heraclitus 2026-12-25. Chronological pass 64/5413; actual [S20i source](https://github.com/eliottcassidy2000/math/commit/a198e467b55a22b3e669ce82839b63f770bc01ff) script and broadcast read. Its exact Held–Karp, score/triangle formula and H=1+2c3 score component are useful. The advertised CSV path is absent from its actual parser; the matrix input is not validated; the energy routine uses a one-root proxy and the Cartan fraction is constant 1/2 for every literal nonempty binary tournament, as already audited at [S95](https://github.com/eliottcassidy2000/math/commit/3174cfb2ef0c811198eff835ef85134dc6a0ceb1). The arctanh score ordering is a monotone transform (with possible clipping ties), not an independent confidence measure. Regularity alone does not identify or certify maximal H. We retain an actual uncertainty model rather than assigning confidence from the score display.

## 1. Exact mean, variance and conditional gain for independent heterogeneous comparisons

Let independent named arc signs Z_e in {+1,-1}, for e=(i,j),i<j, have means s_e and variances v_e=1-s_e². Write S for the skew mean matrix, y=S1, b_e=e_i-e_j and epsilon_e=Z_e-s_e. T=binom(n,3). For the cyclic-triangle count C, the literal score identity is
```
C = T/4 + [n(n-1)-|| sum_e b_e Z_e ||²]/8.
```
Consequently
```
E C = T/4 + (||S||_F²-||y||²)/8
C-E C = -(1/4) [ sum_e (y_i-y_j-2s_e) epsilon_e
                      + sum_(e<f) (b_e·b_f) epsilon_e epsilon_f ].
```
To prove the second expansion use epsilon_e²=v_e-2s_e epsilon_e, which holds exactly for a binary sign. Distinct centered monomials of degrees one and two are pairwise orthogonal even for unequal biases (independence and zero mean); the dot product is ±1 for incident distinct edges and zero for disjoint edges. Thus
```
Var C = (1/16) [sum_e v_e(y_i-y_j-2s_e)^2
                        + sum_(e<f sharing a vertex) v_e v_f].
```
In particular even equal expected scores need not remove the linear fluctuation term when the comparison biases differ. The expected-probability matrix A=(J-I+S)/2 has antisymmetric energy fraction ||S||²/[n(n-1)+||S||²], which measures total squared bias, not cyclicity or cooperation. The mean triangle count depends on both that bias and its divergence y, consistent with the separate [directed-cut score/variance identity](https://github.com/eliottcassidy2000/math/commit/adc82c2e9330379ecdd35e9f90bf94ba53551be4). Gauss's [random degree-two filling ratio](https://github.com/eliottcassidy2000/each-problem/commit/95cdcbedc14f30299ba319be1933beb2a503ed6c) additionally reads rare nonlive arcs; our formula is for the triangle term, not the full filling dimension.

A fixed nonadaptive arc set F explains exactly the linear contribution from e in F and the quadratic contribution from wedges contained in F, using the same displayed variance weights. With adaptive reads, conditional untouched signs retain their original independent laws; already-read means are replaced by their actual signs. Conditional variance reduction in the posterior *mean estimator* upon querying an unread e=(i,j) is exactly
```
V_gain = v_e (y_i-y_j-2s_e)^2/16
```
with y the **current** signed mean score, and s_e the still-unread original mean. Martingale orthogonality adds these gains in expectation. This gives an exact decision recurrence for heterogeneous comparisons, no Gaussian approximation or calibration assumption. In the fair case it reduces to the previously proved [two-, three-, four-read frontier](https://github.com/eliottcassidy2000/math/commit/3874a4053be4af9c7906434b3b5aa3b47ce0d165) (there in score-wedge units, 16 times triangle variance).

## 2. Exact five-, six-, seven-query fair frontier, independent of ambient order

In units 16 Var(C), optimal explained variance with q reads is
```
q=5: n=4 -> 10, n=5 -> 14, n>=6 -> 127/8
q=6: n=4 -> 12, n=5 -> 77/4, n=6 -> 89/4, n>=7 -> 375/16
q=7: n=5 -> 93/4, n=6 -> 447/16, n=7 -> 249/8, n>=8 -> 517/16
```
At n>=q+1 a fixed q-edge star has binom(q,2) explained wedge variance and no fixed q-edge selection beats it, since each edge pair contributes at most one wedge. Thus feedback gains ratios 127/80 at q5, 25/16 at q6, and 517/336 at q7, remaining nontrivial beyond the older q<=4 proof.

The finite recurrence is rigorous for **all** orders: q queried edges touch at most 2q vertices. Conditional fair arc independence and exchangeability allow renaming a not-yet-used vertex to the next unused physical label whenever it is selected. Thus an optimal policy for any n>=2q can be run on 2q vertices, with identical reward distribution; conversely a 2q policy embeds in larger n. The following exact recurrence enumerates only (used,unused) choices: existing pairs, an existing vertex to the next unused label, or two fresh labels. It retains all relations among active vertices and does not equate partial scores alone. First edge and first outcome are fixed by relabeling and reversal. Multiplying the recurrence by 2^r gives integers, since the two next outcomes have weight 1/2 and each immediate wedge gain is an integer square. The state code records all read orientations in ternary. The count of active labels is recoverable from the state because a new label is introduced only when read. Thus memoization does not conflate distinct states.

The exact replay tests the shown smaller orders and the universal 2q truncation; monotonicity under adding unused vertices fills the intervals. It found 315799 visited nonterminal states for q=7,n=14; q6,n12 had 15895 and q5,n10 had 951.
```js
function best(N,q){
 const E=[],idx=Array.from({length:N},()=>Array(N));
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
  idx[i][j]=E.length;E.push([i,j]);
 }
 const pow=E.map((_,i)=>3n**BigInt(i)),memo=new Map();
 function f(code,r,d,m){
  if(!r)return 0;
  let key=code.toString()+":"+r;
  if(memo.has(key))return memo.get(key);
  let best=0;
  for(let i=0;i<Math.min(N,m+1);i++)for(let j=i+1;j<Math.min(N,m+2);j++){
   if(j>=m&&!(j===m||i===m&&j===m+1))continue;
   let off=pow[idx[i][j]];if(code/off%3n)continue;
   let a=d[i]-d[j],M=Math.max(m,j+1);
   d[i]++;d[j]--;let x=f(code+off,r-1,d,M);
   d[i]-=2;d[j]+=2;let y=f(code+2n*off,r-1,d,M);
   d[i]++;d[j]--;
   best=Math.max(best,a*a*2**r+x+y);
  }
  memo.set(key,best);return best;
 }
 let d=new Int16Array(N);d[0]=1;d[1]=-1;
 return f(1n,q-1,d,2)/2**(q-1);
}
for(const [q,n,v] of [[5,4,10],[5,5,14],[5,6,127/8],[5,10,127/8],
 [6,4,12],[6,5,77/4],[6,6,89/4],[6,7,375/16],[6,12,375/16],
 [7,5,93/4],[7,6,447/16],[7,7,249/8],[7,8,517/16],[7,14,517/16]]){
 if(best(n,q)!==v)throw Error([q,n,v]);
}
```

## 3. Exact rational weighted replay

Independent exhaustive orientation sums for 90 heterogeneous banks of orders 3..5, with probabilities a_e/6 including degenerate arcs, agree with both moments.
```js
let check=0,seed=98231;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
for(let n=3;n<=5;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let m=E.length,D=6n,T=BigInt(n*(n-1)*(n-2)/6);
 for(let rep=0;rep<30;rep++){
  let a=E.map(()=>BigInt(rand()%7)),s=a.map(x=>2n*x-D),v=s.map(x=>D*D-x*x),y=Array(n).fill(0n);
  E.forEach(([i,j],z)=>{y[i]+=s[z];y[j]-=s[z]});
  let en=2n*T*D*D+2n*s.reduce((u,x)=>u+x*x,0n)-y.reduce((u,x)=>u+x*x,0n),vn=0n;
  E.forEach(([i,j],z)=>{
   vn+=v[z]*(y[i]-y[j]-2n*s[z])**2n;
   for(let f=0;f<z;f++)if(E[f].includes(i)||E[f].includes(j))vn+=v[z]*v[f]
  });
  let total=D**BigInt(m),s1=0n,s2=0n;
  for(let mask=0;mask<2**m;mask++){
   let w=1n,z=Array(n).fill(0);
   for(let r=0;r<m;r++){let b=mask>>r&1;w*=b?a[r]:D-a[r];let [i,j]=E[r];z[i]+=b?1:-1;z[j]-=b?1:-1}
   let C=BigInt((n*(n-1)*(n-2)/3+n*(n-1)-z.reduce((u,v)=>u+v*v,0))/8);
   s1+=w*C;s2+=w*C*C;
  }
  if(s1*8n*D*D!==en*total||(s2*total-s1*s1)*16n*D**4n!==vn*total*total)throw Error("weighted");check++;
 }
}
if(check!==90)throw Error(check);
```

Three historical lenses actually read: [constant Cartan universality S95](https://github.com/eliottcassidy2000/math/commit/3174cfb2ef0c811198eff835ef85134dc6a0ceb1), [tiny-budget adaptive wedge frontier](https://github.com/eliottcassidy2000/math/commit/3874a4053be4af9c7906434b3b5aa3b47ce0d165), and [directed-cut optimal pairing](https://github.com/eliottcassidy2000/math/commit/adc82c2e9330379ecdd35e9f90bf94ba53551be4). The next challenge is a growth-rate law for adaptive explained variance as q grows, or exact higher-degree scores for genuinely noisy comparison models. This is a finite observer problem, not an extremal Hamilton theorem.
