# HN §§11–12: exact mask-tree reconstruction and antipodal sector forest-to-odd-cycle theorem

Pinned [parity.tex §11](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/parity.tex), [pre.py](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/pre.py), [crowns.tex §12](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/crowns.tex). Actual full TeX sections and all 286 lines of the parity program read. Not an independent SAT replay of pre.py, not a new planar chromatic-number proof.

## Section reading ledger
§11:
- Readings/exit rule: angle units 60 degrees, six ordered regular palettes, shift by one rotates word, simultaneous domain dense open. First exit yields firm left and contrary right sample, not discrete jumps. Pair blockers persist where both colors remain.
- Multiplicity four: matching by live graph, nonempty via alternating singleton E/F exit and one-phase five-cap mesh, routine four().
- Fivefold hostile: max blocker degree2 and no C4; no C5 hence P5 or C3+K2 edge bank. Adjacent letters disjoint, opposite nonmissing letters union <=3; five consecutive non-F letters force four- or five-cycle. Opposite F pair forces D in one of two opposite sets of positions. Mesh enforces prior fourfold blocker result and hostile center; spanning blocker path must either have a weak color or endpoint interface.
- Case X: maximal firm interval of (F,D,.,F,D,.), length<=1. Cross two ends, normalize opposite F positions. One-phase contradiction; two-phase samples force inserted third phase if position3 differs; exact fixed rows have negative three-phase tests; only then exclude each candidate from two-phase search. Exhaustion relies on actual rows, not suggestions being actual observations.
- Case U: F masks have two or three same-parity occurrences. Flip set closed nowhere dense, nonempty by shift. Isolated flip has firm sides; perfect flip set permits two mate flips with constant cluster union and rim palette/interface/blocker data, excluding finite nonordinary directions. A minimal-F left sample and reversed mate normalize counts and column lex order.
- Fixed observations: eight masks, full vs nonfull, neighbor/opposite support. Storm constraints use at least one of two neighboring firm parity positions, simultaneous row at rim, with accumulating palette avoiding F and P. Perfect rec equates swapped rows, right families and rim data. Extra slots keep anchor global and choose moving phases locally. Bridge bit exits compare right sample with shifted left; zoom exits put tested colors into shifted cores, preserve near palette/interface inclusions and surviving blockers. U exhaustive first and extra tests give [2,0,3,8,0] docket with X included. This is source's docket, not rerun.

§12:
- Contact near/far by through component, mutual signs by straddling, controls entire nearby color and through-tangent projection. Pointing via regular blocker reflection and beam exclusion: through a forces b pointed, both through gives disjoint full hulls.
- Crowns D and P have interface cycle L: complement of matching or completed blocker pentagon. All colors interface degree>=2. Open pentagon has one missing blocker diagonal ae but no interface ae. Full pentagon weak set independent; two possible weak colors B,D force opposite asymmetric beams.
- Nearby palettes at crowns are singletons or edges of L, except open triple ace; excludes high multiplicity by persistence. Seam proof triangulates compact annulus (or wedge) with any vertex palette labels and interpolation inside palette paths. Crossing edge midpoint gives arcs/cycles; odd boundary-crossing forces inner-to-outer arc; Hausdorff limits first across mesh, then inner radius->0. Exceptional two weak colors eliminated using two separating midpoints. Full degree argument: tangent hull center map g and annulus map f compose within pi/2 of radial map, so degrees multiply to one. Every edge has a seam after midpoint test.
- Sector theorem: lift hull overlaps, period 2pi; two-step blocker hulls force ordered overlaps at m4/m5. For missing ae in open pentagon choose endpoints of I_c, not independent overlap choices. Positive sector widths <pi, signed directions; every color solid but not every sector ray necessarily tangent. Near/far arcs antipodal separated by positive hull width. Seam pinning opposite signs gives common boundary perpendicular, seam lies along one contact circle, unique contact point for that pair. Crown local finiteness excludes accumulating D via probe dust near S.
- No triple blockers: choose rational radial direction away from no-burst exceptions, sector boundaries and hull endpoints. Triple majority signs consecutive, choose majority u avoiding missing-diagonal endpoints. Remove ghost directions by safe small sectors (disjoint closure, diameter<1), then repaint majority side at y with u; w erased. Rational closed-event persistence gives contradiction after shrinking supports, no other fivefold witness can emerge in fixed ball. Both perturbations and order of limits matter.

## 1. Exact support reconstruction for the source's masks
The source cautiously remarks that local support tests need not reconstruct a word. For the *listed abstract palette-word constraints alone* in mask(), the 6-place eight-mask family is in fact exact. This does not imply a word actually occurs on a physical rail, and does not replace other mesh/geometry conditions.

Use F=32, non-F letters subsets of five palette colors with size2 or3. Fix one mask, F's all on one parity with at most one hole. Pair relations are neighbor disjointness and opposite union of non-F colors of size<=3. Every edge incident with F is automatic in the prescribed masks. Delete fixed F positions. In full parity mask three non-F positions are isolated. In nonfull mask rotate to F positions2,4: remaining constraint graph center0, leaves1,3,5, with relations disjointness, union bound, disjointness. It is a star.

Any nonempty mask-support collection in the code satisfies bilateral arc consistency. On a tree every specified root label extends to a compatible assignment: choose neighbor labels by local support and induct outwards; distinct subtrees have no shared vertex. Separate components independently. Conversely the set of all labels used in compatible words satisfies each local support clause. Full mask count is product of domain sizes; nonfull count is
sum_{p in D_0} |{q in D_1:p∩q=empty}| |{q in D_3:|p∪q|<=3}| |{q in D_5:p∩q=empty}|.
Thus union of eight nonempty mask groups supplies exact per-position projections of the abstract legal-word relation in the ambient column families. Empty groups need not participate. This is not a claim all reconstructed words occur simultaneously in a continuous cover.

Generalize to 2r positions, r>=3, with opposite relation distance r, and F occupying one parity except at most one hole. For r odd, surviving free positions have a star (or no edges) because opposite pairs cross parity. For r even>=4, opposite pairs among free parity positions form a matching; extra hole-star joins two distinct matching components, still a forest. At r=2 the two free neighbors are themselves opposite, so excluded from statement.

For two holes and odd r>=5, let their displacement modulo 2r be even. Each has free-neighbors at offsets {-1,+1,r}. The intersection of two such sets has two points exactly at separation r−1 or r+1, one point at ±2, none otherwise. Therefore the free constraint graph contains a cycle exactly at separations r±1; it is a four-cycle with dangling leaves. At r=3 two holes are outside source's at-least-two-F restriction. First new odd half-turn is r=5, with holes0,4 in decagon.

Hostile with same five colors and source relations: F at2,6,8, domains (bitmasks) at0..9:
[[3,5],[12,18],[32],[10,20],[9,17],[10,20],[32],[3],[32],[12,18]].
The 0--9--4--5--0 cycle alternates disjointness and union<=3. On ordered two-element domains corresponding bijections have parity (0,0,1,0). All 48 marked relation support checks pass, yet XOR odd, so no complete word. Direct 64-choice enumeration confirms zero. First 3-to-5 half-ring extension with two missing parity positions needs joint cycle mark. Abstract extension, not new real plane obstruction.

## 2. Antipodal sector graph: every collision-free crown clock reduces to one odd cycle
Assume only m-sector partition of direction circle (m>=3), each width w_i strictly between 0 and pi, as proved by source at a crown. For theta away from finitely many boundaries select two sector interiors containing theta and theta+pi, necessarily distinct. Use theta modulo pi; make undirected edge between two labels, weighted by angular measure of corresponding theta set. This is the **antipodal overlap graph**, not source's interface or blocker graph. For contacts take theta perpendicular to contact direction to read the two sectors crossing its sign boundary.

Let r be the number of antipodal pairs of sector boundary marks. Then:
- r=0: connected with m vertices, m edges, unique cycle odd.
- r>0: forest of exactly r components, m vertices, m-r edges.
- Sector widths are weighted degrees, all weights uniquely recoverable from widths and named graph. Tree components have equal width sums on their bipartition sides. In unicyclic case strip leaves then solve unique odd-cycle alternating system dividing by 2.

Proof: projected onto circumference pi, m boundary marks have exactly m-r distinct positions. Between them unordered pair constant. Specific pair cannot occur on two disconnected cells: on original circle its oriented overlap is I_i∩(I_j−pi), intersection of two arcs each shorter than pi, connected if nonempty. Unoriented opposite overlap is antipodal translate, giving one cell modulo pi. Thus m-r edges. Every sector occurs for an open set of theta, and occurrence set is projection of <pi arc, still connected. At projected boundary with one original mark precisely one endpoint changes, so adjacent cells share vertex. At projected antipodal pair both endpoints change and no sector occurs through transition. Consequently r=0 all cells form one connected sequence; r>0 the r intervals between simultaneous changes give connected vertex-disjoint sequences, no vertex crossing a simultaneous change. Edge counts prove trees or one unicyclic component.

In collision-free case suppose bipartite. At each simple boundary transition common endpoint fixed bipartition color, forcing old and new changing endpoints same color. Traversing all physical boundaries gives every successive sector same bipartition color, contrary to nonempty edges. Hence unique cycle odd.

Sector participates precisely while theta mod pi lies in projected interior (length w_i), proving weighted degree equals w_i. Leaf edge weight equals leaf width, subtract from neighbor. On odd remaining k-cycle adjusted degrees d_i and x_i edge i to i+1 obey x_i+x_{i-1}=d_i and
2x_i=sum_{j=0}^{k-1}(-1)^j d_{i-j}.
Same unsigned incidence inversion as square-sum odd cycle constraints. For tree balanced width necessary/sufficient for real edge solution, positivity still required. Actual positive overlap weights already geometric, hence automatically positive. Not a claim arbitrary graph weight systems realize a crown.

Examples in units pi/L:
- square L=2, widths1,1,1,1: two antipodal edges.
- generic four-sector L=4, widths2,1,2,3: triangle plus leaf, all four edge weights1.
- regular five-sector L=5, widths2,2,2,2,2: C5 (pentagram labels), edge weights1.
- alternate five-sector L=5, widths2,1,1,2,4: triangle plus two leaves.
- regular seven-sector L=7, widths2,2,2,2,2,2,2: C7. Widths2,2,1,1,2,2,4 at L=7 give C5; widths2,1,1,1,1,2,6 yield C3.
Perturb an antipodally balanced square from collision strata and the forest becomes an odd cyclic core. Regular even m matching; regular odd m cycle. The 3/5/7 odd sequence is an exact consequence of parity and sector widths, not proof of Fermat-prime finiteness or Platonic-solid classification. Same incidence law can be tested on *projected* rhombus/square faces of cubic and BCC/FCC structures; angular chart, not 3D isometry.

## Exact replay
All m=4,5,7 boundary subsets containing zero, circumference 2L, L=3..9, gaps<L. All 23,381 banks satisfy graph counts, bipartite vs odd core, weighted margins, recovery by leaf elimination and alternating half sums. 504 generic four-sectors have C3 core; 1260 generic five-sectors C3 and126 C5; 1260 generic seven-sectors C3,756 C5,36 C7. Finite grid counts, not probability law on continuous crowns.

~~~js
const pop=x=>x.toString(2).replace(/0/g,"").length;
const D=[[3,5],[12,18],[32],[10,20],[9,17],[10,20],[32],[3],[32],[12,18]];
let supports=0,global=0;
for(let i=0;i<10;i++)for(let p of D[i])for(let d of [-1,1,5]){let j=(i+d+10)%10;if(!D[j].some(q=>d===5?pop((p|q)&31)<=3:!(p&q)))throw Error("support");supports++}
function dfs(i,w){if(i===10){if(w.every((p,j)=>!(p&w[(j+1)%10])&&pop((p|w[(j+5)%10])&31)<=3))global++;return}for(let p of D[i])dfs(i+1,[...w,p])}
dfs(0,[]);if(supports!==48||global!==0)throw Error("hostile");
let stats={},checks=0;
for(let L=3;L<=9;L++)for(let mask=1;mask<(1<<(2*L-1));mask++){
 let m=1+pop(mask);if(![4,5,7].includes(m))continue;let b=[0];for(let i=1;i<2*L;i++)if(mask>>(i-1)&1)b.push(i);
 let w=b.map((x,i)=>(b[i+1]??2*L)-x);if(w.some(x=>x>=L))continue;
 let r=b.filter(x=>x<L&&b.includes(x+L)).length,a=Array.from({length:m},()=>new Set()),E=new Map(),key=(i,j)=>[i,j].sort((x,y)=>x-y).join(",");
 const pos=x=>b.findLastIndex(t=>t<=x);
 for(let t=0;t<L;t++){let i=pos(t+.5),j=pos(t+L+.5);if(i===j)throw Error("loop");let k=key(i,j);E.set(k,(E.get(k)??0)+1);a[i].add(j);a[j].add(i)}
 let seen=new Set(),cc=0,bip=true,colors=new Map();
 for(let i=0;i<m;i++)if(!seen.has(i)){cc++;let q=[i];seen.add(i);colors.set(i,0);while(q.length){let x=q.pop();for(let y of a[x]){if(!seen.has(y)){seen.add(y);colors.set(y,1-colors.get(x));q.push(y)}else if(colors.get(y)===colors.get(x))bip=false}}}
 if(E.size!==m-r||cc!==(r||1)||bip!==(r>0))throw Error("structure");
 for(let i=0;i<m;i++){let s=0;for(let j of a[i])s+=E.get(key(i,j));if(s!==w[i])throw Error("margin")}
 let ac=a.map(s=>new Set(s)),W=w.slice(),rec=new Map();
 for(;;){let i=ac.findIndex(s=>s.size===1);if(i<0)break;let j=[...ac[i]][0];rec.set(key(i,j),W[i]);W[j]-=W[i];W[i]=0;ac[j].delete(i);ac[i].clear()}
 let core=ac.filter(s=>s.size).length;if(core){let start=ac.findIndex(s=>s.size),cycle=[start],prev=-1,u=start;for(;;){let v=[...ac[u]].find(x=>x!==prev);if(v===start)break;cycle.push(v);prev=u;u=v}if(cycle.length!==core||core%2!==1)throw Error("core");for(let i=0;i<core;i++){let sum=0;for(let j=0;j<core;j++)sum+=(j%2?-1:1)*W[cycle[(i+core-j)%core]];rec.set(key(cycle[i],cycle[(i+1)%core]),sum/2)}}
 if([...E].some(([k,v])=>rec.get(k)!==v))throw Error("weight reconstruction");
 let label=m+":"+r+":"+core;stats[label]=(stats[label]??0)+1;checks++;
}
if(checks!==23381)throw Error("census");
console.log({supports,global,checks,stats});
~~~

Prior links: [square-sum ports and core cuts](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/square_sum_ports_20261023/README.md); [Cassidy–Kempner 23 branch clock](https://github.com/eliottcassidy2000/each-problem/commit/023bed8056773c7494eb7a23379bbbbca4478e06); [HN rhombus height and sphere semiorder charts](https://github.com/eliottcassidy2000/each-problem/commit/3dfc5a4d53cf0252565c937b2e46bc7db58ad6af); [dual flood traps](https://github.com/eliottcassidy2000/each-problem/commit/278c58f9abb0c7ead372ab08cd1d2acd445dc5cd). In both new results topology of auxiliary graph identifies point where local constraints become global. No completion of Chan–Pak, Collatz, or Fermat primes follows.
