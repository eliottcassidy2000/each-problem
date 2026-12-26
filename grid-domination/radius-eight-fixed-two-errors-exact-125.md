# Exactly 125 fixed radius-eight reads correct two silent flips

The [125-site bank](https://github.com/eliottcassidy2000/each-problem/commit/78d00775f0e995415da0bd6457dffcfcba4a21b7) gives the upper bound. The physical patch has 145 sites: 81 even, 64 odd. A binary fixed bank correcting two arbitrary flips must separate every two phases by at least five reads. Every odd site is forced by at least one full-ball pair at distance five. Therefore a bank of size 124 or smaller would have to omit at least 21 even sites. It suffices to rule out an omission set of exactly 21, by downward closure.

Rebuild all 184 phase occupancy vectors from the four affine coordinates and 46 shifts. For each pair at full distance d, put M equal to its distinguishing even sites and impose |M∩X|≤d−5 on omissions X. Remove redundant and duplicate constraints. Exactly 132 distinct nontrivial constraints remain. A capacity-one constraint forbids any two of its sites from appearing together. A feasible omission set is hence a clique in the resulting compatibility graph, additionally respecting all higher capacities.

For a search state, greedily color the candidate subgraph by successive independent sets. At the branch for a vertex, preceding vertices in the ordered color list have at most that color's number of colors, giving a clique upper bound. Including the vertex restricts candidates to its neighbors, decrements its exact capacities, and eliminates any sites in a now-exhausted constraint. Excluding it for later siblings partitions the search. Neither pruning rule removes a feasible solution. The replay visits 173,287 nodes and finds no 21-set. No optimization tolerance is used. Thus the local fixed optimum is exactly 125. The unrestricted optimum 116 and local adaptive bracket 38–40 are separate statements.

```js
const W=[],odd=[];
for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++)if(Math.abs(x)+Math.abs(y)<=8)((x+y)%2?odd:W).push([x,y]);
const X=[...W,...odd],P=[];
for(const f of [(x,y)=>x+7*y,(x,y)=>x-7*y,(x,y)=>y+7*x,(x,y)=>y-7*x])for(let t=0;t<46;t++)P.push(X.map(([x,y])=>[0,7,14,21].includes(((f(x,y)-t)%46+46)%46)));
const map=new Map();let forced=0n;
for(let i=0;i<184;i++)for(let j=i+1;j<184;j++){let d=0,M=0n,O=0n,a=0;for(let k=0;k<145;k++)if(P[i][k]!==P[j][k]){d++;if(k<81){M|=1n<<BigInt(k);a++}else O|=1n<<BigInt(k-81)}
if(d<5)throw Error('distance');if(d===5){if(M)throw Error('forced even');forced|=O}if(d-5<a)map.set(M,Math.min(d-5,map.get(M)??Infinity))}
if(forced!==(1n<<64n)-1n||map.size!==132)throw Error('setup');
const bits=W.map((_,i)=>1n<<BigInt(i)),idx=new Map(bits.map((b,i)=>[b,i])),all=(1n<<81n)-1n;
function seek(maxCap){const Q=[...map].filter(([m,c])=>c<=maxCap),N=bits.map(b=>all^b),I=bits.map(()=>[]),cap=Q.map(([m,c],j)=>{for(let b=m;b;b&=b-1n){const i=idx.get(b&-b);I[i].push(j);if(c===1)N[i]&=~m}return c});let visits=0;
function visit(V,k){visits++;if(!k)return true;let ord=[],col=[],U=V;
for(let x=1;U;x++){let E=U;while(E){let b=E&-E,i=idx.get(b);U^=b;E&=~(b|N[i]);ord.push(i);col.push(x)}}
for(let p=ord.length-1;p>=0;p--){if(col[p]<k)return false;let i=ord[p];V^=bits[i];let R=V&N[i],ok=true;for(const j of I[i]){cap[j]--;if(cap[j]<0)ok=false;if(cap[j]===0)R&=~Q[j][0]}
const yes=ok&&visit(R,k-1);for(const j of I[i])cap[j]++;if(yes)return true;}return false;}
return [Q.length,visit(all,21),visits]}
const v=seek(99);if(v[1])throw Error('omission of 21 exists');text(v);
```
