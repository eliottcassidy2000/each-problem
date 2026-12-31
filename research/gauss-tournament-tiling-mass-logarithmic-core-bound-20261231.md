# Strong tournament tiling mass: an O(t log t) effective core bound

2026-12-31. Complements the [mass-one theorem](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870) and the completed peer mass-three classification. Ramanujan's single strong-prefix construction (Slack 1798688341.354459, 1798688449.054179) gives a finite-core principle. Packing rigid strong-four prefixes and charging their connector positions strengthens it to O(t log(t+2)).

Let T be a strong tournament on n>=3 vertices, H its number of directed Hamilton paths, and t=H/|Aut(T)|, the number of unmerged path tilings. We prove
    n <= 12t, if t<5;
    n < 84 t (1+log_(5/4)(t/5)), if t>=5.
In fact the lower bound on t in terms of one cycle stabilizer is exponential in the size of its regular shore.

## Cycle orbit and strong-four facts

By Camion's theorem T has a Hamilton cycle C. Its stabilizer in Aut(T) is a cyclic rotation subgroup of size m dividing n. Set e=n/m. The orbit of C contributes exactly e orbits of closing paths, since each cycle has n marked starting paths, each closing path belongs to one cycle, and the path action is free. Thus e<=t. Rotation by e partitions the cycle vertices into e shores of size m, each a regular tournament: the stabilizer acts transitively within each shore. Regularity forces m odd; each nontrivial regular shore is strong. Its vertex connectivity kappa is at least ceil(m/3): after deleting S, a nonstrong split A->B gives |B|<=|S| by averaging outdegree on A and |A|<=|S| by averaging indegree on B, whence m<=3|S|.

Every strong tournament with at least four vertices contains a strong induced four-vertex tournament. For an elementary proof choose a cyclic triangle. If an outside vertex has mixed relation to it, the four are strong. Otherwise all outside vertices split into A beating the triangle and B losing to it. Strong connectivity forces both nonempty and some B->A arc. With one triangle site they form a new directed triangle; another old site has mixed relation to this new triangle, giving a strong four. A strong four has exactly five Hamilton paths and trivial automorphism group. Direct 64-board replay: 24 labeled strong boards all have (H,Aut)=(5,1). Equivalently this follows by examining a mixed extension of a directed triangle.

## Packing many rigid prefixes inside a single shore

Suppose m>=13. Let b=1+floor(m/84). Choose b disjoint strong-four cards W_1,...,W_b within one regular shore. Before selecting each card delete 4(b-1) or fewer sites, strictly below kappa; at least four vertices remain and their tournament is strong. There are 5^b choices of an ordered path through each marked card.

For any choices concatenate the card paths in the fixed card order, adding a short directed connector between successive endpoints. A connector must avoid every card vertex except its two endpoints and all previous connector interiors. If there is a direct arc use it. Otherwise directed Menger gives at least kappa internally vertex-disjoint paths between the endpoints in the original shore. At most (4b-2)+3(b-2)=7b-8 of these meet the forbidden vertices (the formula is used only for b>=2). Because 7b-8=7floor(m/84)-1<=m/12-1, more than m/4 of the paths survive. They have pairwise disjoint interiors among at most m-2 vertices, so some has at most three internal vertices. Choose it. By induction every connector length has one of four possible interior counts 0,1,2,3.

The resulting prefix visits distinct sites, all in the one shore, and deleting the prefix except its last site removes at most 4b+3(b-1)-1=7b-4<=m/12+3<m/3. The reduced shore remains strong. If e=1 this is the full remaining tournament. If e>1 the other shores are intact and strong (or singletons); the original cycle-neighbor arcs from each surviving vertex of the reduced shore to the next and previous shores, plus arcs between consecutive intact shores, give a strongly connected remaining tournament. Therefore it has a Hamilton cycle and a Hamilton path starting at the last site of the prefix, by Camion. The prefix extends to a full path of T.

Among 5^b combinations, some common vector of connector interior counts occurs at least 5^b/4^(b-1) times. For this group all b named four-card sets occupy the SAME four-position blocks of the full paths. If an automorphism sends one full path to another in order, it must preserve each W_i setwise. The induced automorphism of that rigid card is the identity, so the chosen path of every card agrees. Distinct combinations in this group are thus distinct tilings, regardless of how connectors or tail extensions were chosen. In particular
    t >= ceil(5^b/4^(b-1)) >= 5*(5/4)^floor(m/84).
This is a marked-position pigeonhole, not a claim of independence after quotienting.

If t<5 then m<13, and n=e*m<=12t. Otherwise for m>=13, floor(m/84)<=log_(5/4)(t/5), hence m<84(1+log_(5/4)(t/5)); the same upper bound is automatic if m<13. Multiply by e<=t. This gives an explicit finite bank for every fixed t, and equivalently a universal strong-core lower bound t=Omega(n/log(n+2)). It does not make large t practical to enumerate.

## A sharper small-budget corollary

For t=5, m>=49 is impossible without waiting for the 84-site general cut. Choose just two disjoint strong fours; a connector excludes the other six card vertices. At least ceil(m/3)-6 internally disjoint paths avoid them, and their combined interior sizes are at most m-8. Since m-8<4(m/3-6) for m>48, some connector again has at most three interiors. With 25 combinations and four connector lengths, at least ceil(25/4)=7 distinct path tilings result. Deleting the prefix except last removes at most ten, less than kappa. Thus for t=5 every cyclic stabilizer shore has m<=47 (odd), giving n<=235. This is a reduction, not a completed mass-five classification.

For disjoint ordered SCCs H and |Aut| multiply because the strong-component order is intrinsic. Consequently for any fixed total mass, only finitely many strong factors of mass>1 occur up to isomorphism by the bound; singleton/directed-triangle factors of mass one can be inserted without altering total mass (using the mass-one theorem).

## Four-card replay

```js
let perms=[];function rec(p){if(p.length===4){perms.push(p);return}for(let i=0;i<4;i++)if(!p.includes(i))rec([...p,i])}rec([]);
let n=0;
for(let mask=0;mask<64;mask++){
 let A=Array.from({length:4},()=>[0,0,0,0]),b=0;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){A[i][j]=(mask>>b++)&1;A[j][i]=1-A[i][j]}
 let reaches=s=>{let r=new Set([s]);for(let i of r)for(let j=0;j<4;j++)if(A[i][j])r.add(j);return r.size===4};
 if(![0,1,2,3].every(reaches))continue;
 let H=perms.filter(p=>p.slice(1).every((v,i)=>A[p[i]][v])).length;
 let aut=perms.filter(p=>A.every((row,i)=>row.every((a,j)=>a===A[p[i]][p[j]]))).length;
 if(H!==5||aut!==1)throw Error(mask);n++;
}
if(n!==24)throw Error(n);
```

Archive lenses:
- [Corrected tiling tetrahedron](https://github.com/eliottcassidy2000/math/commit/aaf50a4d08f843dee4b64723315d296258baa6bc) fixes the actual H/Aut fiber, rather than labeled multiplicity.
- [Hidden fourth vertex](https://github.com/eliottcassidy2000/math/commit/0979d968b6d52186e71f026113b8e97042bd8894) treats automorphisms as a separate constraint; here each rigid block kills the relevant re-marking independently because positions are preserved.
- [Ribbon transfer and strong-value products](https://github.com/eliottcassidy2000/math/commit/c586c91b31c78abf6579276a2dc11136c2e7c40f) retains the actual prefix/suffix and SCC decompositions; here the connector-slot vector accounts for the loss in the unbounded strong case.
No Chan-Pak realization or mass-five classification is asserted.
