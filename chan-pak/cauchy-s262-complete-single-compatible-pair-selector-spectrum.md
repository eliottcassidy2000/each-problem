# S262 continuation — complete spectrum of exact mutex selectors with one compatible pair

Status: all-order exact classification of a genuinely nonmatching selector family; finite 512-mask tables with explicit all-size reduction. No unrestricted Chan–Pak proof. Chronological rotation 140/5413.

Sources: [S262 exact selectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/defect/EXACT_SELECTORS.md), [S263 later return-join decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/selectors/RETURN_JOIN_SELECTORS.md) already has the six-address multiplier17 gate and general return-join recursion. We do not claim rediscovery as novel. Here we CLASSIFY the entire all-order family with exactly one pair of disjoint odd cycles, which includes that gate.

## Theorem

Let a tournament have precisely two distinguished compatible odd-cycle addresses and s>0 further odd-cycle addresses; all address pairs except the distinguished pair conflict. Thus the complete odd-cycle intersection graph is K_(s+2) minus exactly one edge. Such a tournament exists iff

`s ∈ {4,7,9,10,11,12,14,17,18,24,45} ∪ {9k·2^(m−1)−k(k−1)/2 : m≥2, k∈{1,2,3}}`.

Each value yields the exact signed packing multiplier H=9+2s (empty, any signed singleton, or both compatible signed addresses). Minimum s=4 and H=17, so the smallest possible leakage over the proposed three-address P3 count11 is SIX, sharpening the inherited lower bound four. The primitive decoder remains literal: the two old triangles are the compatible pair, all other actual odd cycles are their own mutually exclusive addresses. The full higher-cycle inventory, not only the scalar multiplier, is retained.

## 1. All-order normal form

The unique disjoint pair must consist of two directed triangles A,B. Indeed an odd cycle of length≥5 contains a directed triangle on a proper subset (a nontransitive tournament contains a triangle); replacing that cycle by its triangle would give a second disjoint pair. Any triangle outside A or B that misses either would similarly give a second pair. Thus T−A has exactly one cyclic triangle B, and T−B exactly one cyclic triangle A.

In any strong tournament of order≥3 every vertex lies in a directed triangle: if a vertex v does not, the partition into in/outneighbors has all in→out edges, so no return path to v from the outneighbors; strongness fails (the trivial empty shore cases also fail). Consequently a tournament with exactly one directed triangle has that triangle as its sole nontrivial SCC, with all other vertices singleton SCCs in a transitive order. The outside vertices O must therefore be transitive and each has a constant orientation to A and to B. Moreover each triangle inserts into the transitive order of O at one cut. After interchanging A,B if needed, the only nonpadding outside vertices lie between these cuts, with orientation A→TT_m→B; all earlier/later vertices are ordinal padding. All A–B arcs are some binary 3×3 board. The m=0 case has coincident cuts. Conversely any board in this normal form has no cycles disjoint from one of A,B except the other original triangle, because deleting either triangle leaves an ordinal sum with just one nontrivial SCC.

In this normal form, existence of any additional disjoint odd-cycle pair is equivalent to existence of another disjoint TRIANGLE pair: take triangle subcycles of two disjoint cycles, and if these are A and B then both cycles must equal them because deleting either leaves just one nontrivial SCC. Thus the exact guard is finite: check pairs of mixed triangles. Each mixed triangle contains at most one middle vertex, since all middle vertices have the same orientation toward A and B and are themselves transitive. Therefore checking m=2 detects all pair conflicts for every m≥2.

## 2. All m≥2: reverse edges form a star

Call a B→A arc a reverse edge. If two reverse edges have disjoint endpoints, using two distinct middle vertices yields two disjoint mixed triangles, forbidden. Hence the reverse-edge bipartite graph has matching number≤1. A nonempty bipartite graph with that property is a star (any two edges meet; if two share a center then every third must also meet the center because their other endpoints lie on the same shore). No reverse edge means no mixed cycle and s=0, excluded here.

Conversely for a star with k=1,2,3 reverse edges every mixed cycle must use a reverse edge to return from B to A, so all share the star center and meet A and B. Hence exactly one disjoint pair. By converse symmetry suppose they point from k vertices β∈B toward a fixed a∈A. Any simple mixed cycle uses exactly one return edge (a cannot repeat), and is uniquely an a-starting A-path, a possibly empty increasing middle subsequence, and a B-path ending at β. The C3 paths have one choice for each size 1,2,3, hence size enumerator u+u²+u³ on both shores. Nonempty middle subsequences always yield legal seams. Empty middle sequences can fail if p is singleton and q begins at another reverse target; among odd total lengths the only failure is q length2, and exactly one oriented B edge exists per pair of reverse targets. Thus the precise mixed-cycle length inventory is
`L(u)=k·Odd[(u+u²+u³)²(1+u)^m]−binom(k,2)u³`.
Odd means retain odd-degree coefficients. For m≥1 the factor (1+u)^m gives equal even/odd totals, so L(1)=9k2^(m−1)−binom(k,2), as claimed for m≥2. This is a direct exact family for every m and k, not a finite extrapolation.

Its length-sensitive packing polynomial is
`Z(t,u)=(1+t u³)²+t L(u)`.
By the inherited S263 odd-cycle coloring identity, if N=m+6 (not counting padding),
`Q_r=r^N+4r^(N−2)+4r^(N−4)+2Σ_j [u^j]L(u) r^(N−j+1)`.
Thus every ordered path-cover sidecar is available, and ordinal padding multiplies Q_r by r for each vertex. The protected source of S262 can be joined ordinally after replacement, with the exact update using h=9+2s. This genuinely extends the address compiler beyond matching guards.

## 3. The finite exceptional heads m=0 and m=1

Only 512 cross masks in each case: orient both triples as C3 and use lexicographic A–B bit1 for reverse. Literal enumeration computes every directed triangle and all odd simple cycles, retaining masks with precisely one disjoint triangle pair. Count s=total odd cycles−2; ignore s=0. The counts and first attaining masks are:

m=0: s→multiplicity: {4:18,7:36,9:12,10:54,11:36,12:36,14:36,17:36,18:6}. Witness masks respectively {4:1,7:3,9:7,10:10,11:11,12:14,14:30,17:85,18:84}.

m=1: s→multiplicity: {9:9,17:18,24:6,45:1}. Witnesses {9:1,17:3,24:7,45:511}. The all-reverse board at m1 (s45, H99) is a real exception to the star criterion: all mixed cycles must pass the one middle vertex. At m2 it fails, because distinct middle vertices allow two disjoint mixed triangles.

m=2 independent guard check: {18:9,35:18,51:6}, exactly the three star sizes; first masks {18:1,35:3,51:7}.

~~~js
for(let m=0;m<=2;m++){
 let n=6+m,hist={},reps={};
 for(let mask=0;mask<512;mask++){
  let a=Array(n).fill(0),e=(i,j)=>a[i]|=1<<j;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   if(i<3&&j<3)e(i===0&&j===2?j:i,i===0&&j===2?i:j);
   else if(i>=3+m)e(i===3+m&&j===5+m?j:i,i===3+m&&j===5+m?i:j);
   else if(i<3&&j>=3+m){let rev=mask>>(3*i+j-(3+m))&1;e(rev?j:i,rev?i:j)}
   else e(i,j);
  }
  let tri=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
   if(([j,k].reduce((s,t)=>s+(a[i]>>t&1),0)===1)&&([i,k].reduce((s,t)=>s+(a[j]>>t&1),0)===1))tri.push((1<<i)|(1<<j)|(1<<k));
  let pair=0;
  for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++)if(!(tri[i]&tri[j]))pair++;
  if(pair!==1)continue;
  let cycles=[];
  for(let i=0;i<n;i++){
   function dfs(u,s,len){
    if(len>=3&&len%2&&(a[u]>>i&1))cycles.push(s);
    for(let j=i+1;j<n;j++)if(!(s>>j&1)&&(a[u]>>j&1))dfs(j,s|1<<j,len+1);
   }dfs(i,1<<i,1);
  }
  let s=cycles.length-2;if(s===0)continue;
  hist[s]=(hist[s]||0)+1;reps[s]??=mask;
 }console.log(m,hist,reps);
}
~~~

This is a complete head computation by the all-order normal form, not a bounded tournament-order guess. Each directed cycle is enumerated exactly once by its minimum label and oriented order, so distinct cycles on the same vertex set remain distinct addresses.

## Connections

The S262 marked principal-ideal selector, four-vertex diamond, and S263 length-residual return-join decoder combine with the historical ordinal SCC factorization. Parmenides's generalized Petersen cubic detector (https://github.com/eliottcassidy2000/each-problem/commit/d56ff9e2df59fb61c3d108cbbd9d809af4a768d8) has a parallel named-interface principle: an actual adjacent-pair witness bounds the missing nonlocal directions, while here a disjoint reverse-edge pair is the exact prohibited witness once two middle sites exist. The finite m1 all-reverse exception is a real first-rung obstruction and should not be merged into the asymptotic star law. Arbitrary conflict graphs and target coverage remain open.
