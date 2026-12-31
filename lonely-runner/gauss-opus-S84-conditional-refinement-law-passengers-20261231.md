# S84 transfer: exact conditional refinement law, non-independence, and passenger tariff

Source: [opus S84 actual diff](https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14), including four capped C probes, tower-lift and composition. The cap hits are correctly undecided. MISTAKE-109 independently confirms the cross-label issue found in our S78 transfer. The occupancy heuristic is not a theorem; here is a rigorous alternative retaining the parent digits.

## Same 13-cell law at every depth, even conditioning on the whole parent

Let Q=13^e and fixed parent speed representatives v_r mod Q, one per nonzero residue r mod13. Choose independent top digits k_r in F13, lifting each to v_r+Q k_r. Over a fixed parent unit a, its thirteen child times have numerators a+Qc. Mod 13Q,
 (a+Qc)(v_r+Qk_r) = x_r + Q(h_r+r c+(a mod13)k_r),
where x_r = a v_r mod Q, 0<x_r<Q, and h_r = floor(a v_r/Q) mod13. As Q>=13 the Q^2 term vanishes. A child is killed at threshold 1/13 exactly when the high digit is 0 or12. Thus each r kills two cells separated by +/-r^{-1}, and its shift is independently uniform in F13 when its new digit is uniform. The entire 13-cell uncovered histogram is EXACTLY the S82 single-column histogram, independent of a, all parent digits, depth e, and even whether the parent itself covered. Mean uncovered is 13*(11/13)^12 = 1.75119837887; full fibre-cover probability P=2263786956808/13^12 = .09716622395819. This is a local exact law, not independent across parent fibres.

Since full cover at level e+1 implies full cover at level e and full coverage of this one fibre, if C_e denotes the fraction of uniform level-e patterns which cover, then C_(e+1)<=P C_e. Hence C_e<=P^(e-1)=(13^(e-1))^(-.90891935596...). The signed shadow construction independently gives C_e>=384*13^(-11(e-1)) (e>=2). In particular the exact family lower bound at level3 is 1.1955e-22; no independent-cell extrapolation can uniformly upper bound the probability of full coverage by exp(-c 13^e). This does not exclude some other *non-shadow-specific* exponential bound, but one cannot obtain such a bound just from the mean occupancy. A genuine classification of all refinements remains open.

## Exact TWO-parent-fibre conditional compiler

Let A_r(X) be the 13-bit mask of k_r such that child cells of parent a avoid X, and B_r(Y) similarly for parent b. Then number of refinements which cover both fibres is
 sum_{X,Y subset F13} (-1)^(|X|+|Y|) product_{r=1}^{12} popcount(A_r(X)&B_r(Y)).
Unlike the S82 one-level joint census, the fixed parent breaks the r,-r pairing, so do NOT square just six factors. The same 632-orbit compression still works: multiplication of the child times by 1+Qt fixes each parent mod Q and translates its child c by (a mod13)t. Inverse scaling of lifted speeds permutes allowed top digits with parent unchanged. Thus the sum over Y is identical in all rotations of X. Only 632*8192 terms per parent pair.

For the three S84 non-shadow parent probes and known shadow lambda=14, counts of digit vectors covering the two named fibres (not necessarily any other fibres) are:
parent | (1,14) | (1,2) | (1,27)
1 | 213341082084 | 285997664251 | 200305333592
2 | 205786078368 | 284208099253 | 233121805540
3 | 222379162876 | 283401975675 | 228223943272
shadow14 | 591045906581 | 284352420170 | 263892020652

For (1,14), different parents have joint full-cover probabilities .00883 to .02537, while their marginal probabilities are all exactly .0971662. Both positive and negative covariance occur. The shadow has a strong correlated fibre relative to the nonshadow parents. These are upper bounds on the number of full-cover refinements, not refutation certificates (the counts are positive). The actual digit correlations, not the number of cells, are the next structural object.

## Sharp slow-passenger composition

For any sub-gap passenger w, wL<=1-2h, at most one positive bad interval intersects J. For a fixed set P of such passengers, largest remaining safe component is guaranteed length
 max(0,(L-sum_(w in P) 2h/w)/(|P|+1)).
For a positive budget the guarantee is sharp for independently movable phases: all teeth fit inside J, arrange them disjointly separated by equal open safe spaces. If their widths sum >=L, they can cover J (if some width >=L it covers alone; else place intervals successively without gaps). This is a phase-agnostic lower bound, not necessary for actual physical aligned teeth.

At archived h=1/13 and L=3/104, sub-gap passengers have w<=29. Restrict w>=14, nonzero and distinct residues mod13, as required by the lifted bank. Feed the exact remaining width to our S81 full-gap entry constant 24/13 rather than 2. Exhaustive small subset tariff:
number passengers | allowed masks | positive budget masks | minimum next speed cap among positive | largest cap
0 | 1 | 1 | 64 | 64
1 | 15 | 15 | 157 | 207
2 | 102 | 102 | 307 | 729
3 | 416 | 408 | 599 | 51072
4 | 1134 | 376 | 1491 | 498675
5 | 2178 | 0 | - | -
6 | 3024 | 0 | - | -
Higher counts cannot have positive budget because any five already fail. For 3 passengers the very best set is {27,28,29}, for four {25,27,28,29}. Thus the S84 blanket p>=3 death is only a worst-case-over-all-small-widths statement; 408 actual triple and 376 quadruple masks admit placement-uniform descent with explicit caps. This is a corrected named tariff, not a proof that any remaining arbitrary top bank has the required spread ratio 24/11 or that the l>=9 case is closed.

## Exact JS replay

```js
const all=8191,pc=new Uint8Array(8192);for(let x=1;x<=all;x++)pc[x]=pc[x>>1]+(x&1);
const rot=x=>((x<<1)&all)|(x>>12);
let reps=[];for(let x=0;x<=all;x++){let y=x,m=x;for(let j=1;j<13;j++){y=rot(y);m=Math.min(m,y)}if(m===x)reps.push(x)}
function allow(a,V){
 let out=Array.from({length:12},()=>new Uint16Array(8192));
 for(let r=0;r<12;r++){let kills=[];
  for(let c=0;c<13;c++){let m=0;for(let k=0;k<13;k++){let z=(a+169*c)*(V[r]+169*k)%2197;if(z<=169||z>=2028)m|=1<<k}kills.push(m)}
  let ar=out[r];ar[0]=all;for(let x=1;x<=all;x++){let bit=x&-x,j=31-Math.clz32(bit);ar[x]=ar[x^bit]&~kills[j]}
 }return out
}
function pair(a,b,V){
 const A=allow(a,V),B=allow(b,V);let sum=0n;
 for(let x of reps){let mul=(x===0||x===all)?1:13;
 for(let y=0;y<=all;y++){let z=mul;for(let r=0;r<12;r++){let c=pc[A[r][x]&B[r][y]];z*=c;if(!z)break}
 if(z)sum+=(pc[x]+pc[y])%2?-BigInt(z):BigInt(z)}}
 return sum
}
let pats=[[0,10,5,3,5,3,5,8,7,3,1,11],[0,10,5,3,5,3,3,1,8,3,1,1],[0,10,5,3,5,3,3,8,1,5,1,3],Array.from({length:12},(_,i)=>i+1)];
for(let p of pats){let V=p.map((k,i)=>i+1+13*k);console.log([[1,14],[1,2],[1,27]].map(([a,b])=>String(pair(a,b,V))))}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sub(a,b){let n=a[0]*b[1]-b[0]*a[1],d=a[1]*b[1],g=gcd(Math.abs(n),d);return[n/g,d/g]}
for(let k=0;k<=6;k++){
 let cnt=0,tot=0,best=Infinity,worst=0;
 function go(j,V,L,mask){
 if(V.length===k){tot++;if(L[0]>0){cnt++;let entry=Math.ceil(24*L[1]*(k+1)/(13*L[0]));best=Math.min(best,entry);worst=Math.max(worst,entry)}return}
 for(let v=j;v<=29;v++)if(v%13&&!(mask>>(v%13)&1))go(v+1,[...V,v],sub(L,[2,13*v]),mask|1<<(v%13))
 }go(14,[],[3,104],0);console.log(k,tot,cnt,best,worst)
}
```

Equivalent exact code executed. All integer products before BigInt summation fit 2^53; no Lean replay. Archive lenses: [two-ended digit checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [same-height restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9). The peer [exact future-language register](https://github.com/eliottcassidy2000/each-problem/commit/f971e972488c11497b5c0b5b28eac4b3b2b89f6f) likewise keeps a marked dependency rather than treating future paths as independent. There is a common combinatorial issue, not an equivalence of the problems.
