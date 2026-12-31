# Independent review of the twelve forbidden half-turn wall boards

2026-12-31. Audited [Lagrange's actual nine-site proof](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb), using the independent [Cauchy switch/SCC characterization](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605) and [two-port recognition proof](https://github.com/eliottcassidy2000/each-problem/commit/0c0325b583b6f827feb5ffaa5ba753075af66256). Scope is free total tie order, not fixed labels or fixed speed orbit.

## Audit of compression

Diamond = cyclic triangle with universal apex. Invariance under switching follows by fixing apex's switch bit and considering 0,1,2,3 triangle sites switched; every outcome is a cyclic triangle with universal apex. Therefore if the root-source normalized board is not transitive, a directed triangle in the remainder together with its source provides an original diamond (possibly after converse). Anchor 0 at its original source and write the triangle 1->2->3->1. The arbitrary-root lemma is valid without a source condition on the original root SCC. Outside module X contains exactly one triangle vertex i: zero contradicts original transitivity of the complementary block; two contradict the module condition; all three are a forbidden cyclic SCC. With i->a->b->i, the original win bits of other sites against (0,a,b) are alternating 010 or 101 exactly for membership in X_i. This is a literal necessary condition from normalization at 0 and uniform contact with i, and a site cannot be kept inside the originally transitive block if it has those bits. The nonalternating permissible insertion masks are 000,001,011,111. At most one of the cyclic ordered pairs (a,b) has the required directed bit change, so the X_i are disjoint and commute with restriction of the board retaining the diamond.

If condition 3 (an original cyclic triangle in an outside SCC) fails, the strong witness uses <=5 sites. If that triangle is U-cyclic, three suffice. Else append a shortest path from its U-sink to its U-source. Path length <=3 gives at most five sites. Otherwise the first five sites have adjacent arcs forward and all longer chords backward (shortestness), are strong via the edge from site4 to site0, and contain a diamond on sites0,1,2,4. The latter is switch-invariant, so it contains an original cyclic triangle. The same five-site witness fails the selected option, and its original cyclic triple fails both others since the X_i are disjoint.

**Same-slot step verified:** if all extra sites in the complementary block fit individual slots in the three-site order (0,a,b), any pair in different slots whose arc disobeys the slot order creates a directed triangle with an intervening anchor in D. Thus if no cyclic triangle uses a site of D, all cross-slot arcs follow slot order. A cyclic triple P of extras must occupy exactly one slot. All P have the same original bit against 0, so U[P]=T[P]; they also see each of 0,a,b uniformly in T and in U. For rival option j != i, a wholly inside P fails outside-SCC condition, wholly outside P fails original transitivity; any split across X_j requires all cross-arcs from P outside X_j to P inside X_j to agree with their contact to j, by the module condition. Since j lies in {a,b}, these contacts are uniform. A cyclic triangle admits no uniform nontrivial cut. Thus D+P fails all options. This uses actual signed contact to the named rival, not just a slot count.

For the remaining pair witnesses, the source's finite table checks requirements 1 and 2 only, appropriately because the case analysis has separately disposed of every failure of 3. Independent replay with all nine singleton-safe bit masks and 162 oriented ordered pairs gives failure sets empty:90, all three:48, each double:8, no singleton. A singleton failure plus at most two witnesses of size two costs <=9 sites; if all singleton extensions pass, one failing pair kills >=2 choices, and one other witness costs <=8 total. Thus every forbidden board has a forbidden induced subboard of <=9 sites. The argument is correct.

## Independent finite end

Instead of Lagrange's linear block encoding or the full nauty census, I generated only the previously accepted canonical classes by one-vertex extension (arbitrary contact bits), using exact equitable refinement and exhaustive individualization when needed. Every minimal bad board has all deletions valid; every valid board also has a valid parent. Thus no needed class is missed by this induction. Every failed child was tested against all its deletion cards using the two-port recognition theorem, which was proved and independently replayed against switch enumeration previously. Canonical equivalence uses actual adjacency encodings, not scores alone. For minimal classes through 7 the least mask is obtained over every permutation.

```
[
  {
    "n": 2,
    "candidates": 1,
    "valid": 1,
    "bad": 0,
    "min": []
  },
  {
    "n": 3,
    "candidates": 2,
    "valid": 2,
    "bad": 0,
    "min": []
  },
  {
    "n": 4,
    "candidates": 4,
    "valid": 4,
    "bad": 0,
    "min": []
  },
  {
    "n": 5,
    "candidates": 12,
    "valid": 11,
    "bad": 1,
    "min": [
      40
    ]
  },
  {
    "n": 6,
    "candidates": 56,
    "valid": 34,
    "bad": 22,
    "min": [
      73,
      81,
      83,
      87,
      140,
      147,
      179,
      314,
      1332
    ]
  },
  {
    "n": 7,
    "candidates": 445,
    "valid": 119,
    "bad": 326,
    "min": [
      700,
      11371
    ]
  },
  {
    "n": 8,
    "candidates": 5014,
    "valid": 401,
    "bad": 4613,
    "min": []
  },
  {
    "n": 9,
    "candidates": 51663,
    "valid": 1312,
    "bad": 50351,
    "min": []
  }
]
```

In particular all 50,351 forbidden classes adjacent to a valid parent at order nine have a forbidden proper deletion card; none is a new minimal class. All twelve least masks coincide with the original catalogue and Lagrange's distinct reconstruction. This independent path uses 51,663 deduplicated child classes at order 9, instead of the original proof's 383,714 surviving encoded extensions.

## New consequence: certifying quadratic recognizer and explicit bounded positive witness

The analytic proof actually gives a *certifying* O(n²) recognition algorithm: for rejection find the anchor diamond from a root-normalized cyclic triple; test its three literal X_i by quadratic module, SCC and transitivity checks. A nontransitive induced block provides a directed triangle by taking two vertices of equal outdegree, orienting them u->v, then finding w with v->w->u (otherwise v has strictly smaller outdegree than u). Scan pairs to find a cyclic triangle using an anchor when needed. Extract a bad outside SCC by one shortest-path BFS; or retain the offending pair/slot triple and the diamond. All failure cases above use at most nine sites, constructible by dense scans/BFS in O(n²). Find the minimal forbidden card inside this nine-site witness by constant-size deletion enumeration, and identify its least mask. This outputs a literal induced copy of one of the twelve basis boards, not an unexplained failed Boolean test.

If accepted, use the witnessing switch and its k ordered SCCs. Place them at folded coordinates j/(2k) for j=0,...,k-1, with hemisphere bits given by the switch; assign tie labels from original transitive orders within each block. Rotate a source of any original tied block to phase zero and choose it as the stationary observer if desired. The phases all have denominator 2k. Let M be the largest multiplicity of any phase among the n sites. Pick distinct nonnegative integer speeds in each phase residue class mod 2k using successive multiples (only the observer gets speed zero). This uses time 1/(2k), and maximum speed strictly below 2kM <= (n+1)^2/2, since there are k nonempty folded blocks and M+k-1<=n. Divide all speeds by their gcd and multiply time by that gcd (reduce modulo one), so the speed bank can be primitive without increasing the bound. For the all-zero single observer case no division is needed; n>=2 has at least one positive speed. This is an explicit freely chosen speed/time certificate, not a claim about a prescribed speed tuple or fixed tie order.

## Replay

Pair table (independent JS translation):

```js
const V=[];function ty(v,i){let b=Array.from({length:4},(_,j)=>v>>j&1),p=[b[0],b[i%3+1],b[(i+1)%3+1]].join("");return [["010","101"].includes(p)?4:["000","001","011","111"].includes(p)?p.split("1").length-1:5,b[i],b[0]]}
function pair(x,y,e,i){let [a,r,u]=ty(x,i),[b,s,v]=ty(y,i);if(Math.max(a,b)===5)return false;if(a===4&&b===4)return true;if(a===4)return e!== (u^s);if(b===4)return e===(v^r);return a===b||e=== +(a>b)}
for(let v=0;v<16;v++)if([1,2,3].every(i=>ty(v,i)[0]!==5))V.push(v);let H={};for(let x of V)for(let y of V)for(let e of [0,1]){let k=[1,2,3].filter(i=>!pair(x,y,e,i)).join("");H[k]=(H[k]||0)+1}console.log(V,H)
```

Canonical valid-parent census:

```js


const popT=new Uint8Array(512);for(let i=1;i<512;i++)popT[i]=popT[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[popT[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+popT[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=popT[b],ok=true;for(let i=0;i<n-1;i++)if(popT[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}


const bit=(i)=>1<<i, pop=x=>{let k=0;while(x){x&=x-1;k++}return k}, at=x=>31-Math.clz32(x&-x);
function arr(mask,A){let x=[];for(let i=0;i<A.length;i++)if(mask&bit(i))x.push(i);return x}
function rows(n,m){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if((m>>k)&1)A[i]|=bit(j);else A[j]|=bit(i);return A}
function switchT(A,s){let full=(1<<A.length)-1;return A.map((a,i)=>a^((s&bit(i))?full^s:s))}
function scc(A,S){let R=A.map((x,i)=>(x|bit(i))&S),ids=arr(S,A);for(let k of ids)for(let i of ids)if(R[i]&bit(k))R[i]|=R[k];let C=[];for(let i of ids)if(S&bit(i)){let M=0;for(let j of ids)if((R[i]&bit(j))&&(R[j]&bit(i)))M|=bit(j);S^=M;C.push(M)}return C.sort((x,y)=>A[at(x)]&y?-1:1)}
function trans(A,S){let used=0;for(let i of arr(S,A)){let b=bit(pop(A[i]&S));if(used&b)return false;used|=b}return true}
function brute(A){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++)if(scc(switchT(A,s),F).every(x=>trans(A,x)))return true;return false}
function moduleHull(A,S,i,j){let M=bit(i)|bit(j),old=0;while(old!==M){old=M;for(let v of arr(S^M,A)){let k=A[v]&M;if(k&&k!==M)M|=bit(v)}}return M}
function mods(A,S){if(!S)return [0];if(pop(S)===1)return [S];let C=scc(A,S);if(C.length>1){let out=C.flatMap(c=>mods(A,c));for(let i=0;i<C.length;i++){let m=C[i];for(let j=i+1;j<C.length;j++){m|=C[j];out.push(m)}}return out}
let ids=arr(S,A),roots=ids.slice();function find(i){while(roots[i]!==i)i=roots[i];return i}
// DSU on positions, not vertex names
roots=ids.map((_,i)=>i);for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)if(moduleHull(A,S,ids[a],ids[b])!==S)roots[find(a)]=find(b);
let D=new Map();for(let a=0;a<ids.length;a++){let r=find(a);D.set(r,(D.get(r)||0)|bit(ids[a]))}
if(D.size===1)throw Error("strong decomposition failed");
return [S,...[...D.values()].flatMap(c=>mods(A,c))];
}
function rooted(A,r){let F=(1<<A.length)-1,S=F^bit(r),U=switchT(A,S^A[r]);let M=mods(U,S);return [0,...M].some(x=>trans(A,F^x)&&scc(U,x).every(c=>trans(A,c)))}
function bruteMods(A,S){let M=[];for(let x=S;;x=(x-1)&S){if(x&&arr(S^x,A).every(v=>!(A[v]&x)||(A[v]&x)===x))M.push(x);if(!x)break}return M.sort((a,b)=>a-b)}
function perms(n){let p=[];function f(x,used){if(x.length===n){p.push(x);return}for(let i=0;i<n;i++)if(!(used&bit(i)))f([...x,i],used|bit(i))}f([],0);return p}
function orbitReps(n){let N=1<<(n*(n-1)/2),seen=new Uint8Array(N),ret=[],P=perms(n);for(let m=0;m<N;m++)if(!seen[m]){ret.push(m);let A=rows(n,m);for(let p of P){let v=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]&bit(p[j]))v|=bit(k);seen[v]=1}}return ret}

function maxgood(A,U,S,a){let M=bit(a);for(let b of arr(S,U))if(b!==a){let H=moduleHull(U,S,a,b);if(scc(U,H).every(c=>trans(A,c)))M|=H}return M}
function triangle(A,F){for(let a of arr(F,A))for(let b of arr(A[a]&F,A))for(let c of arr(A[b]&F,A))if(A[c]&bit(a))return [a,b,c];return null}
function twoPort(A){let F=(1<<A.length)-1,t=triangle(A,F);if(!t)return true;let [r,a,b]=t,S=F^bit(r),U=switchT(A,S^A[r]);return [a,b].some(v=>trans(A,F^maxgood(A,U,S,v)))}

function remove(A,r){let B=Array(A.length-1).fill(0),ids=arr(((1<<A.length)-1)^bit(r),A);for(let i=0;i<ids.length;i++)for(let j=0;j<ids.length;j++)if(A[ids[i]]&bit(ids[j]))B[i]|=bit(j);return B}
function lexMask(A,p){let k=0,m=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++,k++)if(A[p[i]]&bit(p[j]))m|=bit(k);return m}
let valid=[0],out=[];for(let n=2;n<=9;n++){
let next=new Set();for(let k of valid){let A=decode(k,n-1);for(let b=0;b<1<<(n-1);b++){let B=[...A,b];for(let i=0;i<n-1;i++)if(!(b&bit(i)))B[i]|=bit(n-1);next.add(canon(B,n))}}
let yes=[],bad=[],min=[],p=n<=7?perms(n):null;for(let k of next){let A=decode(k,n);if(twoPort(A)){yes.push(k);continue;}bad.push(k);if(arr((1<<n)-1,A).every(r=>twoPort(remove(A,r)))){if(!p)throw Error("unexpected minimal"+n);min.push(Math.min(...p.map(a=>lexMask(A,a))))}}
valid=yes;out.push({n,candidates:next.size,valid:yes.length,bad:bad.length,min:min.sort((a,b)=>a-b)});}
console.log(JSON.stringify(out));
```

## Cross-topic roots

* [Minimal proper coset cover and finite kernel](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): failure extraction from a finite cover, not merely cardinality.
* [Module-tree triangle-deck shuffles](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md): marked contact at a pinned quotient arc.
* [Positive-fiber rounding](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/positive-fiber-four-vertex-rounding.md): retain named witnesses under restriction rather than relying on aggregate densities.
