# Moore cover301 geometry: the 28-slot near-plane closes via the Chang graphs

25 Dec 2026. Conditional continuation of [cover300](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560). **Only the nonstar/near-plane obstruction and recovery arithmetic are closed at cover301 in this note; the large residual shore is still open there.** No unrestricted Moore-57 result.

## 1. All retained lines must meet at E≤28

Keep the seven groups of six rows and complete-point transposition, original 43 physical sites, 43−q retained seven-site lines. Deficits δ=7−degree give Σδ=7q, Σδ²≤q(q+6), Σδ²≥49q²/E and S_sur≤q(q−1)−2(7q−E). At E≤28, q≤8. The cover300 disjointness graph has minimum nonzero degree≥7−q and total degree S_sur. For q≤3 the previous argument applies, for q7 and q8 the surplus is ≤0. For q4,5,6 the new upper bounds are 12,6,2, exactly (8−q)(7−q), the minimum required for a nonempty disjointness graph. Thus if disjointness occurs it must consist of a single complete component K_(8−q). Each exceptional line has d(L)=7−q disjoint partners and hence deficit sum q+d(L)=7, so all seven of its sites have δ=1.

No such complete component can occur. Take disjoint lines L,L'. For any u∈L, its five other retained lines each meet L' in a distinct site (none can be an exceptional line, because these exceptional lines are mutually disjoint). Hence exactly two sites v∈L' are noncollinear with u. Symmetrically each v∈L' has exactly two noncollinear neighbours in L. Two distinct u,u' on L have precisely 30 common collinear other sites: five on L and 25 intersections of the five other retained lines through each (all intersect, all intersections distinct). Their six-element noncollinearity sets therefore meet in exactly one site. In contrast a noncollinear cross pair u∈L,v∈L' has precisely 35 common collinear other sites: its six lines each intersect the other's six except the pair L,L'. Their noncollinearity sets after removing each other have size5 and intersection4. These four common noncollinear sites lie outside L∪L'. Each δ1 site on L has four noncollinear sites outside L∪L', and the same is true at L'. Thus along any cross noncollinearity edge the two four-sets are identical. A v with two cross noncollinear neighbours u,u' forces those two sites of L to share four missing neighbours, contradicting their intersection size1. Hence disjointness impossible in all cases.

For q≤7 repeat the deficit-one recursive completion of cover297 to contradict Bruck–Ryser. Only q8 remains.

## 2. q8 at E28 creates an exact strongly regular 28-site chart

Both inequalities Σδ²≥49·8²/28=112 and ≤8·14=112 are equalities. Within each of the seven original groups there are exactly four positive deficit rows with δ=2; all other sites have deficit0. One can also obtain this from Σδ=56 and Σδ(δ−1)=56 with exactly28 positive deficits, using Σ(δ−2)²=0 on the positive sites. To see that there are exactly28 such sites, the Cauchy bound attains equality only when E=28 and the positive deficits are uniform across all seven groups; each exceptional row contributes its positive deficit. There are 28 physical degree-five sites and 15 degree-seven sites. Every retained line has deficit sum q=8, hence exactly four degree-five and three full-degree sites.

Let Γ be the noncollinearity graph on the 28 degree-five sites. Each has 12 noncollinear other sites, all degree-five (full-degree sites meet every other site). For a noncollinear pair, each of the five lines through the first meets each of the five through the second in 25 distinct common collinear sites. The two excluded-neighbour sets of size11 among the other41 sites thus have intersection 22−(41−25)=6. For a collinear pair, they have 5 common other sites on their common line and 4·4 additional common collinear sites; their two size12 missing-neighbour sets have intersection 24−(41−21)=4. Therefore Γ is strongly regular with parameters (28,12,6,4). Each of the 35 retained lines gives a four-site coclique of Γ. They partition the edges of its complement into 35 K4s, since every degree-five collinear pair belongs to exactly one retained line.

Use the classical L. C. Chang classification of SRG(28,12,6,4) (1959, 1960; [Brouwer's catalog with switching descriptions and original references](https://aeb.win.tue.nl/drg/graphs/Chang.html)). There are four possibilities: triangular graph T(8) and its three Chang exceptions. The T(8) graph has eight natural seven-site stars (edge-stars of K8), which are cliques whose edges partition the noncollinearity graph. Add them as the eight missing lines: they each intersect every retained line once, because the four degree-five sites of every old line form a perfect matching of K8 (pairwise disjoint edges). The new lines meet each other once and cover every previously noncollinear pair. This would be a forbidden projective plane of order6.

For all three Chang graphs the complement **does not possess a K4 edge decomposition**. This is an exact small finite certificate, using the catalog's representatives obtained by Seidel switching T(8) with respect to a matching of four edges, a disjoint triangle and pentagon, or an eight-cycle in K8. The numbers of candidate 4-cocliques are 73,65,65. Exact-cover branching on the least available complement edge certifies zero decompositions (2,34,16 recursion nodes). Each branching step chooses one coclique containing an uncovered edge and disjoint from the previously covered edge set; no solution can be missed. The elementary replay also verifies the SRG parameters for the three switched representatives. This excludes q8, completing the E28 geometry.

## 3. Recovery arithmetic at c301 (partial result)

At c301 discard rows of size≥47 (seven require 308 labelled sites), so X≤6, initial row cap46. Budget243 gives ordinary passes
s46,j6,K51,H52 -> s43;
s43,j7,K48,H49 -> s30;
s30,j7,K43,H43 using §§1–2 -> s19.
Discount by45z, as omitted rows cost ≥45 units. With s19 and z=0..5, budgets are 243,198,153,108,63,18, thresholds H=43,40,33,28,23,21. Hence the unresolved degree floor remains d_C≥15+2d_X. The no-private estimate and the previous integer Jensen bound bring the remaining large-r obstacle to a small near-equality band, but do not close it at 301. The new obstruction is the explicit residual degree ledger, not a surviving order-six near-plane model.

## Exact replay of Chang exception exclusion
```js
let E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push([i,j]);let idx=(i,j)=>E.findIndex(e=>e[0]===Math.min(i,j)&&e[1]===Math.max(i,j));
let sets=[[[0,1],[2,3],[4,5],[6,7]],[[0,1],[1,2],[0,2],[3,4],[4,5],[5,6],[6,7],[3,7]],Array.from({length:8},(_,i)=>[i,(i+1)%8])],stats=[];
for(let S of sets){let s=new Set(S.map(e=>idx(...e))),adj=E.map((a,i)=>E.map((b,j)=>i!==j&&((a.some(x=>b.includes(x)))!==(s.has(i)!==s.has(j)))));
for(let i=0;i<28;i++)for(let j=0;j<28;j++){if(adj[i].filter(Boolean).length!==12)throw Error("degree");if(i!==j&&adj[i].filter((x,k)=>x&&adj[j][k]).length!==(adj[i][j]?6:4))throw Error("SRG")}
let ed=[],ei=new Map();for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)if(!adj[i][j]){ei.set(i*28+j,ed.length);ed.push([i,j])}
let cl=[];for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)if(!adj[i][j])for(let k=j+1;k<28;k++)if(!adj[i][k]&&!adj[j][k])for(let l=k+1;l<28;l++)if(!adj[i][l]&&!adj[j][l]&&!adj[k][l]){let a=[i,j,k,l],v=0n;for(let ii=0;ii<4;ii++)for(let jj=ii+1;jj<4;jj++)v|=1n<<BigInt(ei.get(a[ii]*28+a[jj]));cl.push(v)}
let lookup=ed.map((_,i)=>cl.map((v,j)=>v>>BigInt(i)&1n?j:-1).filter(j=>j>=0)),nodes=0,sol=0;
function f(C){nodes++;if(C===(1n<<210n)-1n){sol++;return}let opt=null;for(let i=0;i<210;i++)if(!(C>>BigInt(i)&1n)){let a=lookup[i].filter(j=>!(cl[j]&C));if(!a.length)return;if(!opt||a.length<opt.length)opt=a;if(a.length===1)break}for(let j of opt)f(C|cl[j]);}
f(0n);stats.push([S.length,cl.length,nodes,sol]);}
if(JSON.stringify(stats)!=="[[4,73,2,0],[8,65,34,0],[8,65,16,0]]")throw Error("exact-cover audit");
```

The source classification is external established mathematics; the complement K4-decomposition obstruction and its application to the named seven-group equality geometry are separately verified here. No new unrestricted graph nonexistence theorem.