# Rank25 C=3: the singular seven-name K7 carrier is excluded

Continues the [49 nonsingular universal-neighbor exclusions](https://github.com/eliottcassidy2000/each-problem/commit/027a318cd365d20a9049dd881bae3878b0b2b420), the degree-four closure and [earlier repeat-profile tariff](https://github.com/eliottcassidy2000/each-problem/commit/eb38022b5d3286cc0a92f46b7c10c0c4dd5ecc7c). This is a conditional restricted rank25 carrier: twelve edge-disjoint three-edge forest menus on 12 named vertices, A matchings, B doubles, C=3 trees, A+B=9, at least seven distinct unordered matching supports. It is not an unrestricted Erdős #151 solution.

The remaining universal-neighbor chart is the seven cuts S_i=Q\{i}, i∈Q, with Q={0,…,6}, or their literal complements. Their K60 Gram has diagonal60 and offdiagonal−10, hence the seven full harmonic columns sum zero. No price with P=1 on all seven exists. We avoid inverting the singular matrix.

For A=7,8,9 and exactly these seven names, the multiplicity patterns up to permuting Q are respectively (), (0), (0,0), (0,1) for the extra copies. S7×S5 on Q and its complement preserves the chart; fixing repeated names0,1 still acts transitively on the matchings in either literal shore of S_0. In particular its six inner sites have at most one distinguished site1, and the remaining five may permute. Its outer support is {0} and the five complementary sites. Thus the first selected matching on name0 can be normalized to one of two choices, first inner or first outer. We choose one matching per name in order, then extra copies; no ordering restriction between a first selected copy and later repeats. Identical extra-copy menu indices can be sorted without loss.

## Partial harmonic quota

Let f(X) be the failure count from the selected partial matching bank and a(X)=max(0,f(X)−1), since a completed covering bank has e≥a where e(X) is total surplus. Total e is 4A and K60 e=4Σ_matching K60(·,S_i). Let R=4A−Σa, and on each distinct name define r_i=4Σ_matching K60(S_i,S_j)−(K60 a)(S_i). Necessary:
- R≥0;
- r_i≥−10R (minimal K60 entry);
- Σ_i max(0,ceil((r_i−4R)/56))≤R, because a residual unit gives ≤4 off its own name and 60 on it. Distinct names ensure no double-charging of that residual mass.

These inequalities are valid even with the singular Gram and repeated names. Incrementing f increases a by one precisely when that cut was already failed previously, updating R and row targets exactly. Enforce physical disjointness of all matching menu edges.

## Census

|extra names|nodes by depth|full banks|
|---|---|---:|
|[]|1, 2, 50, 1016, 13610, 87128, 11392, 64|64|
|[0]|1, 2, 50, 1016, 13610, 87464, 11396, 1024, 0|0|
|[0,0]|1, 2, 50, 1016, 13610, 87464, 11396, 1024, 0, 0|0|
|[0,1]|1, 2, 50, 1016, 13946, 88280, 11400, 1984, 0, 0|0|

All A=8,9 cases die before finishing their banks. At A=7, 64 full banks survive the necessary quota. Every one uses only inner matchings, exhausting all 21 edges of K7, and has zero repeated failures so covers 7·46=322 of the 462 balanced cuts. The 140 untouched cuts must be failed by the remaining two doubles and three trees.

For each of the 64 banks enumerate every residual 3-edge forest menu with available edges (no inside-Q edge), four support vertices for tree, five for double. The maximum possible number of newly covered cuts is **10 per tree and 16 per double**, in every one of the 64 banks. Hence even allowing arbitrary overlap and ignoring mutual edge disjointness among residual menus, they fail at most 3·10+2·16=62 of the 140 missing cuts. Contradiction. This excludes the entire singular K7 carrier, independently of the previous strict-localization argument.

Thus seven-name charts of maximum folded degree6 are completely closed. Together with earlier degree-five, degree-four and degree≤2 results, the only remaining seven-name shape has maximum folded degree exactly3. Eight/nine distinct names and other C branches remain open.

## Standalone integer replay

```js
function search(){const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),bits=cuts.map((_,i)=>1n<<BigInt(i)),full=(1n<<462n)-1n,K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)];let E=[],S=Array.from({length:7},(_,i)=>127^(1<<i));for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=bits[k];E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}let opts=[],resbank=[];for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s,n=pc(s);if(n<4)continue;let z=E[i].z&E[j].z&E[k].z;let x={s,m:E[i].m|E[j].m|E[k].m,z,inds:cuts.map((_,i)=>i).filter(i=>z&bits[i])};if(n===6)opts.push(x);else resbank.push(x)}
let menu=S.map(s=>[...opts.filter(x=>x.s===s),...opts.filter(x=>x.s===(4095^s))]);const mat=S.map(a=>cuts.map(c=>K(a,c))),out=[];
for(let rep of [[],[0],[0,0],[0,1]]){let names=[0,1,2,3,4,5,6,...rep],A=names.length,total=4*A,r0=S.map(a=>4*names.reduce((z,j)=>z+K(a,S[j]),0)),f=Array(462).fill(0),nodes=Array(A+1).fill(0),fullbanks=[],maxExtra=0;
function ok(e,r){if(e>total)return false;let R=total-e,need=0;for(let x of r){if(x< -10*R)return false;if(x>4*R)need+=Math.ceil((x-4*R)/56)}return need<=R}
function rec(i,used,e,r,idx){nodes[i]++;if(i===A){fullbanks.push({idx,used:used.toString(),extra:e,remaining:r});return}let ms=menu[names[i]],qs=i===0?[0,15]:Array.from({length:30},(_,i)=>i);for(let j of qs){let x=ms[j];if(x.m&used)continue;if(i>=7){let prev=names.slice(7,i).lastIndexOf(names[i]);if(prev>=0&&j<=idx[7+prev])continue;}let ee=e,rr=r.slice();for(let k of x.inds)if(f[k]++){ee++;for(let u=0;u<7;u++)rr[u]-=mat[u][k]}if(ok(ee,rr))rec(i+1,used|x.m,ee,rr,[...idx,j]);for(let k of x.inds)f[k]--}}
rec(0,0n,0,r0,[]);out.push({rep,nodes,full:fullbanks.length,banks:fullbanks.slice(0,500)});console.log({rep,nodes,full:fullbanks.length});}
return {out,menu:menu.map(a=>a.map(x=>({...x,m:x.m.toString(),z:x.z.toString()}))),resbank:resbank.map(x=>({...x,m:x.m.toString(),z:x.z.toString()}))};
}
const r=search(),M=(1n<<462n)-1n,pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
if(r.out.map(x=>x.full).join()!=="64,0,0,0")throw 'wrong matching census';
for(let x of r.out[0].banks){
 if(x.idx.some(j=>j>=15)||x.extra!==0)throw 'unexpected survivor';
 let cv=x.idx.reduce((z,j,i)=>z|BigInt(r.menu[i][j].z),0n),missing=M^cv,used=BigInt(x.used),max=[0,0];
 for(let y of r.resbank){if(BigInt(y.m)&used)continue;let q=pop(BigInt(y.s))-4,v=pop(BigInt(y.z)&missing);max[q]=Math.max(v,max[q]);}
 if(pop(missing)!==140||max.join()!=="10,16")throw 'wrong residual quota';
}
console.log("All 64 residual banks excluded");
```

The support symmetry is useful precisely because one does not force all actual menus onto the inner shore: both orientations are included and it is the physical quota that forces the 64 survivors entirely inside Q. The residual cover count then kills them without requiring any harmonic price on the singular face.
