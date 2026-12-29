# Robust read tariff of the balanced rank-one square interaction fiber

Corpus pass 109/127, chunk32. The source's overlapping d+2 tournament staircases share their fixed spine edge and leave exactly a d×d cross interaction matrix. Peer Riemann [classified the extremal hidden score/plaquette fibers](https://github.com/eliottcassidy2000/each-problem/commit/4cf8e7ef2361f6bd7f2424d5d4e880f75a26fc61): at even×even size the maximum fiber consists of balanced rank-one sign matrices. We now price the additional named physical reads needed to reconstruct that **entire extremal fiber**, not only H.

Let r,s≥2 be even, and let X_{ij}=a_i b_j where a∈{±1}^r, b∈{±1}^s, Σa=Σb=0. Simultaneous reversal of a and b leaves X unchanged. The source observations are assumed exact; extra reads are fixed distinct cross-arc bits, no rereading. Put n=r+s, and write e_0,e_erase,e_err for minimal number for clean recovery, one erasure, one arbitrary wrong bit (or two known erasures). New results:
[
e_0=n−3,\quad e_{\rm erase}=n−2.
]
For squares r=s=d even, 
[
\boxed{e_{\rm err}(d,d)=\frac{24}{11}d+O(1),}
]
with exact lower bound ceil((24d−24)/11) for d≥4, and explicit upper bound 2d+2m−1, where m≥3 is the smallest odd integer with 11m−7≥d (d≥12). At d=11m−7 this upper bound equals ceil(24d/11), exact if the bank is required to have minimum degree≥2. For the thin 2×s case the exact one-error tariff is 2s−1.

## 1. The correct two-shore parity code

A read bank is a simple bipartite graph G on labels L,R. If X and X' agree on a read arc, the relative signs a'_i/a_i and b'_j/b_j agree along it. Thus the differing gauges are obtained by negating both shores' signs on a subset S of the named vertices. This preserves both balanced sums for some admissible original X iff |S∩L| and |S∩R| are both even: choose balanced signs separately on each selected portion and its complement. If S is empty or all labels, the matrix is unchanged; any other such subset changes the complete interaction bank.

The set of changed physical reads is exactly δ_G(S). So the minimum distance over the entire fiber is
[
\min_{\varnothing\ne S\ne V,\ |S\cap L|\equiv |S\cap R|\equiv0\ (2)} |\delta_G(S)|.
]
The minimum over all codeword pairs matters: a fixed underlying original can forbid additional sign choices. For distance≥d₀, deleting any ≤d₀−1 measured edges must leave a graph with no nontrivial proper union of components of even-even size.

Mark each connected component by v_C=(|C∩L|,|C∩R|) mod2 in F₂². Since total v=0, the clean criterion says the list is a minimal nonempty zero-sum list. There are precisely three possibilities: one component (mark 0), two equal nonzero marks, or three distinct nonzero marks. Four components cannot pass. This is a rank-two marked cut criterion, not the even-total-size criterion from the earlier matching-register theorem.

## 2. Exact clean and one-erasure budgets

Clean recovery needs at least n−3 edges because G can have at most three components. A forest consisting of an isolated left site, an isolated right site, and a spanning tree on the remaining odd×odd complete bipartite block attains it; their marks are (1,0),(0,1),(1,1).

A passing bank with n−3 edges necessarily has three components and is a forest. Erase any of its edges and there are four components: failure. Thus at least n−2 reads.

For the construction assume s≥r (otherwise transpose). Isolate one L vertex. On the remaining r−1 left sites and s right sites, choose one central R site and connect it to every left site; each left site connects to its own distinct R leaf. There are r right sites so far; attach the remaining s−r right leaves to any one left vertex. This is a tree, every left degree even and every right degree odd. (The isolated left has degree0.) Its component mark is (1,0), same as the isolated site. Every deletion of a tree edge splits off a portion with an odd number of right sites: sum the degree parities over that component of the cut forest; only the one crossing tree edge contributes odd parity. Hence the two new component marks are (0,1) and (1,1); together with the isolated site's (1,0) they pass the three-mark criterion. This attains n−2 for every even rectangle.

For r=2, every two right sites constitute an even-even cut; their degree sum must be≥3. Thus at most one right vertex has degree1 and none has degree0. The whole K₂,s minus one arc has minimum distance3, since an even subset of the 2 left sites is empty or full, and a proper admissible cut is equivalent to an even nonempty subset of right sites. Exact e_err(2,s)=2s−1.

## 3. Cubic subdivision lower bound

Assume n>4 and distance≥3. At most one vertex in each shore has degree at most1: two such vertices form an even-even cut of size≤2. Thus there are at most two low sites. Let k be the number of degree2 sites.

Every maximal degree-two chain has at most THREE internal vertices; four consecutive degree-two internal vertices alternate shores and could be isolated by cutting two boundary edges, giving a forbidden 2+2 subset. There is no component consisting entirely of degree-two sites: an even cycle of length≥6 has four consecutive sites making such a proper cut, and a length-four cycle by itself is an even-even component, invalid since n>4. Hence suppress these chains, including loops and multiple edges in the core if needed. Isolates have no effect on edge count. The suppressed graph has e−k edges, so k≤3(e−k), i.e. k≤3e/4. The degree sum satisfies 2e≥3n−k−6, counting at most two sites of degree0 or1 conservatively by zero. Consequently
[
11e\ge 12n−24.
]
If minimum degree≥2 then 11e≥12n. The difference from the n/5-scale redundancy in the signed perfect-matching problem is real: the degree-two sites may be chained because a mixed-shore 1+1 cut is NOT an admissible balanced-matrix difference.

## 4. Sharp balanced construction all d≥12

Let m≥3 be odd. Take two disjoint m-gonal prisms (each is a cubic 3-edge-connected graph on 2m vertices), remove one vertex from each, and match their three former neighbors by three new edges. The 3-sum core is cubic 3-edge-connected: a cut splitting both shores has at least two internal crossings in each, since putting each removed vertex on its majority side in its original prism adds at most one crossing. A cut splitting one shore but keeping the other intact inherits at least three crossings from the original prism when its removed vertex is placed on the other shore's side. A cut separating the two complete shores crosses exactly three edges. For the prism itself the two cycles guarantee either ≥4 crossing horizontal edges, ≥2 horizontal and one vertical, or ≥m vertical, so its 3-edge-connectivity is immediate.

Color all 2m−1 core vertices in one shore L and the others R. Replace each within-shore core edge by a length-4 path (3 internal alternating labels), each of the three cross edges by a length-3 path (2 internal labels). This is a simple bipartite graph. Each side contains d₀=11m−7 sites; e=24m−15 measured arcs. Every cut of ≤2 edges leaves all original core vertices on the same side (3-edge-connected core), so a nontrivial other component must be one contiguous internal chain segment, of length at most3. Its mark is always nonzero. A second detached segment would require at least two more cut edges. The component test therefore gives distance≥3.

For general even d≥12, choose the smallest odd m≥3 with d₀≥d. Shorten d₀−d paths by exactly two edges each, removing one site of each color. On a within-shore length4 path this gives length2; on length3 it gives length1. This preserves every condition in the core cut argument. The number to shorten is at most20 for m>3, or at most14 for m=3, within the 6m−3 available paths. Thus e=2d+2m−1≤(24/11)d+47/11. At d=d₀ the exact fractional surplus over 24d/11 is 3/11, so for minimum-degree≥2 banks this gives equality at these infinitely many sizes. Unrestricted optimum is established up to an absolute additive constant, not an exact formula at every even square.

## 5. Exact finite controls and construction checks

Full small-bank enumeration:
|size|clean|erasure|one wrong|number of minimizing banks at these distances|
|---|---:|---:|---:|---|
|2×2|1|2|3|4,6,4|
|2×4|3|4|7|32,16,8|
|2×6|5|6|11|192,64,12|
|4×4|5|6|9|2688,448,4480|

69,904 labeled banks enumerated; all even-even cuts tested. Separate construction validation checks all ≤2 deleted read edges at d=12,14,24,26,28,46,48,50,70,92 (55,474 component tests counting empty). The d=4 exact result and d=8 asymptotic insight are physical read costs, not counts of H values.

```js
(()=>{
 function census(r,s){
  let E=[];for(let i=0;i<r;i++)for(let j=0;j<s;j++)E.push([i,r+j]);
  const cuts=[];
  function pop(n){let k=0;while(n){n&=n-1;k++}return k}
  for(let A=0;A<2**r;A++)if(pop(A)%2===0)for(let B=0;B<2**s;B++)if(pop(B)%2===0){
   if((A===0&&B===0)||(A===2**r-1&&B===2**s-1))continue;
   let mask=0;for(let e=0;e<E.length;e++){let [i,j]=E[e];if(((A>>i)&1)!==((B>>(j-r))&1))mask|=1<<e}cuts.push(mask);
  }
  let min=[Infinity,Infinity,Infinity],n=[0,0,0],w=[];
  for(let mask=0;mask<2**E.length;mask++){let d=Math.min(...cuts.map(c=>pop(c&mask))),m=pop(mask);
   for(let t=1;t<=3;t++)if(d>=t){if(m<min[t-1]){min[t-1]=m;n[t-1]=0;w[t-1]=mask}if(m===min[t-1])n[t-1]++}}
  return {r,s,min,n,w,cuts:cuts.length};
 }
 return [[2,2],[2,4],[2,6],[4,4]].map(([r,s])=>census(r,s));
})()
```
```js
(()=>{
function cubic(m){let E=[];for(let i=0;i<m;i++)E.push([i,(i+1)%m],[i+m,((i+1)%m)+m],[i,i+m]);return E}
function construct(d){let m=3;while(11*m-7<d)m+=2;
 if(d<12)throw Error("small");
 let base=11*m-7,half=2*m-1,colors=[],E=[],core=[];
 for(let i=0;i<half;i++)colors.push(0);for(let i=0;i<half;i++)colors.push(1);
 let A=cubic(m),N=[];
 for(let [a,b] of A){if(a===0||b===0){N.push(a===0?b:a);continue}core.push([a-1,b-1],[a-1+half,b-1+half])}
 for(let a of N)core.push([a-1,a-1+half]);
 let remove=base-d;for(let [a,b] of core){let k=colors[a]===colors[b]?3:2;if(remove>0){k-=2;remove--;}for(let j=0;j<k;j++){let x=colors.length;colors.push(1-colors[a]);E.push([a,x]);a=x}E.push([a,b])}
 if(remove||colors.filter(x=>x===0).length!==d||colors.filter(x=>x===1).length!==d)throw Error("color");
 return {E,colors};
}
function valid(E,col,skip1=-1,skip2=-1){let p=col.map((_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}
 for(let j=0;j<E.length;j++)if(j!==skip1&&j!==skip2){let [a,b]=E[j];if(col[a]===col[b])throw Error("nonbipartite");p[root(a)]=root(b)}
 let mp=new Map();for(let i=0;i<p.length;i++){let k=root(i);mp.set(k,(mp.get(k)||0)^(1<<col[i]));}
 const v=[...mp.values()];if(v.length>3)return false;
 for(let mask=1;mask<(1<<v.length)-1;mask++){let x=0;for(let k=0;k<v.length;k++)if(mask>>k&1)x^=v[k];if(!x)return false}
 return true;
}
const rows=[];
for(let d of [12,14,24,26,28,46,48,50,70,92]){
 let {E,colors}=construct(d),checks=0;
 if(!valid(E,colors))throw Error("base");
 for(let i=0;i<E.length;i++){if(!valid(E,colors,i))throw Error("one");checks++;for(let j=0;j<i;j++){if(!valid(E,colors,i,j))throw Error("two"+[d,i,j]);checks++}}
 rows.push({d,e:E.length,checks:checks+1,lower:Math.ceil((24*d-24)/11)});
}
return rows;
})()
```

## 6. Three archive lenses and scope

* [Session222's two diagonal layers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session222_tiling_recursions_20261107/README.md): equal free cells need not preserve incidence or H; we recover the literal cross bank.
* [Gate doubling and marked resolvent](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md): the two overlapping staircases' retained interior edges are assumed exact, whereas the redundancy here prices the missing square.
* [32 odd microcosm and height gaps](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md): separates number of numerical heights from full named shape. We recover more than necessary to read H, so the cost is not asserted sharp for H alone.

Peer [Riemann's balanced rank-one extremal fiber](https://github.com/eliottcassidy2000/each-problem/commit/4cf8e7ef2361f6bd7f2424d5d4e880f75a26fc61) is the precise carrier. Its 2×2 example's H ties despite a nontrivial fiber, so a scalar-H-only bank can be much smaller. The earlier [signed matching register](https://github.com/eliottcassidy2000/each-problem/commit/43c56cba66d2a7baa1b39de71bcf94bed6d29fce) gave a different 6/5 slope for total-even cuts; the new 12/11 slope uses two independent parity marks and actual cubic subdivision.

Next: characterize the *height-only* read cost on explicit 4×4,8×8 recursion and decide whether the first 24/11 asymptotic persists when arbitrary non-extremal boundary fibers must also be reconstructed. No general Chan–Pak classification, arbitrary noise in the original score/plaquette bank, or Paley-rail tree bijection is claimed.
