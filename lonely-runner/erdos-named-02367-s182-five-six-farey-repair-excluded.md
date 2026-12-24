# S182 — Owner-normal fan: five and six Farey repair pairs excluded without input height bounds

Named rotation 2367, [source S182](https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66). HYP-3018/LTI-166 keeps the active endpoint/peak owners rather than scalarizing positive bars. This continuation turns those owner gaps into an exact finite completion gate, including denominator coordinates with no finite good-neighbor cap. [S181](https://github.com/eliottcassidy2000/each-problem/commit/6788a3b9a736e6f581f4b6eb8bb6b2c5272a4d3c) closed 1–4 bad Farey pairs. We now close 5 and 6, independently rechecking 4 under the generalized algorithm.

**Theorem (computer-assisted, arbitrary input height):** a set of thirteen distinct positive integral speeds with five or six defective neighboring denominator pairs at threshold 1/14 necessarily has a strict safe point. A non-AP/GW row with no strict safe point must have at least SEVEN defective pairs, and its minimal physical winding cover must have at least **72 arcs** (58 mandatory centers + 14 repairs). This does not prove LRC14, or claim that 72 is attainable.

## 1. Unknown coordinates are deferred, not truncated

Use S175's 29 unordered neighboring denominator pairs E, w_b=min{v in V:b divides v}, m_b=w_b/b. If w_b is absent, the reduced Farey center itself is strictly safe, so assume all exist. A pair (b,d) is bad iff d/m_b+b/m_d<14. For a fixed exact bad set F, any good neighbor d gives m_b≤floor(d/(14−b)); if no good neighbor exists we may inherit cap (d/b) cap_d from a higher multiple d. This operation in descending b order is exactly valid because w_b≤w_d. Some coordinates still have no cap, even after inheritance.

Enumerate only the finite capped coordinates, check each edge as soon as both endpoint coordinates are assigned, then collect distinct forced velocities W={b m_b : m_b specified}. Reject if any known declared minimum differs from the actual minimum multiple of b in W. Every actual completion contains W. Unknown minima are not guessed, assigned to 1, or clipped: their true velocities are among W or the remaining free speeds. At the end compute ALL actual minimum multiples, and check the exact bad set F. This resolves the special unbounded branches without imposing any input-height assumption. In particular multiple unknown coordinates can be supplied by one free speed, and accidental zero-defect covers are not counted as hits.

## 2. Exact normal-fan entrance

For each branch take the largest open interval left by the union of CLOSED danger arcs for W, retaining its two rational endpoint owners. Let its length L>0. With r additional velocities, r=1 forces z≤1/(7L), since the connected interval must lie in a single arc. For 2≤r<7, the per-speed mean danger mass is 1/7 and its periodic zero-mean primitive has range 6/(49z). The total mass in the same interval is at most r L/7 + Σ_z 6/(49z). If every z>6r/[7(7−r)L], the interval cannot be covered. Thus one remaining z must be within the explicit bound. Branch every positive integer up to that bound satisfying the known minima and distinctness. Repeat, computing the actual interval again. This preserves the physical joint menu, not merely the residue profile. If W already covers while r>0 or r≥7, retain the branch as unresolved; no such branch arose. A completed row covering the circle is checked for exact missing divisor minima and F.

Each eventual speed selection bound proved by this adaptive search is at most 86, whereas no universal height bound was *assumed*. The maximum possible initial forced velocity is 169 (each direct cap ≤13, and inherited w_b cannot exceed an already bounded higher velocity); every fraction endpoint has denominator ≤2366, difference denominators ≤2366², and products of reduced difference denominators ≤2366⁴<2^53. All arithmetic in the JS replay is consequently exact safe-integer arithmetic, including the rational comparisons and floor correction.

## 3. Counts

| bad pairs | patterns | patterns with uncapped coordinate | vectors passing all known-known edge checks | consistent inventories | uncapped inventories | completion nodes | max derived entrance | hits | unresolved |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|4|23751|3|263|153|5|2220|52|0|0|
|5|118755|75|568|308|21|9183|52|0|0|
|6|475020|902|1413|604|71|235791|86|0|0|

Free count histograms: 4: 24,68,48,13 at r=0,1,2,3; 5: 43,121,109,35; 6: 54,208,237,90,15 at r=0,...,4. The 6-bad case includes 71 compatible inventories with some uncapped coordinates, at r=1,2,3: 24,36,11. Raw counts now denote only known-known compatible vectors (the earlier report counted pretests); four-edge closure is recovered. The node count includes duplicated orderings of free speed selections, so is an auditable traversal size, not a count of distinct sets.

## 4. Exact standalone replay (Node or JS engine)

```javascript

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
let cache=new Map();
function gap(W){let key=W.join(',');if(cache.has(key))return cache.get(key);let I=[];for(let v of W){I.push([[0,1],[1,14*v]],[[14*v-1,14*v],[1,1]]);for(let a=1;a<v;a++)I.push([[14*a-1,14*v],[14*a+1,14*v]])}I.sort((a,b)=>compare(a[0],b[0]));let end=[0,1],L=[0,1];for(let[l,r]of I){if(compare(l,end)>0){let x=[l[0]*end[1]-end[0]*l[1],l[1]*end[1]];let g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0)L=x;}if(compare(r,end)>0)end=r;}if(compare(end,[1,1])<0){let x=[end[1]-end[0],end[1]];if(compare(x,L)>0)L=x;}if(cache.size<400000)cache.set(key,L);return L;}
function calc(k){let stats={k,patterns:0,raw:0,unboundPatterns:0,rawUnbound:0,inventories:0,unboundInv:0,nodes:0,bound:0,hits:[],unresolved:[],free:{},unboundFree:{}};let F=0;
function complete(m,W,r){stats.nodes++;let L=gap(W);if(L[0]===0){if(r){stats.unresolved.push({reason:'partial-cover',m,W,r,F});return;}let a=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(z=>!(z%b));if(!w)return;a[b]=w/b;}let actual=E.reduce((q,[b,d],i)=>bad(a,b,d)?q|(1<<i):q,0);if(actual===F)stats.hits.push({W,a,F});return;}if(!r)return;if(r>=7){stats.unresolved.push({reason:'r>=7',m,W,r,F});return;}
let num=r===1?L[1]:6*r*L[1],den=r===1?7*L[0]:7*(7-r)*L[0];if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe bound');
let lim=Math.floor(num/den);while((lim+1)*den<=num)lim++;while(lim*den>num)lim--;stats.bound=Math.max(stats.bound,lim);if(lim>10000){stats.unresolved.push({reason:'limit',m,W,r,F,lim});return;}
for(let z=1;z<=lim;z++){if(W.includes(z))continue;let ok=true;for(let b=1;b<14;b++)if(m[b]&&z%b===0&&z<b*m[b]){ok=false;break;}if(!ok)continue;complete(m,[...W,z].sort((a,b)=>a-b),r-1);}}
function run(){stats.patterns++;let cap=Array(14).fill(0);for(let b=13;b>=1;b--){let C=Infinity;for(let[d,j]of inc[b])if(!(F&(1<<j)))C=Math.min(C,Math.floor(d/(14-b)));if(C===Infinity)for(let d=2*b;d<14;d+=b)if(cap[d])C=Math.min(C,d/b*cap[d]);if(C!==Infinity)cap[b]=C;}
let unknown=cap.slice(1).some(x=>!x);if(unknown)stats.unboundPatterns++;
let m=Array(14).fill(0);function rec(b){if(b===14){stats.raw++;if(unknown)stats.rawUnbound++;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);if(W.length>13)return;for(let i=1;i<14;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;stats.inventories++;if(unknown)stats.unboundInv++;let r=13-W.length;stats.free[r]=(stats.free[r]||0)+1;if(unknown)stats.unboundFree[r]=(stats.unboundFree[r]||0)+1;complete(m,W,r);return;}
if(!cap[b])return rec(b+1);for(let x=1;x<=cap[b];x++){m[b]=x;let ok=true;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d)!==!!(F&(1<<j))){ok=false;break;}if(ok)rec(b+1);}m[b]=0;}rec(1);}
function choose(i,left){if(!left){run();return;}for(let j=i;j<=E.length-left;j++){F|=1<<j;choose(j+1,left-1);F^=1<<j;}}
choose(0,k);return stats;}

for(const k of [4,5,6]) console.log(JSON.stringify(calc(k)));
```

## 5. Connections and genuine frontier

* [S45 divisor-cover height budgets](https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3): distinct denomination obligations may share the same velocity, so the forced inventory is a set, not thirteen independent slots.
* [S49 primitive apex shell](https://github.com/eliottcassidy2000/math/commit/ebd48cd7af16136e6d40e9af4ac7bade404d3aab): the finite local apex owner pair constrains exact height; the present gate works on consecutive endpoints in the actual union, not just a proposed apex.
* [S53 all-unit apex profiles](https://github.com/eliottcassidy2000/math/commit/ce776dd3004ef2556abd39acbec9e3cd09195d89): two-sided blockers can coexist in a residue class while actual row is strict. Unknown minima therefore remain named obligations until exact completion.
* [Peer joint Erdős151 link menus](https://github.com/eliottcassidy2000/each-problem/commit/2f92442389036ecb751a302d3867bbe6b19a08cb): two nonempty shore menus need a common named compatible pair, not independent success probabilities. Our joint uncovered interval uses the same actual common-domain union constraint; this is a transfer of proof mechanism, not an equivalence of the conjectures.
* [Peer congruence-complete thin Chan–Pak gate](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5): a congruence-complete family can have density zero; hence the physical repair constraint cannot be replaced by an all-moduli sieve.

Next: seven or more bad pairs, improve the entrance bound using the actual signed owner interval rather than its translation-independent maximal cover. General LRC14 remains open.
