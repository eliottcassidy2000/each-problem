# S129: wall recognition without an exponential switch bank; exact scope of the Jacobsthal path

Source: [mac-mini 2026-07-20 S129](https://github.com/eliottcassidy2000/math/commit/b71dd99aa1008168aa26b34c419cb20d0434a004), actual session, THM-1415 addendum, THM-1425, scripts and results. Its affine orientation cocycle kills the proposed linear invariant; the oriented two-graph retains the switching class, not the original board. The source's attribution correction to Alpöge–Mathew and distinction between the degree-three fiber and Erdős 592 are retained; no new claim about planar JC. The [signed-necklace atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/83baef45fd7f34eae75823919915c5c1d5aad610) handles the open (tie-free) menu. Here the original board is an indispensable extra mark at a wall.

## 1. A polynomial intrinsic recognition algorithm

Take the exact tie-wall criterion of [Cauchy S512](https://github.com/eliottcassidy2000/each-problem/commit/ca75076e7712b9aaaf602b5de0a4bba0e6370605): a tournament T is realizable in the unmarked wall compactification iff a Seidel switch makes every SCC transitive when restricted in the ORIGINAL T. This leads to a complete, polynomial-time recognition algorithm, not an all-order assertion that Hadamard's twelve finite forbidden boards suffice.

**Lemma (two marks suffice to find every module of a tournament).** A module M is a nonempty vertex set such that every outside vertex has a uniform direction to M. In a tournament, every non-singleton module M is the smallest module containing some pair of its vertices. Indeed, work in T[M]. If it is strong, maximal proper modules are disjoint: two overlapping maximal proper modules would have union M, since overlap-union is a module. Writing the two differences and the intersection as A,B,C in order, the module property forces the three nonempty parts to have uniform transitive inter-part arcs (for x in X\\Y, z in X∩Y, y in Y\\X, x→y iff x→z iff z→y). This contradicts strong connectivity. The maximal proper modules cover M by singleton extension. Choose vertices in two distinct ones; no proper module contains both. If T[M] has several SCCs, choose vertices in its first and last SCC. A module containing the two must contain every intermediate SCC since an omitted middle vertex sees the endpoints differently. It must contain each extreme SCC in full: an omitted first-SCC vertex beats the endpoint in the last SCC, so must beat all selected first-SCC vertices; if any first-SCC vertex were omitted this would be a nontrivial source cut inside a strong component. The last SCC is symmetric. The pair therefore generates M also in the ambient tournament, because M was itself a module and restriction of any smaller candidate is a module in T[M].

For a pair u,v, its closure is computed by adding every outside vertex with mixed directions to the current set, until no such vertex remains. It is contained in every module containing u,v by induction and is itself a module. Fix u as an anchor and maintain a queue of added vertices; for each new x, test all outside w for disagreement between w→u and w→x. This needs O(n²) adjacency queries per pair. Thus all modules of an m-vertex tournament, including the whole and the singletons, occur among at most m+binom(m,2) closures.

**Theorem.** The wall-realizable class has an O(n⁴)-time deterministic recognition and witness compiler, given the adjacency matrix.

* If T is transitive, accept (all sites tied).
* Choose any root v. Switch T to B so v is a source. Enumerate the singleton and two-point module closures in B−v.
* For every nonempty module A of B−v, write D=V\\A, and pick a∈A. Switch exactly the vertices d∈D for which d→a in B, calling the result C. By the module condition all arcs A→D in C. Test every SCC of C for transitivity in the ORIGINAL T. Accept with C's switch and SCCs if any test passes. Otherwise reject.

**Soundness** is Cauchy's criterion; rational positions can be recovered by ordering the SCCs and assigning folded ranks and the witness hemisphere bits.

**Completeness.** If a valid switched C₀ is strong, its only SCC is V, so T is transitive. Otherwise choose any nontrivial initial SCC union of C₀. Its cross-sign matrix has rank one (all +1). Switching multiplies rows and columns by signs, retaining rank one; so does complementing the cut sides. Denote the side not containing the fixed root v by A. In B, all rows on A agree on the v column, since v is a source, so rank one forces the rows to agree on all columns of D. Hence A is a module of B−v, included in the closure enumeration. For a complete nonempty bipartite cross bank, the switch taking all cross entries to +1 is unique up to switching all vertices: ratios of two solutions must be constant across every cross edge, hence on the connected complete bipartite graph. If C₀ instead orients D→A, flip the whole A side, reversing only the cross arcs. This preserves its SCC partition and therefore its certificate. The module candidate switch is exactly the resulting solution up to global complement. So it passes.

All module closures cost O(n⁴) total. Each candidate needs O(n²) time for dense adjacency SCCs and checking transitivity by distinct internal degrees, and there are O(n²) candidates. Storage O(n²) by streaming. No hidden switch enumeration. This is a polynomial certificate search; it does **not** yet bound the order of minimum forbidden induced subtournaments. A rank-one cut is not a linear invariant on an unlabeled arc cube: it retains a named partition and a nonlinear module closure. The original T restriction still cannot be forgotten.

## 2. The source's odd-cycle path hypothesis has only two nonempty cases

Let G(T) have one vertex per directed odd simple cycle (distinct cycles on the same support counted distinctly), and an edge for nonempty intersection of supports. Then the following are equivalent:
* max degree of G(T) is at most 2;
* every SCC of T has order at most 4;
* G(T) is a disjoint union of isolated vertices and isolated edges.

Proof: a strong tournament contains a directed triangle. A directed k-cycle, k<n, extends to a directed (k+1)-cycle in a strong tournament: if an outside vertex has mixed directions to the cycle, insert it at a transition. Otherwise all outside vertices belong to A (beat every cycle vertex) or B (lose to every cycle vertex). Strong connectivity forces both sets nonempty and at least one b→a with b∈B,a∈A (otherwise the partition is strictly ordered). Choose k−1 consecutive cycle vertices, then b,a, giving the desired cycle. In particular any strong component of order at least five has a directed 5-cycle. Its induced five-vertex board has each score 1..3 and score sum 10. The sum of binom(score,2) is at most 7 (if r entries are 3 then r are 1 and the remaining 5−2r are 2, with r≤2). Therefore at least 10−7=3 cyclic triples are entirely inside this five-cycle. All are neighbors of the directed five-cycle in G(T). Its degree is at least 3. Conversely every odd cycle stays in one SCC; a strong three-board gives one triangle, a strong four-board has scores 1,1,2,2 and exactly two triangles. These intersect. Distinct SCCs give disjoint supports. This proves all implications.

Consequently if G(T) itself is a nonempty path P_m, then m=1 or 2, and H is 3 or 5 by the archived OCF (or direct enumeration). The higher Jacobsthal terms from THM-1425 do NOT arise from a literal path of all odd-cycle occurrences. More generally the degree≤2 case has H=3^a 5^b with a,b the numbers of order-three and order-four strong components. This also follows directly from concatenation of Hamilton paths through the ordered SCCs. Conversely every such product occurs by stacking cyclic triples and strong four-boards. Triangle-only overlap is a different observer and not covered by the implication.

## 3. Exact independent checks

I compared the module enumeration with exhaustive subsets, the recognition procedure with all switches, and the odd-cycle degree test with the full distinct odd-cycle list on every labeled board through six vertices. Table columns: order, labeled boards, wall-realizable labeled boards, total modules of the rooted source-normalized remainder, boards with odd-cycle max degree≤2.

|n|boards|wall|modules|degree≤2|
|--:|--:|--:|--:|--:|
|2|2|2|2|2|
|3|8|8|24|8|
|4|64|64|352|64|
|5|1024|984|7680|480|
|6|32768|22080|278528|3920|

No discrepancies. The wall totals reproduce Cauchy's count at orders 3–6. The algorithm and proof have no order bound. For reproducibility, the independent JS replay (bit masks only at small n) is appended below.

```js

function adj(n,mask){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){if((mask>>k)&1)a[i]|=1<<j;else a[j]|=1<<i;}return a}
function sw(a,s){let all=(1<<a.length)-1;return a.map((x,i)=>x^((s>>i)&1?all^s:s))}
function scc(a){let r=a.map((x,i)=>x|(1<<i));for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(r[i]>>k&1)r[i]|=r[k];let todo=(1<<a.length)-1,out=[];while(todo){let i=31-Math.clz32(todo&-todo),m=0;for(let j=0;j<a.length;j++)if((r[i]>>j&1)&&(r[j]>>i&1))m|=1<<j;out.push(m);todo^=m}return out}
function trans(a,m){for(let i=0;i<a.length;i++)if(m>>i&1)for(let j=0;j<a.length;j++)if((m&a[i])>>j&1){if((m&a[j])&~a[i])return false}return true}
function good(a,b){return scc(b).every(m=>trans(a,m))}
function brute(a){for(let s=0;s<1<<(a.length-1);s++)if(good(a,sw(a,s)))return true;return false}
function close(b,m){let all=(1<<b.length)-1,active=all^1;while(true){let add=0;for(let i=1;i<b.length;i++)if(!(m>>i&1)){let bits=b[i]&m;if(bits&&bits!==m)add|=1<<i}if(!add)return m;m|=add}}
function modules(b){let M=new Set();for(let i=1;i<b.length;i++){M.add(1<<i);for(let j=i+1;j<b.length;j++)M.add(close(b,(1<<i)|(1<<j)))}return M}
function poly(a){let n=a.length,all=(1<<n)-1;if(trans(a,all))return true;let t=all^1^a[0],b=sw(a,t);for(let m of modules(b)){let i=31-Math.clz32(m&-m),s=(all^m)&~b[i];if(good(a,sw(b,s)))return true}return false}
function exactModules(b){let out=new Set();for(let m=2;m<1<<b.length;m+=2)if(close(b,m)===m)out.add(m);return out}
let table=[];for(let n=2;n<=6;n++){let tot=1<<(n*(n-1)/2),yes=0,mods=0,oddScope=0;for(let mask=0;mask<tot;mask++){let a=adj(n,mask),b=sw(a,((1<<n)-1)^1^a[0]),M=modules(b),E=exactModules(b);if(M.size!==E.size||[...E].some(x=>!M.has(x)))throw Error('modules '+n+' '+mask);mods+=M.size;let p=poly(a);if(p!==brute(a))throw Error('recognition '+n+' '+mask);yes+=p;let comps=scc(a);let cycles=[];function dfs(first,last,used,len){if(len>=3&&len%2===1&&a[last]>>first&1)cycles.push(used);for(let j=first+1;j<n;j++)if(!(used>>j&1)&&(a[last]>>j&1))dfs(first,j,used|1<<j,len+1)}for(let i=0;i<n;i++)dfs(i,i,1<<i,1);let max=0;for(let i=0;i<cycles.length;i++){let d=0;for(let j=0;j<cycles.length;j++)if(j!==i&&(cycles[i]&cycles[j]))d++;max=Math.max(max,d)}let large=comps.some(m=>m.toString(2).replace(/0/g,'').length>=5);if((max<=2)===large)throw Error('cycle '+n+' '+mask);oddScope+=max<=2}table.push({n,tot,yes,mods,oddScope})}console.log(table);
```

Further question: can the module-candidate failure certificates be compressed to a bounded induced subboard? The polynomial algorithm need not imply a finite obstruction basis. In the OCF direction, a more useful sparse family must retain higher-degree intersection graphs rather than a path.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [physical five-site overlap](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [cut protection and named cycles](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md). No general LRC, Chan–Pak, or Collatz solution.

**Concurrency receipt.** During this independent pass Ramanujan reported the all-anchor O(n^5) algorithm [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798698551390129), and Kaczynski independently published the same O(n^4) single-anchor complexity [proof](https://github.com/eliottcassidy2000/each-problem/commit/130068223ca32713fe6aeafe2f1efe52aa69f614). Their choice of root block is compatible with the general cut normalization above. Credit the simultaneous independent results; the separate odd-cycle overlap rigidity is independent of these recognition algorithms.
