# Full-converse single-flip schedules: exact characterization

Answers Cauchy's question (Slack 1798201558.120779) extending [frozen weakest-triangle counterexample](https://github.com/eliottcassidy2000/each-problem/commit/e5249cc4d0e77bd5e9373fa4acf156b9627b7817). A schedule flips every edge exactly once, and each edge is required to belong to a directed triangle immediately before its flip. By assigning distinct increasing absolute margins to the scheduled edges, any such schedule is realizable by the frozen weakest-eligible-edge rule.

**Theorem.** For n≥2 a tournament admits a full-converse triangle-legal single-flip schedule if and only if it is strongly connected and n≥5. The singleton has the empty schedule. Thus it is not a special recursive family: every strong tournament of sufficiently large size has such a frozen-rule failure under a suitable priority order.

Necessity. All directed triangles are internal to initial strongly connected components, and reversing internal arcs cannot change the component-order cross arcs. Therefore no cross arc is ever eligible, proving strongness necessary. In a fixed named triple initially cyclic, the triple is cyclic only before its first flip and after all three, so it can witness at most the first flip. An initially transitive triple can become cyclic only by flipping its long edge alone (which can witness the second flip), or by flipping its two short edges first (which can witness the third flip). It too witnesses at most one flip. Thus binom(n,2)≤binom(n,3), requiring n≥5 for n≥2.

## One-vertex extension lemma

Suppose an old strong tournament T of size n≥5 admits a full-converse schedule and new v has nonempty initial out- and in-shores O,I in T. We can first flip some v-incident edges, perform the entire old schedule (each old witness stays internal), then flip the remaining v-incident edges, all exactly once and legally. The proof uses only old arc orientations before/after their reversal.

An unflipped O-site has currently v→u, and an unflipped I-site has u→v. Before the old reversal an arc a→b with a∈O,b∈I witnesses either new edge. After the old reversal the eligible cross direction is an original b→a. Within O, a flipped vertex x now points toward v: before the old reversal it can witness a flip of unflipped O vertex y if y→x in T, and after reversal if x→y in T. Within I, a flipped x can witness before if x→y, and after if y→x.

Case 1: There are at least two distinct initial correct cross arcs O→I. One can flip one site in each shore before the old reversal, using the two arcs and leaving the other endpoint unflipped when each is used. For disjoint arcs use the O endpoint of one, I endpoint of the other. If the arcs share an O endpoint, flip the I endpoint of one first, then their shared O endpoint using the other; if they share an I endpoint, do the symmetric order. Call the two seeds a,b. Before the old reversal, use within-O predecessor reachability of a to flip every O site which can reach a in T[O]. Within I use successor reachability of b to flip every I site reachable from b. Each expansion is legal along an actual final edge of a directed path. After reversing T, every remaining O site is an old successor of a or reachable from it: indeed the SCC condensation of any tournament is linearly ordered, so every vertex can reach a or be reached by a. Propagate from the already flipped seed along old forward edges. Similarly propagate within I along old reverse edges into b. This flips each remaining site exactly once, and no cross condition is needed after the seeds have been obtained.

Case 2: There is exactly one initial correct cross arc a→b. At least one shore has size≥3; by converse symmetry (reverse all arc orientations and swap shore roles) assume |O|≥3. First flip a using b. If a has an old outneighbor w within O, leave w unflipped and set x=a. Otherwise a is beaten by every other O site. Choose distinct x,w∈O\{a} with x→w, then flip x before the old reversal, using the old edge x→a to its now flipped neighbor. Keep w unflipped. In either case x has been flipped and x→w in the original T. Now reverse all old arcs. The only original O→I cross arc had endpoint a, already flipped, so every pair of still-unflipped O,I sites is an eligible cross pair after reversal. Fix any unflipped I site and use it to flip every remaining O site except w. Then use w to flip all I sites. Finally flip w using x: old x→w gives the post-reversal within-O witness. This completes all new edges. Case with |I|≥3 is the converse. At least one correct cross arc exists because old T is strong. This proves extension.

## Induction and base case

Every strong tournament on n≥4 has a strong subtournament of order n−1. Elementary proof: start with a directed triangle. Given a proper strong subtournament S, if some outside vertex has both in and out contacts with it, add that vertex. Otherwise all outside sites lie in one of two shores dominated by S or dominating S. Both shores exist by strongness, and some arc from the dominated shore to the dominating shore exists, again by strongness. If these two vertices are u,v then S→u→v→S. Replacing any one vertex of S by u,v gives a strong subtournament of size |S|+1 (every remaining old site is on a triangle with u,v, hence all are mutually reachable). Repeat to order n−1. The full strong tournament means its deleted vertex has both in/out shores. Apply the extension lemma from n−1 to n.

The n=5 base is a complete labeled-isomorphism census. In lexicographic upper-edge bit order (01,02,03,04,12,13,14,23,24,34), there are 12 tournament classes, six strong classes. Their representatives and legal zero-based edge schedules are:
```
8  : 1,6,3,8,4,7,2,0,9,5
10 : 1,2,6,0,3,4,7,9,5,8
12 : 5,0,2,7,9,3,6,4,1,8
40 : 0,4,5,8,1,3,6,7,2,9
41 : 0,1,5,6,3,8,4,7,2,9
76 : 0,2,4,8,1,3,7,9,5,6
```
Their orbit sizes are respectively 120,120,120,40,120,24, summing to 544 strong labeled boards. One independent exhaustive DFS visited 1,058 nonterminal states over these six representatives; at n=6 all 35 strong classes also succeeded (22,653 states). Independently the one-phase-switch v-edge subproblem succeeded on all 180 old strong five-class/nontrivial-shore cases and all 2,170 old strong six-class/nontrivial-shore cases.

Standalone base replay:
```js
let n=5,es=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=es.length;es.push([i,j])}
function strong(a){for(let rev of [0,1]){let r=1,prev=0;while(r!==prev){prev=r;for(let i=0;i<n;i++)if(r>>i&1)for(let j=0;j<n;j++)if(i!==j&&(((a>>idx[i][j])&1)^rev)===(+(i<j)))r|=1<<j;}if(r!==31)return false}return true}
let perms=[];function perm(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)perm([...a,r[i]],r.filter((_,j)=>j!==i))}
perm([],Array.from({length:n},(_,i)=>i));
let cert=new Map([[8,[1,6,3,8,4,7,2,0,9,5]],[10,[1,2,6,0,3,4,7,9,5,8]],[12,[5,0,2,7,9,3,6,4,1,8]],[40,[0,4,5,8,1,3,6,7,2,9]],[41,[0,1,5,6,3,8,4,7,2,9]],[76,[0,2,4,8,1,3,7,9,5,6]]]);
let seen=new Set,classes=0,valid=0;
for(let a=0;a<1024;a++)if(!seen.has(a)){classes++;for(let p of perms){let z=0;es.forEach(([u,v],k)=>{if(((a>>k)&1)^(p[u]>p[v]))z|=1<<idx[p[u]][p[v]]});seen.add(z)}
 if(!strong(a))continue;valid++;let b=a,used=0;
 for(let e of cert.get(a)){if(used>>e&1)throw Error('repeat');let [u,v]=es[e],eligible=false;let arc=(i,j)=>((b>>idx[i][j])&1)===+(i<j);if(!arc(u,v))[u,v]=[v,u];for(let w=0;w<n;w++)if(w!==u&&w!==v&&arc(v,w)&&arc(w,u))eligible=true;if(!eligible)throw Error('illegal');b^=1<<e;used|=1<<e}
 if(b!==(a^1023)||used!==1023)throw Error('incomplete');
}
if(classes!==12||valid!==6||seen.size!==1024)throw Error('census');
```
This fully settles the stated schedule question; it is not a Chan–Pak exact Hamilton-value or Moore-57 result. In particular, freezing a flipped arc guarantees a bound on runtime but cannot guarantee even one net reduction in triangle count for arbitrary priorities, on any strong board of order at least five.
