# No genuinely four-module +2 founder exists at order eight in the transitive variable-chain grammar

2026-12-25. Follows the [complete seven-site three-module classification](https://github.com/eliottcassidy2000/each-problem/commit/8ed0c18ceea86ff2f929978d62d98f6df0cef784) and the [mixed-mod96 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c3a631be213df0a6fccab018e7fcc61204c26294). This rules out the naive next extension of the constant-gap selector, not the unrestricted spectrum.

## Theorem

Consider an eight-vertex founder comprising four named variable module vertices in a transitive chain and four singleton vertices. Two named singleton vertices form the sole arc to reverse. Require both orientations to be strong, and require their deletion (the variable chain plus the other two singleton vertices) to be strong. Inflate all four marked modules independently by nonempty transitive tournaments. If the absolute Hamilton count difference is 2 for every positive size vector, then **two adjacent modules in the variable chain have identical contacts to every singleton**. Consequently they merge into a single transitive variable module. The resulting count family belongs to the earlier seven-site classification, and cannot fix the two missing growing mod96 fibers.

The exhaustive census excludes every non-twin choice: 864,000 normalized labeled founders, 417,224 pass strongness, 7,316 of those have initial gap ±2, **zero** have the universal gap. (Without the normalization on the other two singleton labels, the numbers are doubled.) A separate direct extension search inserting a fourth module into each of the sixteen previous founders found 896 strong candidates, 96 universal-gap extensions, all with an adjacent twin. The full non-twin census above covers new eight-site founders not obtained from those extensions.

## Why the census is exhaustive

Label the four modules 7,4,3,2 in their transitive order. Keep singletons 0,1,5,6; fix 0->1 by relabeling the two unmarked singleton sites, and take initial marked arc 5->6. Relative to the four singletons each module has a freely chosen 4-bit outgoing contact word. Adjacent equal words are precisely the obvious twin merge: they have the same directions to all other variable modules because they are adjacent in a chain. Thus the search considers 16*15^3 contact-word tuples and 2^4 remaining singleton orientations (six singleton arcs minus the two fixed ones), giving 864,000 normalized founders.

The visit polynomial method is the same as in the seven-site proof. Permute the four singleton vertices, then choose a compatible subset of the variable chain for each of the five gaps before, between, or after them. Such a subset has one prescribed order; each variable occurs at most once per gap. So each visit count is between 1 and 5 and independent of the module sizes. The marked edge reversal can affect only permutations in which 5,6 are consecutive and their intervening gap is empty. Its signed response polynomial is indexed by four visit counts. The coefficient at all ones must be ±2; all other coefficients must be zero. The ordered partition numbers P_i(s)=i!S(s,i) are linearly independent and the count difference is an exponential polynomial, so this is an exact all-order condition, not testing just a few sizes.

The initial filter uses a directed-block DP on seven vertices: force the marked edge in a Hamilton path by fusing its ordered endpoints into a block whose incoming port is the first endpoint and outgoing port is the second. Subtract the counts for the two block orientations. The subsequent polynomial check is independent of this filter and asserts agreement at the all-ones coefficient for every initially qualifying board.

If there is an adjacent twin, collapse just that pair into a single variable vertex. Their common orientation to the exterior and their transitive joint order makes the collapsed module a transitive tournament of size equal to their size sum. Both strong quotients, including the deleted-apex base, stay strong. The response remains constant for the merged size >=2 and arbitrary remaining sizes. A finite exponential polynomial constant at every integer >=2 is also constant at 1 (distinct positive bases 1,...,5; invertible Vandermonde). Hence the collapsed seven-site board satisfies the entire earlier classification. This proves the theorem for all eight-site founders within the stated grammar.

## Replay

```js
const S=[0,1,5,6],order=[7,4,3,2],ids=[2,3,4,7],place=[1,6,36,216],wanted=259,perms=[];
function perm(a,p=[]){if(!a.length)perms.push(p);else for(let u of a)perm(a.filter(v=>v!==u),[...p,u])}perm(S);
const subsets=Array.from({length:16},(_,s)=>order.filter((_,j)=>s>>j&1)),shift=subsets.map(v=>v.reduce((a,x)=>a+place[ids.indexOf(x)],0));
let A=Array.from({length:8},()=>new Uint8Array(8)),out=new Uint8Array(8),inb=new Uint8Array(8);
function arc(u,v,x){A[u][v]=x;A[v][u]=1-x}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)arc(order[i],order[j],1);
arc(0,1,1);let edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!(S[i]==0&&S[j]==1)&&!(S[i]==5&&S[j]==6))edges.push([S[i],S[j]]);
function masks(){for(let i=0;i<8;i++){let z=0,w=0;for(let j=0;j<8;j++){if(A[i][j])z|=1<<j;if(A[j][i])w|=1<<j}out[i]=z;inb[i]=w}}
function strong(mask){for(let vec of [out,inb]){let s=mask&-mask,r;do{r=s;for(let w=s;w;w&=w-1)s|=vec[31-Math.clz32(w&-w)]&mask;}while(s!==r);if(s!==mask)return false}return true}
const rem=[0,1,2,3,4,7],d=new Int32Array(7*128),o=new Uint8Array(7);
function block(u,v){for(let i=0;i<7;i++){let z=0;for(let j=0;j<7;j++)if(i!=j&&(i===6?A[v][rem[j]]:j===6?A[rem[i]][u]:A[rem[i]][rem[j]]))z|=1<<j;o[i]=z}d.fill(0);for(let i=0;i<7;i++)d[(1<<i)*7+i]=1;for(let S=1;S<128;S++)for(let W=S;W;W&=W-1){let i=31-Math.clz32(W&-W),z=d[S*7+i];if(z)for(let R=o[i]&~S;R;R&=R-1){let j=31-Math.clz32(R&-R);d[(S|1<<j)*7+j]+=z}}let z=0;for(let i=0;i<7;i++)z+=d[127*7+i];return z}
function gap(x,y){let s=[];for(let j=0;j<16;j++){let L=subsets[j];if(!L.length){if(x<0||y<0||A[x][y])s.push(0)}else if((x<0||A[x][L[0]])&&(y<0||A[L.at(-1)][y]))s.push(shift[j])}return s}
function poly(){let P=new Int32Array(1296);let G=Array.from({length:9},(_,i)=>Array.from({length:9},(_,j)=>gap(i-1,j-1)));for(let p of perms){let a=p.indexOf(5),b=p.indexOf(6);if(Math.abs(a-b)!=1)continue;let sgn=a<b?-1:1,Q=new Map([[0,1]]);for(let j=0;j<5;j++){if(j===Math.max(a,b))continue;let g=G[(j?p[j-1]:-1)+1][(j<4?p[j]:-1)+1];if(!g.length){Q.clear();break}let R=new Map;for(let [k,v] of Q)for(let x of g)R.set(k+x,(R.get(k+x)||0)+v);Q=R}for(let [k,v] of Q)if(place.every(s=>Math.floor(k/s)%6))P[k]+=sgn*v}return P}
let eligible=0,trials=0,found=0,all=0;
for(let c0=0;c0<16;c0++)for(let c1=0;c1<16;c1++)if(c0!==c1)for(let c2=0;c2<16;c2++)if(c1!==c2)for(let c3=0;c3<16;c3++)if(c2!==c3){
 let contacts=[c0,c1,c2,c3];for(let i=0;i<4;i++)for(let j=0;j<4;j++)arc(order[i],S[j],contacts[i]>>j&1);
 for(let mask=0;mask<16;mask++){
  all++;for(let i=0;i<4;i++)arc(...edges[i],mask>>i&1);
  arc(5,6,1);masks();if(!strong(0b10011111)||!strong(255))continue;
  arc(5,6,0);masks();if(!strong(255))continue;eligible++;
  let delta=block(6,5)-block(5,6);if(Math.abs(delta)!=2)continue;trials++;
  let D=poly();if(D[wanted]!==delta)throw Error("filter disagreement");
  if(!D.some((x,i)=>i!==wanted&&x))found++;
 }
}
console.log({all,eligible,trials,found});
if(all!==864000||eligible!==417224||trials!==7316||found!==0)throw Error("census");
```

Archive lenses: [genuine signed cograph repair](https://github.com/eliottcassidy2000/each-problem/commit/9da05ac226fc2bef3efd79bb55a10c6dd49b2d58) motivates keeping literal contact words and merging true twins; [ordered shared apex CRT](https://github.com/eliottcassidy2000/each-problem/commit/4d1bf21eeb2e97bfbd47b333c5ccc89bd501d9b8) separates a genuine degree of freedom from modular saturation; [graded odd-cycle arc response](https://github.com/eliottcassidy2000/each-problem/commit/5e1d4b04ee7b269abc972957325af18d71f58249) is the related coefficientwise observer. The next viable directions are more than four singleton vertices, nontransitive growing subquotients, or a different response operator rather than further subdivision of a transitive chain.
