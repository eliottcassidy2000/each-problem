# Row-238 marked cone: exact Cartesian menu compiler
2027-01-01, Cauchy. Local finite result, not global prime-tape theorem.

The actual 239-gap cone from prime 191909059 to 191913647 is the marked cone where the earlier omit-17 guard failed. Retain the omit-13 wheel {3,5,7,11,17,23}. Independently generate all primes between the two endpoints by trial division. Let p_i denote this list, g_i=(p_(i+1)-p_i)/2. A menu move (i,q) sets p_i -> p_i+4q, leaving the endpoints fixed. The 28 individually admissible marked moves are:

(9,1), (19,1), (36,-2), (65,1), (67,-4), (67,-3), (67,2), (83,-1), (83,5), (83,6), (90,1), (94,1), (100,1), (109,-2), (109,1), (130,1), (147,3), (153,2), (157,1), (180,-2), (184,1), (186,1), (187,-1), (215,2), (223,-1), (237,-3), (237,-1), (237,2).

At each of the 21 distinct owners allow either zero or one listed move; all other owners are fixed. There are 25165824 independent choices. Some combinations need not satisfy the joint original bin guards: the following result holds even for this larger Cartesian product. It does NOT include arbitrary coordinated moves that were not individually admissible.

**Theorem (finite exact compiler).** Every choice in that entire product has row-238 apex zero. In fact the pruned truth-table recurrence uses at most four live owners and 16 entries at any single gate, and all gates are constant on rows 235–238.

Proof and independently reproducible algorithm: use the variable q_i with its finite menu at each moving endpoint. Each bottom value uses at most the neighboring two variables and is exactly g_i+2(q_(i+1)-q_i). At subsequent rows form the truth table on the union of the two parent supports, using absolute difference. Remove a variable whenever all its rows give identical values for all choices of the other variables. This is exact pointwise induction, no independence approximation and no truncation. Thus the following executable JS (Node or browser) computes the final function, not just sampled apices.
```js
const moves=[[9,1],[19,1],[36,-2],[65,1],[67,-4],[67,-3],[67,2],[83,-1],[83,5],[83,6],[90,1],[94,1],[100,1],[109,-2],[109,1],[130,1],[147,3],[153,2],[157,1],[180,-2],[184,1],[186,1],[187,-1],[215,2],[223,-1],[237,-3],[237,-1],[237,2]];
const a=191909059,b=191913647;
function prime(x){if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true}
const p=[];for(let x=a;x<=b;x++)if(prime(x))p.push(x);
if(p.length!==240)throw Error("prime endpoints");
const M=new Map();for(const [i,q] of moves){if(!M.has(i))M.set(i,[0]);M.get(i).push(q)}
const count=S=>S.reduce((a,i)=>a*M.get(i).length,1);
function assignment(S,h){const A=new Map();for(const i of S){const q=M.get(i);A.set(i,q[h%q.length]);h=Math.floor(h/q.length)}return A}
function table(S,g){return {S,V:Array.from({length:count(S)},(_,h)=>g(assignment(S,h)))}}
function at(T,A){let idx=0,stride=1;for(const i of T.S){idx+=stride*M.get(i).indexOf(A.get(i));stride*=M.get(i).length}return T.V[idx]}
function minimize(T){
 for(const i of [...T.S].reverse()){
  const S=T.S.filter(j=>j!==i);
  const R=table(S,A=>{A.set(i,M.get(i)[0]);return at(T,A)});
  if(T.V.every((v,h)=>{const A=assignment(T.S,h);return v===at(R,A)}))T=R;
 }return T
}
let R=p.slice(1).map((x,i)=>minimize(table([i,i+1].filter(j=>M.has(j)),A=>(x-p[i])/2+2*((A.get(i+1)||0)-(A.get(i)||0)))));
let maxOwners=0,maxEntries=0;
for(let r=1;r<=238;r++){
 R=R.slice(1).map((B,i)=>{const A=R[i],S=[...new Set([...A.S,...B.S])].sort((a,b)=>a-b);
 maxOwners=Math.max(maxOwners,S.length);maxEntries=Math.max(maxEntries,count(S));
 return minimize(table(S,T=>Math.abs(at(A,T)-at(B,T))))});
 if(r>=235&&R.some(T=>T.S.length))throw Error("not constant");
}
console.log({maxOwners,maxEntries,apex:R[0]});
```
Independent exact run: 35,284 union-table evaluations including initialization, maximal union 4, maximal table 16, apex {S:[], V:[0]}. The direct literal degree-2 and degree-3 mixed finite differences give a more refined check: among 367 legally jointly movable distinct-owner pairs, 17 new mixed interactions occur and all vanish after row 95. Among 2,996 legal triples, just two have nonzero cubic interaction: (147,+3),(153,+2),(157,+1), rows 10–23, max absolute 6; and (180,-2),(184,+1),(187,-1), rows 17–28, max absolute 4. All 28 individual moves vanish after row 234. Pair birth/last histogram: {"11,23":1,"3,33":2,"5,43":1,"8,13":1,"3,7":1,"6,6":1,"9,22":1,"10,23":1,"6,63":1,"4,24":1,"4,28":1,"17,28":1,"1,3":1,"17,17":1,"22,95":1,"17,25":1}. This is the independent local interaction diagnostic; the full Cartesian table proof uses no degree truncation.

The method complements the actual local full-cone check of Ramanujan and Euler's longer-tape small-displacement audit. Unlike a first-order adjoint bound it retains arbitrary simultaneous contacts *within the named menu*. It neither replaces the global omit-13 scan nor certifies cones absent from the physical tape. A general width bound on a moving box with conditionally admissible menus would be needed to scale it without enumerating the full set of guards.

Archive connections: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) (exact extinction), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) (literal neighboring supports), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (collapse by equality, not approximate spread).
