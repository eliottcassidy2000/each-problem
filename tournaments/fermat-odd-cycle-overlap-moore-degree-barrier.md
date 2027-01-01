# The sharp Moore-like degree barrier of actual odd-cycle overlap graphs

Jan 1, 2027. An exact structural restriction on count-realizing tournament constructors. Source for the odd-cycle formula: [master cycle-packing reflection](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-master-cycle-packing-polynomial.md) and [THM-4940](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md), which also credits Moon's minimum cycle counts. The structural degree bound below is an application of those known counts plus a direct proof. Do not interpret it as an assertion about the Moore graph existence problem.

Let Omega(T) have one vertex for EVERY actual directed simple odd cycle of length >=3, and join two such vertices iff their cycles have a common vertex. This is the conflict graph, not the complementary disjointness graph. The odd-cycle formula gives H(T)=I(Omega(T),2); vertices of the tournament not used by a chosen disjoint cycle are singletons. All cycles lie in strongly connected components (SCCs), and Omega is the disjoint union of the conflict graphs of the nontrivial SCCs.

## 1. Every strong block has a universal odd cycle

For a strong tournament of order s>=3, choose an odd cycle of length s (s odd) or s-1 (s even). Such a cycle meets every odd cycle, because its complement has at most one vertex. Thus its vertex is universal in Omega. In particular Omega of a strong tournament is connected with diameter <=2 and
    Delta(Omega) = number of odd cycles - 1.
Consequently each nonempty component of the *full* odd-cycle conflict graph is connected with a universal vertex. Neither a connected 5-cycle nor the Petersen graph can occur as that full conflict graph (they have no universal vertex). They may occur as induced portions of a larger graph, which is a different assertion.

For completeness, the pancyclic fact and lower counts used here have short elementary proofs. For a specified marked vertex v in a strong tournament, some directed triangle contains v: if every inneighbor beats every outneighbor, v and its outneighbors cannot reach the inneighbors. Given a directed k-cycle containing v, k<s, if a vertex outside the cycle has mixed contacts, insert it at a consecutive in/out switch. Otherwise all outside vertices either beat all cycle vertices or lose to all cycle vertices. Strength forces both types and an arc b->a from the dominated type to the dominating type; otherwise there is no directed exit from the cycle towards the dominating type (or no incoming path from the dominated type). Replace any section u->w->z with w!=v by u->b->a->z. This grows the cycle by one while keeping v, proving vertex-pancyclicity. A strong tournament therefore has a strong induced subtournament of order s-1 (take the vertex set of an (s-1)-cycle). Induct on s to obtain at least s-l+1 directed l-cycles, for each l>=3: the smaller strong board contains at least s-l cycles and the added vertex lies on another l-cycle. The starting s=l case is the Hamilton cycle.

Summing only odd lengths yields exactly the lower bound
    number of odd cycles >= floor((s-1)^2/4).
Hence
    Delta(Omega) >= floor((s-1)^2/4) - 1.

It is sharp at every s, not only asymptotic. On labels 0,...,s-1 orient i->i+1 and all nonconsecutive arcs downward. This strong tournament has a directed Hamilton cycle, and its simple directed cycles are precisely consecutive intervals of length >=3: start a cycle at its minimum label; before the first downward jump every ascent has step one, and that jump must close at the minimum or repeat a visited vertex. Thus there are precisely s-l+1 cycles of length l. The sharp degree follows.

## 2. The 2-to-3 switch is actual, but not productive enough

The minimal possible overlap degrees at strong orders 3,4,5,6,7,8 are 0,1,3,5,8,11. Thus a maximum overlap-degree budget of two allows only singleton, 3- and 4-vertex SCCs (H=1,3,5). At budget three a strong five-site block is allowed, necessarily with exactly four odd cycles. All pairs then intersect because the block has five sites. Its conflict graph is K4 and H=1+2*4=9. Therefore for any tournament of maximum full odd-cycle overlap degree <=2 OR <=3 the complete achievable H-set is exactly
    {3^a 5^b : a,b nonnegative integers}.
The degree-three transition introduces a new physical block but NO new prime generator. Moore's degree-two pentagon and degree-three Petersen geometry cannot be directly realized as connected entire conflict graphs: the new degree-three component here is K4, not Petersen. The complementary disjointness graph is also not the same carrier: it is the complete join of SCC-internal compatibility graphs, each with an isolated vertex from a universal odd cycle.

More generally, if the entire conflict graph has maximum degree at most a fixed D, then each strong SCC has at most 2 sqrt(D+1)+2 vertices (from the exact inequality above). There is a finite library of SCCs, hence a finitely generated multiplicative monoid of H-counts by the ordered-join law. No fixed overlap-degree cap can realize every permitted prime. If a prime P is realized, exactly one nontrivial SCC contributes it, and if s is its order then P<=s!, so necessarily
    Delta(Omega) >= (1/4+o(1))(log P/log log P)^2  as P->infinity.
This does NOT say that allowing increasing degree proves Chan–Pak.

## 3. A positive additive register, and the obstacle to a +2 constructor

In a strong block of order s, every odd cycle of length >=s-2 is universal in Omega. Let U contain those cycles, and let Omega_short be the induced graph on the remaining cycles. Then
    H(T)=I(Omega_short,2)+2|U|.
This exact additive reservoir follows because any independent set using a universal cycle consists solely of it. For s odd >=5, count lower bounds give at least 1+3=4 such cycles; for s even >=4, at least 2. The additive formula is NOT a construction: deleting a cycle occurrence from the conflict graph is not necessarily an allowed tournament operation.

The marked physical apex decomposition is
    H(T)=H(T-v)+2 sum_(odd cycles C containing v) H(T-V(C)).
Partition packings according to whether they contain an odd cycle through v (at most one). Since every complement has at least one Hamilton path (empty counted as one), every summand is positive. When T is strong, vertex-pancyclicity forces at least floor((s-1)/2) odd cycles through v, giving
    H(T)-H(T-v) >= 2 floor((s-1)/2).
Thus for strong output order >=5, adding an apex while retaining all old arcs cannot provide a unit +2 gate. A Chan–Pak constructor must use a more elaborate edit, substitution or cycle-overlap change to isolate this additive reservoir. The precise positive target is to add a controlled number of universal odd cycles while preserving the nonuniversal induced conflict register, not just to prescribe a sparse shadow of the graph.

The sharp interval family above supplies a real positive recurrence (known elsewhere as the ribbon tribonacci). Partition by whether the last site is unused or included in an odd interval of length l:
    h_s=h_(s-1)+2 sum_(odd l=3..s) h_(s-l), h_0=h_1=h_2=1.
This reduces to h_s=h_(s-1)+h_(s-2)+h_(s-3) for s>=3. It realizes 3,5,9,17,31,... at minimum possible conflict degree for each strong order; it is not an inverse for every odd integer.

## 4. Exact replay

Enumerate all labelled tournaments of orders 3..6 (22,890 strong boards). Verify universal-cycle existence, the exact minimum odd-cycle counts, and H=3,5,9 on the blocks satisfying degree <=3, by independent permutation count.

```js
function perms(n){let out=[];function rec(a,S){if(a.length===n){out.push([...a]);return}for(let i=0;i<n;i++)if(!(S>>i&1))rec([...a,i],S|1<<i)}rec([],0);return out}
let tab=[],checked=0;for(let n=3;n<=6;n++){const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const p=perms(n),cycles=[];for(let S=1;S<1<<n;S++){const V=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);if(V.length<3||V.length%2===0)continue;for(let r of perms(V.length-1)){cycles.push([S,[V[0],...r.map(i=>V[i+1])]])}}
let strong=0,mins=Infinity,deg3=new Set();for(let t=0;t<2**E.length;t++){let A=Array(n).fill(0);for(let k=0;k<E.length;k++){let [i,j]=E[k];if(t>>k&1)A[i]|=1<<j;else A[j]|=1<<i}let strongQ=true;for(let i=0;i<n;i++){let seen=1<<i;for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(seen>>j&1)seen|=A[j];if(seen!==(1<<n)-1){strongQ=false;break}}if(!strongQ)continue;strong++;checked++;let cs=cycles.filter(([,v])=>v.every((x,i)=>A[x]>>v[(i+1)%v.length]&1));let u=cs.some(([s])=>cs.every(([t])=>s&t));if(!u)throw Error("universal");mins=Math.min(mins,cs.length);if(cs.length<=4){let H=p.filter(v=>v.slice(1).every((x,k)=>A[v[k]]>>x&1)).length;deg3.add(H);if(H!==1+2*cs.length)throw Error("pack")}}
if(mins!==Math.floor((n-1)**2/4))throw Error("min");tab.push({n,strong,minOdd:mins,H_degree3:[...deg3]})}
console.log({checked,tab})
```

Additional archive lenses: [ribbon packing bases and rank-drop at two](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-4952-ribbon-odd-cycle-packing-polynomial-is-finite-state-base-2-is-the-unique-positive-rank-drop-x-bonacci-tower-base-3-ribbon-words-miss-exactly-10-and-31-and-64-has-no-strong-realiser.md), [all-base carry obstructions](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md), [Hadamard's disjoint-partner interlacing threshold](https://github.com/eliottcassidy2000/each-problem/commit/9d25bf7290098fb98fe40d908d22276a93fff39d). 
