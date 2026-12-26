# Rank25 C=3: all folded-degree-three seven-name root types excluded

Continues the [star case](https://github.com/eliottcassidy2000/each-problem/commit/71f6b376fc13d0219b0875893e489221375b2e0f), [degree-four census](https://github.com/eliottcassidy2000/each-problem/commit/74f403dd7f8d7b67ee010147049585520e8b0acc), and [strict seven-name physical theorem](https://github.com/eliottcassidy2000/each-problem/commit/4bd18fb27045f5e6b321128945d613245897ea9d). Same restricted 12-site rank25 carrier, C=3, exactly seven distinct unordered six-cut names, A=7,8,9. No unrestricted Erdős #151 conclusion.

Every maximum folded-degree-three root has exactly three exchange edges in its bipartite shore chart. Up to shore exchange and site relabeling the four shapes are star, path of length three, two-edge star plus a disjoint edge, and three disjoint edges. The star was already excluded. We now close the remaining three.

## Physical enumeration

Orient the root as 63 and its near names by removing one of the six inside bits and adding one outside bit. Orient far names by intersection with root at least three; when equal three either complement represents the same cut. Every partial chart has a literal incidence multiset of twelve named membership bitstrings. Equality of these sorted strings is exactly a site relabeling. Root role fixed; near-role permutations are allowed only if they preserve BOTH endpoint-equality partitions of the 3 exchanges, so they extend to permutations inside and outside the root. Far-role permutations and allowed complements at intersection exactly three merely rename the unordered far names. Thus equality of the minimized incidence key gives a physical equivalence; keeping one representative cannot omit an extension. Each extension tests max near degree <=3 (it cannot decrease), excludes duplicate cuts, and requires all added names far from the root. No assumption about a generic quotient or disjoint edge support.

The prefix counts before the final role quotient and after it are:
- Two-star plus disjoint: raw literal keys 44,3524,309425; orbit reps 32,1519,92780.
- Path: raw 20,1503,127275; reps 20,790,41985.
- Three disjoint: raw 81,3602,324135; reps 23,1278,96559.

Hence 231,324 final canonical charts, in addition to the prior star census (different quotient conventions so not combined as an isomorphism count).

## Exact harmonic price and matching census

Identical K60/Cramer test as the star. Matrix cache sizes respectively 35,918; 20,301; 43,796. Ordinary strict counts 92,780; 41,983; 96,559. No singular or weak ordinary charts. The only overpriced charts occur on the path, exactly the literal lists
  [63,126,190,189,455,459,467]
  [63,126,190,189,455,711,1223].
The greedy support suggestion for each leads to a ten-cut weak harmonic equality face. Rechecking all 462 cuts by exact BigInt determinant price validates both; all seven original names lie in their face. Literal matching menus, both sides, no shared edge and no repeated failure cut off this face yield aggregate node counts by depth 0 through 7:
  2,60,480,1920,1152,0,0,0.
Thus neither can contain the first seven distinct support matchings. This suffices even with extra repeated matchings A=8,9. All degree-three roots excluded; lower folded degrees and other numbers of names remain open.

## Standalone replay

```js
const buildRoot=(pairs)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),near=(a,b)=>[1,5].includes(pc(a&b)),A=63;
function perms(n){let out=[];function f(a,r){if(!r.length){out.push(a);return}for(let i=0;i<r.length;i++)f([...a,r[i]],r.filter((_,j)=>i!==j))}f([],Array.from({length:n},(_,i)=>i));return out}
function build(pairs){let S=[A,...pairs.map(([a,b])=>A^(1<<a)^(1<<b))],far=cuts.filter(x=>!S.some(y=>cut(y)===x)&&!near(x,S[0])).map(x=>pc(A&x)<3?4095^x:x),rep=[S];let hist=[1],pre=[];
let P=perms(3).filter(p=>p.every((v,i)=>p.every((w,j)=>(pairs[i][0]===pairs[j][0])===(pairs[v][0]===pairs[w][0])&&(pairs[i][1]===pairs[j][1])===(pairs[v][1]===pairs[w][1]))));
for(let i=4;i<7;i++){let mp=new Map;for(let s of rep){let deg=s.map(x=>s.reduce((z,y)=>z+near(x,y),0));let cells=Array.from({length:12},(_,v)=>s.reduce((z,x,j)=>z|((x>>v&1)<<j),0));for(let x of far){if(s.some(y=>cut(y)===cut(x)))continue;let hit=s.map(y=>near(x,y));if(hit.reduce((z,y)=>z+y,0)>3||hit.some((v,j)=>v&&deg[j]>=3))continue;let arr=new Uint8Array(1<<(i+1));for(let v=0;v<12;v++)arr[cells[v]|((x>>v&1)<<i)]++;let key=String.fromCharCode(...arr);if(!mp.has(key))mp.set(key,[...s,x]);}}pre.push(mp.size);let maps=[];for(let p of P)for(let f of perms(i-3))maps.push(Array.from({length:1<<(i+1)},(_,x)=>(x&1)|p.reduce((z,y,j)=>z|((x>>(y+1)&1)<<(j+1)),0)|f.reduce((z,y,j)=>z|((x>>(y+4)&1)<<(j+4)),0)));
let C=new Map;for(let s of mp.values()){let cells=Array.from({length:12},(_,v)=>s.reduce((z,x,j)=>z|((x>>v&1)<<j),0)),flips=[0];for(let j=4;j<s.length;j++)if(pc(s[0]&s[j])===3)flips=flips.flatMap(x=>[x,x^(1<<j)]);let best=null;for(let f of flips)for(let p of maps){let t=cells.map(x=>p[x^f]).sort((a,b)=>a-b),key=String.fromCharCode(...t);if(best===null||key<best)best=key}if(!C.has(best))C.set(best,s)}rep=[...C.values()];hist.push(rep.length);}return {pairs,hist,pre,rep}}
return build(pairs)}
const price=(rep)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));
function det(M){M=M.map(r=>r.map(BigInt));let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let cache=new Map,strict=0,weak=0,sing=0,bad=[],weakCharts=[],faces={};for(let s of rep){let I=s.map(x=>CI.get(cut(x))),M=I.map(i=>I.map(j=>KM[i][j])),key=M.flat().join(","),v=cache.get(key);if(!v){let d=det(M);if(d<0)throw 'Gram';let w=d?M.map((_,i)=>det(M.map(r=>r.map((v,j)=>i===j?60:v)))):[];let dd=Number(60n*d),ww=w.map(Number);if(!Number.isSafeInteger(dd)||ww.reduce((a,b)=>a+Math.abs(b),0)*60>=2**53)throw 'unsafe';v={d:dd,w:ww};cache.set(key,v)}let {d,w}=v;if(!d){sing++;bad.push(s);continue}if(w.every(x=>x>=0)&&4*w.reduce((a,b)=>a+b,0)<d){strict++;continue}
let F=[],tooHigh=false;for(let j=0;j<462;j++){let p=0;for(let i=0;i<7;i++)p+=w[i]*KM[I[i]][j];if(p>d){tooHigh=true;break}if(p===d)F.push(j)}if(tooHigh){bad.push(s);continue}if(F.length===7)strict++;else{weak++;faces[F.length]=(faces[F.length]||0)+1;weakCharts.push({s,F})}}
return {strict,weak,sing,bad,weakCharts,faces,matrices:cache.size};}
const weak=(reps)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(8).fill(0),sizes={},bad=[],survivors=[],ok=0;
for(let s of reps){
 let I=s.map(x=>CI.get(cut(x))),guess=false;for(let loop=0;loop<130;loop++){
  let w=solve(I);if(!w)break;let P=cuts.map((x,j)=>I.reduce((q,k,l)=>q+w[l]*KM[k][j],0));let mx=Math.max(...P),j=P.indexOf(mx);
  if(mx<60+1e-7){guess=true;break;}if(I.includes(j))break;I.push(j)
 }
 if(!guess){bad.push(s);continue;}
 // Every claimed face is verified exactly; floating search cannot certify it.
 let M=I.map(a=>I.map(b=>BigInt(KM[a][b]))),d=det(M),w=I.map((_,i)=>det(M.map(r=>r.map((x,j)=>j===i?60n:x))));
 if(d<=0n)throw Error("rank");
 let F=[];for(let k=0;k<462;k++){let p=I.reduce((q,j,i)=>q+w[i]*BigInt(KM[j][k]),0n);if(p>60n*d)throw Error("weak price");if(p===60n*d)F.push(k);}
 if(!s.every(x=>F.includes(CI.get(cut(x)))))throw Error("support");
 sizes[F.length]=(sizes[F.length]||0)+1;
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(8).fill(0);
 function rec(k,used,cv){count[k]++;if(k===7)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[7])survivors.push({s,count});counts=counts.map((v,k)=>v+count[k]);ok++;
}
return {counts,sizes,bad,survivors,ok};}
for(let pairs of [[[0,6],[0,7],[1,8]],[[0,6],[0,7],[1,7]],[[0,6],[1,7],[2,8]]]){
 const r=buildRoot(pairs),p=price(r.rep);
 console.log({pairs,hist:r.hist,pre:r.pre,strict:p.strict,weak:p.weak,sing:p.sing,matrices:p.matrices,bad:p.bad});
 if(p.bad.length)console.log(weak(p.bad));
}
```
