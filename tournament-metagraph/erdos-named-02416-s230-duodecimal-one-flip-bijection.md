# S230 — an actual duodecimal inclusion-exclusion lift, with sharp one-flip tariff

Source [S230 HYP-3065](https://github.com/eliottcassidy2000/math/commit/7bb32ba8c1d14be276db5237c7ecf7251582c825) gave the numerical identity 56=48+12−4 but explicitly sought a true inclusion-exclusion object. We supply one as a finite matching theorem, and pinpoint which part is noncanonical. Historical roots HYP-3052 diagonal extension words, HYP-3053 rectangle/hourglass residues, HYP-3049 old/new sector payload, plus S219 twin-clone skeleton. Peer KP S29's singleton-separated arc-usage decoder illustrates precisely why constraints on actual extensions are stronger than counts.

## Theorem at orders 4,5,6
Let F be the 48 rooted isomorphism classes of five-vertex tournaments. For (T,v), adjoin a new vertex w whose incident orientations against the four old vertices other than v equal or reverse v's, allowing at most one exceptional orientation. The w-v arc is unconstrained. Let R_e be this relation at exception budget e=0 or1, with targets unrooted six-tournaments. Then:

* R_0 reaches just 38 of the 56 children; its maximum matching on all children is 38. R_1 reaches all 56.
* For EVERY choice of four of the twelve self-converse children, R_1 admits a perfect matching from all 48 rooted parents to the 44 chiral children and these four selected self-converse children. This was checked on all binom(12,4)=495 literal targets. This proves a genuine finite constrained inclusion-exclusion model, rather than assuming a scalar identity is a bijection.
* Select intrinsically the four self-converse children without any transitive twin pair (canonical masks 83,87,154,1332). Then the radius-zero relation has matching number 30 for this target, but every radius-one perfect matching pays at least **32** one-exception choices; there is one paying exactly 32. The simple bound 48−30=18 is not tight; simultaneous filling of the remaining children forces additional reassignment.
* The four selected self-converse children themselves can be matched to the four order-four classes by deleting two vertices: 83→0,87→2,154→4,1332→5. The available order-four masks are respectively {0,2,4,5},{0,2,5},{0,2,4,5},{2,4,5}. Hence double deletion genuinely relates the overlap to U(4), though it is not canonical and cannot be restricted to deleting an anti-involution pair (which would always leave self-converse order four).

Let D be these four selected children and F' the image of the displayed perfect matching. F' union SC(6)=U(6), F' intersection SC(6)=D. D bijects to U(4) by the deletion matching. Thus the source identity has a literal set-theoretic realization with explicit bounded observer extension and induced deletion constraints.

## Certificate (complete, reproducible)
Use masks in lexicographic pair order (i,j), i<j; bit1 means i→j, bit0 means j→i. The canonical mask is the minimum over all vertex permutations. Parent root representatives are the smallest vertex in each actual automorphism orbit, sorted by canonical parent then vertex. Target masks and assignment are listed below. The primal perfect matching is certified by enumerating at most 32 extension words for each flag; pair [flag, child, cost] records min exception cost over all valid words. The dual potentials satisfy u_i+v_j≤cost_ij on all 588 permitted arcs, so every perfect matching costs ≥sum u+sum v=32; equality is attained on the displayed primal. All computations are exact integers.

```json
{"pairs":[[[0,0],2,1],[[0,1],28,0],[[0,2],24,0],[[0,3],4,1],[[0,4],8,1],[[2,0],83,1],[[2,3],72,1],[[2,4],5,0],[[4,0],148,1],[[4,1],140,1],[[4,2],152,0],[[4,3],12,0],[[4,4],10,1],[[5,0],177,0],[[5,1],11,0],[[5,4],176,0],[[8,0],17,1],[[8,1],18,1],[[8,2],20,1],[[8,3],22,1],[[8,4],26,1],[[9,0],179,1],[[9,1],19,0],[[9,2],21,1],[[9,3],314,1],[[9,4],149,1],[[10,0],181,0],[[10,1],147,1],[[10,2],345,0],[[10,3],344,0],[[10,4],313,1],[[11,0],150,0],[[11,1],23,0],[[11,2],87,1],[[12,0],88,1],[[12,1],25,1],[[12,2],156,1],[[12,3],89,1],[[12,4],377,1],[[40,0],80,0],[[40,1],146,1],[[40,4],178,1],[[41,0],281,0],[[41,1],73,1],[[41,2],81,1],[[41,3],154,1],[[41,4],1332,1],[[76,0],282,1]],"u":[2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,1,1,1,1,1,1,2],"v":[-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,0,-1,-1,-2,-1,-1,-2,0,0,-1,0,0,0,-1,-1,0,0,0,0,0,-1,-1,0,-1,-1,-1,0,0,-1,-1,-1,0,0,-1,-1,-1,0],"target":[2,4,5,8,10,11,12,17,18,19,20,21,22,23,24,25,26,28,72,73,80,81,83,87,88,89,140,146,147,148,149,150,152,154,156,176,177,178,179,181,281,282,313,314,344,345,377,1332],"n":588,"sum":32}
```

Replay:
```js
function perms(n){let a=[];function r(p,v){if(p.length==n){a.push(p);return}for(let i=0;i<n;i++)if(!(v>>i&1))r([...p,i],v|1<<i)}r([],0);return a}
const E=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a},ix=(n,i,j)=>i*(2*n-i-1)/2+j-i-1;
function bit(m,n,i,j){return i<j?((m>>ix(n,i,j))&1):1-((m>>ix(n,j,i))&1)}
function perm(m,n,p){let q=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)q|=bit(m,n,p[i],p[j])<<k;return q}
const P5=perms(5),P6=perms(6),P4=perms(4);let cache=new Map();
function canon(m,n){let key=n+":"+m;if(cache.has(key))return cache.get(key);let p=(n===6?P6:n===5?P5:P4),o=p.map(a=>perm(m,n,a)),v=Math.min(...o);for(let y of o)cache.set(n+":"+y,v);return v}
function append(m,b){let x=0;for(let [i,j] of E(5))x|=bit(m,5,i,j)<<ix(6,i,j);for(let i=0;i<5;i++)x|=(b>>i&1)<<ix(6,i,5);return x}
let U5=[...new Set(Array.from({length:1024},(_,i)=>canon(i,5)))].sort((a,b)=>a-b),flags=[];
for(let t of U5){let A=P5.filter(p=>perm(t,5,p)===t),S=new Set;for(let v=0;v<5;v++)if(!S.has(v)){flags.push([t,v]);for(let p of A)S.add(p[v]);}}
let U6=[...new Set(U5.flatMap(t=>Array.from({length:32},(_,b)=>canon(append(t,b),6))))].sort((a,b)=>a-b), SC=U6.filter(x=>canon(32767-x,6)===x);
const dist=(t,i,j)=>{let d=0;for(let k=0;k<6;k++)if(k!==i&&k!==j)d+=Number(bit(t,6,i,k)!==bit(t,6,j,k));return d};
const twinfree=SC.filter(t=>!E(6).some(([i,j])=>dist(t,i,j)===0));
let menus=Array.from({length:3},(_,r)=>flags.map(([t,v])=>[...new Set(Array.from({length:32},(_,b)=>{let d=0;for(let i=0;i<5;i++)if(i!==v)d+=Number(bit(t,5,i,v)!==(b>>i&1));return Math.min(d,4-d)<=r?canon(append(t,b),6):null}).filter(x=>x!==null))].sort((a,b)=>a-b)));
let target=U6.filter(x=>!SC.includes(x)||twinfree.includes(x));
function match(menu,allowed){let M=new Map;function aug(i,S){for(let y of menu[i])if(allowed.includes(y)&&!S.has(y)){S.add(y);if(!M.has(y)||aug(M.get(y),S)){M.set(y,i);return true}}return false}for(let i=0;i<menu.length;i++)aug(i,new Set);return [...M.entries()].sort((a,b)=>a[1]-b[1])}
function calc(){return {U5,flags:flags.length,U6:U6.length,SC,twinfree,target:target.length,res:menus.map(m=>{let cover=[...new Set(m.flat())];return {cover:cover.length,miss:U6.filter(x=>!cover.includes(x)),match:match(m,target).length,allMatch:match(m,U6).length,matched:match(m,target)}})}}

let data=calc(); console.log(JSON.stringify(data));
let tested=0;
for(let a=0;a<12;a++)for(let b=a+1;b<12;b++)for(let c=b+1;c<12;c++)for(let d=c+1;d<12;d++){
 let T=U6.filter(x=>!SC.includes(x)||[SC[a],SC[b],SC[c],SC[d]].includes(x));
 if(match(menus[1],T).length!==48)throw Error("Hall failure");tested++;
}
let certificate={"pairs":[[[0,0],2,1],[[0,1],28,0],[[0,2],24,0],[[0,3],4,1],[[0,4],8,1],[[2,0],83,1],[[2,3],72,1],[[2,4],5,0],[[4,0],148,1],[[4,1],140,1],[[4,2],152,0],[[4,3],12,0],[[4,4],10,1],[[5,0],177,0],[[5,1],11,0],[[5,4],176,0],[[8,0],17,1],[[8,1],18,1],[[8,2],20,1],[[8,3],22,1],[[8,4],26,1],[[9,0],179,1],[[9,1],19,0],[[9,2],21,1],[[9,3],314,1],[[9,4],149,1],[[10,0],181,0],[[10,1],147,1],[[10,2],345,0],[[10,3],344,0],[[10,4],313,1],[[11,0],150,0],[[11,1],23,0],[[11,2],87,1],[[12,0],88,1],[[12,1],25,1],[[12,2],156,1],[[12,3],89,1],[[12,4],377,1],[[40,0],80,0],[[40,1],146,1],[[40,4],178,1],[[41,0],281,0],[[41,1],73,1],[[41,2],81,1],[[41,3],154,1],[[41,4],1332,1],[[76,0],282,1]],"u":[2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,1,1,1,1,1,1,2],"v":[-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,0,-1,-1,-2,-1,-1,-2,0,0,-1,0,0,0,-1,-1,0,0,0,0,0,-1,-1,0,-1,-1,-1,0,0,-1,-1,-1,0,0,-1,-1,-1,0],"target":[2,4,5,8,10,11,12,17,18,19,20,21,22,23,24,25,26,28,72,73,80,81,83,87,88,89,140,146,147,148,149,150,152,154,156,176,177,178,179,181,281,282,313,314,344,345,377,1332]};
if(JSON.stringify(target)!==JSON.stringify(certificate.target))throw Error("target");
let seen=new Set,cost=0,num=0;
for(let i=0;i<48;i++){
 let [f,y,c]=certificate.pairs[i];
 if(JSON.stringify(f)!==JSON.stringify(flags[i])||seen.has(y)||!target.includes(y)||!menus[1][i].includes(y)||c!==Number(!menus[0][i].includes(y)))throw Error("primal");
 seen.add(y);cost+=c;
 for(let z of menus[1][i]){let j=target.indexOf(z);if(j<0)continue;
 if(certificate.u[i]+certificate.v[j]>Number(!menus[0][i].includes(z)))throw Error("dual");num++;}
}
let dualSum=[...certificate.u,...certificate.v].reduce((a,b)=>a+b,0);
if(tested!==495||cost!==32||dualSum!==32||num!==588)throw Error("counts");
console.log({tested,cost,dualSum,num});
```

The radius-one coverage also has a short conceptual proof: if no pair has exterior Hamming distance 0,1,3,4, every pair has distance2, and its skew sign matrix satisfies SS^T=5I. Then det(S)=125, contradicting the fact that the determinant of an even integral skew-symmetric matrix is an integer square (Pfaffian squared). This proves coverage, NOT Hall; the actual 495 matching computations prove the Hall claims.

## Scope
The relation is local and intrinsic; the specific matching uses a canonical mask ordering and is not a natural functor. Radius one works at this scale, not asserted at order seven or arbitrary size; nor is this a recurrence for A000568. It realizes the archived first-failure arithmetic while exposing the actual 32 one-flip cost, a new named-payload theorem. No general LRC or Erdős conjecture is resolved.
