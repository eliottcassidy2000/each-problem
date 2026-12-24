# S189 — Exact two-scale safe-stick/body fusion, and partitioned Farey completion

Named rotation 2374, [source S189](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-carrier-fusion-switchboard-codex-s189.md), HYP-3026/LTI-173. Its finite fusion switchboard asks for a safe-stick length / safe-body mass carrier. We prove the **entire rescaled interval-length multiset** has an exact affine-periodic law under arbitrary integral dilation of a fixed second constellation of speeds. This retains internal fast-speed correlations, not an independence assumption.

## 1. Exact all-order two-scale barcode

For a nonempty finite set A of positive integer speeds, at threshold h=1/N (N≥3), put

    G_A={t∈(0,1): ||at||>h for every a∈A} = disjoint union of (l_j,r_j),
    S_A=Σ_j(r_j−l_j), L_A=max_j(r_j−l_j).

All endpoints rational; if G_A empty there is no strict safe point for any extension, so suppose G_A nonempty. Define G_B, S_B, L_B analogously for another nonempty fixed integral set B; assume G_B nonempty (otherwise the dilation has no safe time). Let P be any positive integer making every P l_j and P r_j integral, and W0=ceil(1/min_j(r_j−l_j)). For w≥W0, let M_w be the multiset of lengths of ALL components of G_{A∪wB}, each multiplied by w. Write M_B for the unscaled component-length multiset of G_B.

**Exact law:**

    M_(w+P) = M_w ⊎ (P S_A) copies of M_B.

Here P S_A is an integer. The theorem works for any w≥W0, with or without duplicate speeds; if distinctness is needed take w>max A. Thus the full normalized barcode is one periodic bounded collection of endpoint fragments plus linearly many copies of a fixed internal fast barcode. No assumption of independence between speeds within B.

Proof. Scale each slow gap by w, obtaining I=(w l,w r). Intersect it with every integer translate of each fast gap J=(u,v) of G_B; all such intersections are disjoint open intervals, and precisely the scaled strict safe components. A full copied J lies in I iff

    ceil(w l−u) ≤ k ≤ floor(w r−v).

Since w(r−l)≥1>v−u, the raw integer count is nonnegative, and increases by exactly P(r−l) under w→w+P (both endpoints translate by integers). Any two truncated endpoint pieces depend only on the two fractional endpoint phases. They cannot be the same fast component because scaled I has length at least 1 and every fast gap has length <1. Those phases are unchanged when w changes by P; the clipped fragments, including zero-length equality cases, are therefore identical. Summing this exact operation over slow gaps and all named fast components proves the multiset identity.

Consequences:
- component count increases by P S_A times β₀(G_B).
- scaled body mass w S_{A∪wB} increases by P S_A S_B. Hence S_{A∪wB}=S_A S_B+O(1/w), with **exact periodic residual** w(S_{A∪wB}−S_A S_B).
- if some slow gap has w L_A≥1+L_B, it contains a full copy of a largest fast gap. The largest stick is then exactly L_B/w. In particular a single tail B={1} has largest stick (1−2h)/w, so sufficiently high-tail unnormalized barcode shape recovers w itself, rather than a magnitude-free zipper.
- more precisely, for each residue class modulo P the first full stick from a fast longest gap J is obtained by evaluating the raw count above at the initial w0 and increasing it by P(r−l) per period until ≥1; minimize over slow gaps and longest fast gaps. This gives exact entrance thresholds, not a heuristic height cutoff.

The familiar one-tail bound is recovered from periodic zero-mean primitives: |S_{A∪wB}−S_A S_B|≤g S_B(1−S_B)/w for g slow gaps, because the primitive of the fast indicator minus its mean has range at most S_B(1−S_B) over a period. This is a deterministic bound on body-mass reconstruction even when endpoint phases are correlated. If P is known, S_A is a multiple of 1/P and S_B>0, so once w>2g(1−S_B)P the actual body mass divided by S_B rounds uniquely to S_A on the 1/P lattice.

For the S188 hostile core A={1,..,12}, N14: 12 gaps, shortest 1/588, longest 1/168, P=388080, S_A=6617/194040. On a single tail, scaled barcode adds exactly 13234 full 6/7 sticks every P in w once w≥588. Exact first occurrence of a full tail stick is w=155; last failure is w=296 (check integer centers up to the universal cutoff 312= (13/7)·168), so w≥297 gives exact maximum length 6/(7w). This shows why the finite source fusion signature, which includes actual longest-bar length (and explicit status), can distinguish high-tail collisions without supplying an independent magnitude-free proof.

## 2. Exact controls

240 single-tail period/histogram checks (eight cores, thirty consecutive tail values each), using direct intersections versus compact endpoint formula:
| A | P | W0 | new full sticks per P | slow gaps |
|---|---:|---:|---:|---:|
|1,2,3|84|10|58|4|
|1,2,4|56|7|40|4|
|2,3,5|420|35|272|8|
|1,3,4|168|24|110|6|
|1,5,6|420|140|262|10|
|1,3,7|294|74|188|9|
|1,2,5,6|420|140|242|10|
|2,3,4,5|840|56|484|10|
Additionally 240 direct multiscale period steps across twenty (A,B) panels: A={1,2,3},{1,2,4},{2,3,5},{1,3,4},{1,5,6}, B={1},{1,2},{2,3},{1,3,4}; all exact histograms satisfy the multiset identity. For A={1,2,3}, P=84, W0=10, P S_A=58; the different fast templates have 1,2,4,6 components respectively, so one period adds 58 copies of their *entire* barcode.

## 3. Branch partition accelerates twelve-shell exact search

[The S187 saturated zipper](https://github.com/eliottcassidy2000/each-problem/commit/58363d5604ff63ef6ca8eda86d9f8dfc2afec250) gave complete gap menus and transversal veto. Branch into disjoint completion families instead of repeatedly choosing a different ordering of the same prospective speeds: if chosen ordered exact menu is (z_1,...,z_s), split by the first member belonging to the real completion. Branch z_i adds z_i and forbids z_1,...,z_(i−1) for the rest of that branch. This is exhaustive and disjoint because a completion must contain at least one menu member. It is safe to omit a z_i when the transversal test shows no feasible r−1 remainder. The finite forbidden set is part of the state, in addition to saturated minima and actual half-gap list. Dominance: at the same fixed F,m and (A,G,r), a previous state with a subset of forbidden speeds subsumes a new state with a superset. We never silently discard unresolved branches. At each selected step the positive-mass rule automatically prevents inserting an already used speed. The code uses up to 8 complete interval menus, exact OR-state cover minimum, compiled bad-neighbor multiple thresholds, and direct one-slot center intersection.

[Standalone exact JS solver and progress checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/a24081bcec1d9078b980ac9cfff652111291e907).

Control k10: 2084 inventories, **41988** nodes, 19274 transversal vetoes, 0 hits or unresolved. This improves S187's 156000, retaining same verified closure. The maximum generated speed remains 173; the bound2240 includes inspected short-gap menus, not inserted speeds.

Twelve-shell r≤5: **ALL 4283 inventories excluded**, 247536 nodes, 119971 transversal vetoes and 81872 empty-menu exits, zero hits/unresolved. Largest generated speed216. This leaves just the 27 initial r6 inventories from S187's census. No 12-shell global claim until these are resolved. The remaining r6 replay is still underway; the latest proven global necessary fence remains 82 arcs. Each r6 inventory is a concrete 7-speed core, so no unnamed or unbounded coordinate is discarded.

## 4. Compact exact histogram replay

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a,red=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sub=(a,b)=>red(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),norm=p=>red(...p).join("/"),add=(p,k)=>[p[0]+k*p[1],p[1]];
function subtract(G,z){let out=[];for(let [l,h]of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(cmp(b,h)>=0)break;if(cmp(b,a)>0)out.push([a,b]);if(cmp(c,a)>0)a=c;if(cmp(a,h)>=0)break;}if(cmp(a,h)<0)out.push([a,h]);}return out;}
function gaps(A){let G=[[[0,1],[1,1]]];for(let z of A)G=subtract(G,z);return G;}
function hist(S,F,w){let H={};for(let[l,r]of S){let a=[l[0]*w,l[1]],b=[r[0]*w,r[1]];for(let k=Math.floor(a[0]/a[1])-1;k<=Math.ceil(b[0]/b[1])+1;k++)for(let[u,v]of F){let x=add(u,k),y=add(v,k);if(cmp(x,a)<0)x=a;if(cmp(y,b)>0)y=b;if(cmp(x,y)<0){let z=norm(sub(y,x));H[z]=(H[z]||0)+1;}}}return H;}
let tests=0;
for(let A of [[1,2,3],[1,2,4],[2,3,5],[1,3,4],[1,5,6]])for(let B of [[1],[1,2],[2,3],[1,3,4]]){let S=gaps(A),F=gaps(B),P=1,W=0,C=0,Q={};for(let[l,r]of S){P=P*l[1]/gcd(P,l[1]);P=P*r[1]/gcd(P,r[1]);let L=sub(r,l);W=Math.max(W,Math.ceil(L[1]/L[0]));}for(let[l,r]of S){let L=sub(r,l);C+=P*L[0]/L[1];}for(let[u,v]of F){let z=norm(sub(v,u));Q[z]=(Q[z]||0)+1;}if(!Number.isInteger(C))throw Error("mass");
let start=Math.max(W,Math.max(...A)+1);for(let w=start;w<start+12;w++){let a=hist(S,F,w),b=hist(S,F,w+P);for(let[z,n]of Object.entries(Q))b[z]=(b[z]||0)-C*n;let canon=x=>JSON.stringify(Object.entries(x).filter(z=>z[1]).sort());if(canon(a)!==canon(b))throw Error("period");tests++;}}
console.log(tests);
```

## 5. Recombination

[S41 observer translation phase](https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b) keeps actual endpoints and their rational shifts; [S33 homometric power-spectrum obstruction](https://github.com/eliottcassidy2000/math/commit/659438262400f30166e7ca543b8a10653c9240f0) shows why one should retain whole geometric length spectra rather than aggregate Fourier magnitude; [S43 phase-sensitive far-tail spectrum](https://github.com/eliottcassidy2000/math/commit/708135ab9997f9898c9017487a2c24bb2706a494) is extended from a maximum-height tail profile to the complete strict-gap barcode at arbitrary grouped fast scales.

Peer [Klein two-coordinate CRT phase compression](https://github.com/eliottcassidy2000/each-problem/commit/6f3444e79356294c14f397112bbff4fc37e25e2a) keeps shared coordinates before optimizing independent local rows; our slow endpoints fix the common phase, and the entire internally correlated fast template is copied—not reduced to independent runners. Peer [Parmenides max-closure of repeated template words](https://github.com/eliottcassidy2000/each-problem/blob/9cf1b50bed432c0e7a1fa91f86c1b5bbb2e55756/research-index/math-transfer-5335-5337-all-template-max-closure.md) similarly proves simultaneous admissibility before multiplying counts; our disjoint interval tiling gives a simpler literal geometric instance. Peer [Heraclitus exceptional inertia phase intersection](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e67ce828771f6926e6d71e5a47a448f2a0c1996b) motivates keeping marked phase and orbit information; no purported equivalence to shtuka descent.

No unrestricted LRC proof; exact remaining Farey search continues.
