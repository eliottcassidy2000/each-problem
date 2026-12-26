# Nine matching menus: the exact six-expensive-pair chart does not lift

Work in the literal 12-site nine-menu chart with distinct named balanced cuts and mutually edge-disjoint three-edge matchings. Call a pair **cheap** if it has at most one common failed cut, and **expensive** otherwise. For distinct names, overlap two is impossible. The [preceding six-pair bound](https://github.com/eliottcassidy2000/each-problem/commit/4300340196749a05c6fe449947bccb073c143444) excludes at most five expensive pairs under the 36 physical repeat budget. The [clean-five proof](https://github.com/eliottcassidy2000/each-problem/commit/34b0198796d57a12e1f8e4fd6f398bd3f79b9811) together with [the singleton-five exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798282527806919) shows that under this budget, the expensive graph D has independence number at most four. We use that sharper independently posted reduction to eliminate exactly six expensive pairs.

## Unique abstract equality chart

If D has six edges, a random vertex order produces an independent set of local minima of expected size sum_v 1/(1+d_v). For nine degrees summing to twelve, convexity (move one degree unit from a larger degree to a smaller degree when they differ by at least two) gives minimum 6/2+3/3=4. Thus with alpha at most four the degrees are six ones and three twos, and every local-minimum set has size exactly four. An induced P3 would make the size variable: put those three vertices first, order center-first versus both ends first, and fix the rest of the order. The local-minimum status outside the three is unchanged, and the three contribute one versus two. Therefore D has no induced P3, so its components are cliques. With these degrees it is exactly K3+3K2.

## Literal lift and outcome

Fix a matching in the K3 at the root. Select one matching from each of the three K2 components; each is cheap to the root, and the selections are mutually cheap. One of the three selections can be normalized to a representative of the three orbits of the root stabilizer (alternating P7, or P6+P2 with one of the two roles assigned to the root). This is exhaustive since the union graph has the remaining sites isolated in each orbit and color-preserving isomorphisms preserve the fixed root matching.

For each selected triple, find three replacements, each expensive to its own mate but cheap to the other two selections, root, and other replacements. There are 2,708 rooted selected triples after the pin; the exact recursion counts 5,222, 559, 128 after one, two, three replacements. For every one of these 128 partial configurations, test *one* more matching expensive to the root, cheap to all six nonroot menus and with no shared physical edges or named cut. **Not one candidate exists.** It is unnecessary to add the last K3 menu.

Thus within this 36-repeat nine-matching chart at least **seven expensive pairs** are necessary. This is not a bound of 21 literal repeat units and not a proof of general rank25 or Erdős #151.

~~~js
function cheap(){
let n=12,fix=[[0,1],[2,3],[4,5]], M=[],cand=[];
function pair(a,b){return a<b?1n<<BigInt(a*12+b):1n<<BigInt(b*12+a)}
function make(e){let S=0,E=0n,adj=new Int16Array(12);for(let [a,b]of e){S|=1<<a|1<<b;E|=pair(a,b);adj[a]|=1<<b;adj[b]|=1<<a}return {S,E,adj,e:e.slice()}}
function pc(b){let n=0;for(;b;b&=b-1)n++;return n}
function connects(a,b,mask){let c=mask&-mask,old=0;while(old!==c){old=c;for(let v=0;v<12;v++)if(c>>v&1)c|=(a.adj[v]|b.adj[v])&mask}return c===mask}
function w(a,b){if(a.E&b.E)return -1;let r=pc(a.S&b.S);if(r===5)return connects(a,b,a.S|b.S)?0:-1;if(r===4){for(const [h,g] of [[a,b],[b,a]]){let d=g.S&~h.S;const i=31-Math.clz32(d&-d),j=31-Math.clz32(d^(d&-d));if(g.adj[i]>>j&1&&connects(a,b,h.S))return 1;} }return -1}
function rec(free){if(M.length===3){let o=make(M);if(w(root,o)>=0)cand.push(o);return}if(free.length<2*(3-M.length))return;const [a,...tail]=free;rec(tail);for(let i=0;i<tail.length;i++){M.push([a,tail[i]]);rec(tail.filter((_,j)=>i!==j));M.pop()}}
let root=make(fix);rec(Array.from({length:n},(_,i)=>i));
let A=Array.from({length:cand.length},()=>new Set());for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++)if(w(cand[i],cand[j])>=0){A[i].add(j);A[j].add(i)}

function proper(a,b){return !(a.E&b.E)&&a.S!==b.S&&(a.S^b.S)!==4095}
function okHeavy(i,j){return w(cand[i],cand[j])<0&&proper(cand[i],cand[j])}

let counts={fourPairs:[0,0,0,0,0],P4:[0,0,0,0,0],P3:[0,0,0,0,0],triangle:[0,0,0,0,0]},sol={fourPairs:0,P4:0,P3:0,triangle:0},universalCandidates=[];
function visit(B,sets,heavy,kind,extra){let chosen=[];function dfs(k){counts[kind][k]++;if(k===sets.length){if(!extra||extra(chosen))sol[kind]++;return}for(let j of sets[k]){if(chosen.every((i,t)=>heavy(t,k)?okHeavy(i,j):A[i].has(j))){chosen.push(j);dfs(k+1);chosen.pop()}}}
dfs(0);}
const roots=[0,1,2].map(t=>cand.findIndex(v=>{let weight=w(root,v);if(t===0)return weight===0;if(weight!==1)return false;let d=v.S&~root.S,j=31-Math.clz32(d&-d),k=31-Math.clz32(d^(d&-d));return (!!(v.adj[j]>>k&1))===(t===1)}));
function opts(base,i){let others=base.filter((_,k)=>k!==i);return [...A[others[0]]].filter(y=>okHeavy(base[i],y)&&others.slice(1).every(j=>A[j].has(y)));}
let permFree=Array.from({length:n},(_,i)=>i);
function allOthers(F){if(M.length===3){universalCandidates.push(make(M));return}if(F.length<2*(3-M.length))return;let [a,...T]=F;allOthers(T);for(let i=0;i<T.length;i++){M.push([a,T[i]]);allOthers(T.filter((_,j)=>j!==i));M.pop()}}
allOthers(permFree);

let steps=[0,0,0,0,0,0],found=null;
function six(B){steps[0]++;let O=B.map((_,i)=>opts(B,i)).sort((a,b)=>a.length-b.length);let Q=[];
function rec(k){if(found)return;steps[k+1]++;if(k===3){
  const U=[...B,...Q].map(i=>cand[i]);const bank=universalCandidates.filter(v=>proper(v,root)&&w(v,root)<0&&U.every(u=>w(v,u)>=0));steps[5]+=bank.length;
  for(let i=0;i<bank.length;i++)for(let j=i+1;j<bank.length;j++)if(proper(bank[i],bank[j])&&w(bank[i],bank[j])<0){found=[root,...U,bank[i],bank[j]].map(v=>v.e);return;}return;
}for(let i of O[k])if(Q.every(j=>A[j].has(i))){Q.push(i);rec(k+1);Q.pop();}}
rec(0);}
for(const x of roots){const P=[...A[x]].sort((a,b)=>a-b);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(A[P[i]].has(P[j]))six([x,P[i],P[j]]);}
return {steps,found};}

console.log(cheap());
~~~
