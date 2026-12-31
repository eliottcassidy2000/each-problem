# S630 transfer 2033 — the centered-hex bulk has a quantitative incidence obstruction

Read the actual archive [S630 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56291), source script/output and [reflection including its later explicit THM-432 correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/sc-complement-cosets-and-unit-distance-n21-s630.md), [HYP-2206](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2206-unit-distance-n21-centered-hex-carrier.md). The old 57=20+37 scalar decomposition is valid, but the later correction explicitly rejects its claimed triangular realization. S634 and HYP-2620's S129 audit already certify unit-spine existence and endpoint universality. [Transfer S626](https://github.com/eliottcassidy2000/each-problem/commit/77e7f905d9cb52e72d45765ab649f2249c124d9a) further certifies every named pair of endpoints and the 57-core robust-cycle extension lane. This pass is not another traceability audit: it quantifies how badly the putative centered-hex bulk fails as a literal incidence geometry.

## 1. Edge-carrier contact graph and two distinct loss measures

For a simple unit graph G with a Hamilton path P, remove P's edges to obtain the bulk graph B=G−E(P). Its edges are candidate *bulk sites*, so the exact incidence contact graph on those sites is the line graph L(B): contacts iff the two named residual edges share a physical endpoint. This is one specific, natural contact-preserving interpretation of S630's edge-carrier language, not a claim no other abstract dictionary could exist.

Write d_v=deg_G(v)−2+1_{v is a path endpoint}. Then the bulk line graph has exactly
```
|V(L)|=|E(G)|−(|V(G)|−1),   |E(L)|=Σ_v binom(d_v,2).
```
Each line-graph edge belongs to exactly one clique of bulk edges incident at v. Every clique of size≥4 in a simple line graph is such a star clique: a pairwise-intersecting family of edges not all meeting one common vertex consists of at most the three edges of a triangle.

It follows that the **exact minimum number of contact deletions making L(B) K4-free** is
```
K(B)=Σ_v [binom(d_v,2)−floor(d_v²/3)].
```
Necessity is Turán's theorem on each original star clique independently. Sufficiency: independently replace each star clique by a balanced complete 3-partite graph. Their contact-edge sets are disjoint, so there is no conflict between choices; every potential K4 lay in one original star, so every K4 is destroyed. No assertion that the resulting graph is planar or unit-distance.

For actual *distinct Euclidean points* representing the bulk sites, a stronger necessary deletion bound is
```
U(B)=Σ_v [binom(d_v,2)−u(d_v)],
```
where u(k) is the exact global planar unit-distance maximum (the small k≤7 values suffice below: 0,0,1,3,5,7,9,12). Every star is a set of d_v distinct sites and retains at most u(d_v) contacts at distance one; stars share no contact edges, so charge all defects. U is a sharp *local sum tariff*, but not necessarily simultaneously attainable by a single geometric embedding. In particular any bulk with average original bulk degree exceeding3 necessarily has an incidence K4 and cannot be faithfully represented by unit-distance contacts.

## 2. All five optimum 21-point cores, every possible spine endpoint pair

The [five actual graph6 codes](https://arxiv.org/src/2412.11914v2/anc/graph6.txt) are from [Alexeev–Mixon–Parshall's classification](https://arxiv.org/abs/2412.11914). There are 37 bulk edges in every spine, as S630 states. A centered triangular-lattice hexagon of radius k contains C_k=3k(k+1)+1 sites and 9k²+3k unit contacts (sum perimeter layers); hence the 37-site hex has exactly90 contacts.

The independently verified S626 endpoint universality ensures every one of the 210 endpoint pairs is attained in every core, not merely a formal degree assignment. Counts K,U and |E(L)| depend only on endpoints, so one finite 210-pair bank per graph exactly gives the ranges below. For any proposed bijection of bulk edges to the 37 hex sites, let D be deleted old contacts and A be added new ones. We necessarily have D≥U and A=D−(|E(L)|−90). Thus the table also computes rigorous lower bounds on the necessary edit distance D+A across all endpoint pairs. These edit lower bounds need not be attainable.

| core | line contacts range | exact K4 deletion range | necessary physical deletion tariff range | lower bound on total edits to radius-3 hex |
|---:|---:|---:|---:|---:|
|1|105–111|11–13|20–24|25|
|2|101–108|13–15|16–22|20|
|3|102–109|13–15|17–23|21|
|4|101–108|13–15|16–22|20|
|5|102–109|14–16|17–23|21|

In particular **no one of the five optimal unit graphs, under any of its Hamiltonian spines, admits a contact-preserving identification of its 37 bulk edge sites with the 37-site hex**. The 20+37 count is legitimate but requires at least 16 old incidence contacts and at least 20 total contact edits to become that hex adjacency. Even 11 is a universal clique-only deletion lower bound, since Σd_v=74 and Σ max(0,d_v−3) ≥74−63=11; the physical local profile improves it substantially. This addresses the stated S630 carrier question precisely, with the chosen incidence predicate.

## 3. All centered-hex scalar echoes in the two infinite S628 slab families

For m≥1 the proven Moser families P_m^± have bulk size 19m±1. The scalar equality to C_k holds precisely at
- plus: k≡0 or 18 (mod 19), k≥1, m=3k(k+1)/19;
- minus: k≡3 or 15 (mod 19), m=(3k(k+1)+2)/19.
These follow by reducing the literal quadratic congruence modulo19; for minus the discriminant is 11 and its square roots are ±7. The very first minus coincidence is k=3,m=2 (n=21), next k=15,m=38; the first plus coincidence is k=18,m=54. Thus there is a clean arithmetic echo infinitely often, independent of all physical contact data.

Use the explicit S628 unit spine, with full layers in descending order and the cap of 5 or6 points. For m≥2 the bulk degree histogram is
```
minus: d2:3, d3:8, d4:2m+2, d5:6m−8.
plus:  d2:4, d3:7, d4:2m+2, d5:6m−7.
```
Proof: direct unit-shell counting of the two-full-layer and cap configurations gives the initial histograms at m=2. Inserting any new interior layer adds precisely two bulk degree-four and six bulk degree-five vertices, since each has identical previous- and next-layer neighbors and the spine uses two edges at every interior vertex. The adjacent boundary vertices retain the same types of neighbors, hence the same degrees. The finite local check below supplies both data. Consequently
```
minus line edges=72m−41; K=14m−14; U=20m−22.
plus  line edges=72m−33; K=14m−12; U=20m−19.
```
At a scalar coincidence, the centered hex has 3(19m±1)−6k−3 contacts. The excess of bulk line contacts over it is 15m+6k−35 for minus, and 15m+6k−33 for plus. Yet the local physical tariffs require even MORE deletions: at least 5m−6k+13 new contacts must be added for minus, or 5m−6k+14 for plus, after the requisite old losses. Both quantities are positive at all positive coincidence parameters (substitution of m above gives a quadratic increasing beyond the first k). In the actual k=3,m=2 minus slab this means ≥18 old contact losses and ≥5 new contacts, ≥23 total edits. Thus even infinitely many exact centered-hex cardinalities do not yield incidence equivalence; a nontrivial geometric restructuring is required.

## 4. Replays

Use the actual five graph6 codes (0-based labels, identical to S626), decode and enumerate endpoint pairs:
```js
const codes=["Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ","TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV","TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj","TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\","T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"],U=[0,0,1,3,5,7,9,12,14];
function dec(c){let n=c.charCodeAt(0)-63,A=Array(n).fill(0),b=[];for(let x of c.slice(1))for(let s=5;s>=0;s--)b.push(((x.charCodeAt(0)-63)>>s)&1);let p=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(b[p++]){A[i]|=1<<j;A[j]|=1<<i}return A}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function price(d){let E=0,K=0,V=0;for(let x of d){let z=x*(x-1)/2;E+=z;K+=z-Math.floor(x*x/3);V+=z-U[x]}return [E,K,V]}
for(let code of codes){let A=dec(code),ds=A.map(pop),r=[];
 for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){let d=ds.map((x,k)=>x-2+Number(k===i||k===j)),[e,k,u]=price(d),D=Math.max(u,e-90);r.push([e,k,u,2*D-e+90]);}
 console.log(code,r[0].map((_,i)=>[Math.min(...r.map(x=>x[i])),Math.max(...r.map(x=>x[i]))]));
}
const R=[[-2,1,2,-1],[-1,-1,1,1],[-1,0,0,0],[-1,1,0,0],[-1,2,1,-2],[0,-1,0,0],[0,0,-1,0],[0,0,-1,1],[0,0,0,-1]];
const shell=new Set(R.flatMap(v=>[v,v.map(x=>-x)]).map(String)),L=a=>[[a,1,1,-1],[a,1,0,-1],[a,1,0,0],[a,1,1,0],[a,0,1,0],[a,0,0,0],[a,0,0,-1],[a,0,1,-1]];
for(let cap of [5,6])for(let m=2;m<=8;m++){let P=[];for(let a=m;a>=1;a--)P.push(...L(a));P.push(...L(0).slice(0,cap));let d=Array(P.length).fill(0);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(j!==i+1&&shell.has(String(P[i].map((v,k)=>v-P[j][k])))){d[i]++;d[j]++}
 console.log(cap,m,d.reduce((s,x)=>s+x,0)/2,price(d),d.reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{}));
}
```

Three archive lenses: [line-graph clique selectors across prescribed stars](https://github.com/eliottcassidy2000/math/commit/3ef1630bc32ffdfb87061e05f366f4365bb4eee), [line graph clique-hitting palettes via triangle-star matching](https://github.com/eliottcassidy2000/math/commit/064b37965b95f79b471bbf702afe596fbf0087c4), [Erdős 151 clique-hitting certificate for line graphs](https://github.com/eliottcassidy2000/math/commit/44c6f7279653b2c3ba08ef9b435c313bc7f3e7fd). The relevant shared structural fact is that in a line graph, actual maximal star cliques retain source-contact labels. Gauss's [named minimal direction spine banks](https://github.com/eliottcassidy2000/each-problem/commit/1becd3b8cacfc57d2f1afda8f1e5247fc3149433) keep a different physical contact register rather than a cardinality; this result quantifies the edge-incidence register that a centered-hex equality loses. Neither the global unit-distance optimum count nor the unrestricted Erdős 151 conjecture is asserted.

Independent audit reproduced the five core tables, the local layer degree histograms, both congruence classes and the addition obstruction. Substituting m, the lower necessary additions are (15k²−99k+266)/19 (plus) and (15k²−99k+257)/19 (minus); both quadratics have negative discriminant, so are strictly positive even over the reals. This is a lower bound, not a geometric edit-distance construction.
