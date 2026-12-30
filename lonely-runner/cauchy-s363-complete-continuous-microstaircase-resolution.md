# S363 corrected exact 14-bin micro-staircase classification

**Correction and replacement (S364, 2026-12-30).** The original clause-resolution replay omitted the eliminated coordinate from its dictionary key. This can produce invalid resolvents across different variables. The [withdrawal is recorded](https://github.com/eliottcassidy2000/each-problem/commit/5054d2c3d879cc767105964f2288fd5532de0fff). The theorem below has now been independently rescued by an exhaustive **meet-in-the-middle bitset certificate with no resolution whatsoever**. The original reported resolution counts remain withdrawn.

**Theorem.** A vector v∈(Z/14)^13 admits a continuous strict-bin witness s v_i+floor(14 {iα})∉{0,13} mod14 for all i precisely when it is not a scalar ramp v_i=a i. There is a witness interval of width at least 1/1500 for every nonlinear vector, and hence an actual grid witness on every denominator P>1500. This only proves the named residue-cell lemma, not unrestricted LRC(14), the small-grid cases, or the physical initial bad-set reduction.

1. The [independent parity census](https://github.com/eliottcassidy2000/each-problem/commit/5efcc67a959814cdfb72e69776c78299d6af237e) resolves all but masks 0 and 5461 with width≥5/1848. Subtract the corresponding scalar ramp to reduce the other case to even entries v_i=2w_i.
2. The six nonzero even multiplier values on w cover exactly the same bank as on 2w; multiplication by 2 permutes the nonzero mod7 values. Subtract w_1 i and scale the first nonzero coordinate to one; these operations shift the continuous phase by a multiple of 1/14 or permute multipliers, preserving cell width.
3. Each cell (width≥1/1500) supplies a forbidden symbol per coordinate, so failure of a cell is a disjunction of equalities. Set w_1=0. There are 1158 distinct initial clauses. No resolution is used. Each normalized branch fixes leading zeros then one. Remove clauses already satisfied, truncate those fixed coordinates, split remaining variables into two halves. For every possible left assignment, list every clause it has not satisfied. For each such clause construct a bitset over all right assignments: one bit precisely when the right half satisfies that clause. A completion exists exactly when the intersection of these bitsets is nonempty. The checker intersects the first 40 as a filter, then tests **all** remaining clauses on each surviving bit. This is exhaustive, regardless of the order used for filtering.
4. All twelve first-nonzero branches have zero satisfying completions. Counts of surviving clauses in these branches: 981,907,793,673,494,388,282,192,100,49,7,1. The exact numbers of full candidate checks are 610579,59847,14405,1707,306,0,0,0,0,0,0,0. The largest branch checks left 16807 × right 117649 implicitly. These are actual finite counts from the corrected replay, not estimates.
5. Scalar ramps are excluded by the [all-n circular pigeonhole proof](https://github.com/eliottcassidy2000/each-problem/commit/7edb0a5ee397fa8035dd633ff7f506e74125386e). Continuous width yields grid points even after undoing slope normalization; arbitrary fixed small grids do not have that symmetry.

## Exact standalone replay

```js
function meet(n,p,M){
let G=n/p,a=[],N=n-2;
for(let i=1;i<n;i++)for(let r=0;r<n*i;r++)a.push([r,n*i]);a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
let F=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]),ends=F.concat([[1,1]]),patterns=new Set;
for(let i=0;i<F.length;i++){let [x,y]=F[i],[u,v]=ends[i+1];if((u*y-x*v)*M<y*v)continue;let r=Array.from({length:n-1},(_,j)=>Math.floor(n*((x*(j+1))%y)/y));for(let s=G;s<n;s+=G){let b=r.map(v=>{for(let w=0;w<p;w++){let z=(v+s*w)%n;if(z===0||z===n-1)return String(w)}return "-"});if(b[0]!=="0")patterns.add(b.slice(1).join(""))}}
let base=[...patterns],hist=[];
for(let j=0;j<N;j++){
 let fixed="0".repeat(j)+"1", C=[...new Set(base.filter(c=>!Array.from(fixed,(v,i)=>v===c[i]).some(Boolean)).map(c=>c.slice(j+1)))],d=N-j-1,L=Math.floor(d/2),R=d-L,LB=p**L,RB=p**R,K=C.length,W=Math.ceil(RB/32);
 // Sort by number of right literals: fail quickly; tie order deterministic.
 C.sort((a,b)=>a.slice(L).replaceAll("-","").length-b.slice(L).replaceAll("-","").length);
 let digit=(x,i)=>Math.floor(x/p**i)%p;
 let lit=Array.from({length:R},(_,i)=>Array.from({length:p},(_,v)=>{let b=new Uint32Array(W);for(let x=0;x<RB;x++)if(digit(x,i)===v)b[x>>>5]|=1<<(x&31);return b}));
 let right=C.map(c=>{let b=new Uint32Array(W);for(let i=0;i<R;i++)if(c[L+i]!=="-"){let m=lit[i][+c[L+i]];for(let w=0;w<W;w++)b[w]|=m[w]}return b});
 let left=C.map(c=>Array.from(c.slice(0,L),(v,i)=>v==="-"?null:[i,+v]).filter(Boolean)), survivors=0,wordtests=0,fullchecks=0;
 for(let x=0;x<LB;x++){let dx=Array.from({length:L},(_,i)=>digit(x,i)),bad=[];for(let k=0;k<K;k++)if(!left[k].some(([i,v])=>dx[i]===v))bad.push(k);
 if(!bad.length)throw Error("survivor "+fixed+dx);let q=bad.slice(0,40).map(k=>right[k]);
 for(let w=0;w<W;w++){let mask=~0;for(let k=0;k<q.length&&mask;k++){mask&=q[k][w];wordtests++}while(mask){let bit=mask&-mask,y=32*w+31-Math.clz32(bit);mask^=bit;if(y>=RB)continue;fullchecks++;if(bad.every(k=>right[k][w]&bit)){survivors++;throw Error("survivor "+fixed+dx+" "+y)}}}
 }
 let h={j,K,LB,RB,wordtests,fullchecks,survivors};hist.push(h);console.log(h);
}
return {n,p,M,initial:base.length,hist}
}
console.log(meet(14,7,1500));
```

The output must have initial 1158 and all twelve survivors equal to zero. A nonempty bitset candidate satisfying every clause throws an error with its explicit assignment. We tested the above on the exact integer endpoints, no floating sampling or external SAT assumptions.
