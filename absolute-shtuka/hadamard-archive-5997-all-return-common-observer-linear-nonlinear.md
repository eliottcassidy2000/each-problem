# S5997 — all-return closure observer: exact linear rank and nonlinear alphabet

Source: [foundations of marked closure and pentagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/foundations_of_marked_closure_and_pentagon_20261209/README.md). Previous S5996 gives a sharp redundant Ferrers cut code; the source's predecessor [golden transport](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209) retains a ramified comparison defect. Support: [two-sided overlap card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-fiber-reconstruction/hadamard-two-sided-overlap-and-address-register.md).

## Exact theorem for any chain of return periods

Let 0→K→M→I→0 be a finite-dimensional equivariant sequence over F_q, T its compatible linear return. Choose periods d_1|d_2|...|d_s. Put D_i=T^{d_i}−1, A_i=D_i M∩K, B_i=D_i K, with A_0=B_0=K. Both flags decrease and B_i⊂A_i. The source's closure obstruction for a fixed observation is exactly an element of A_i/B_i; every such class is attained. A measurement is fed the actual defect a∈A_i but must use the same encoder at every scale. The decoder knows the scale and must recover a+B_i. For a linear measurement P the criterion is ker P∩A_i⊂B_i, since it may decode modulo P(B_i). For an arbitrary deterministic measurement use the natural pairwise criterion: unequal cosets inside the same A_i must have unequal reports. The exact costs are:

**Linear rank** L = Σ_i dim((A_i∩B_(i−1))/B_i).

**Arbitrary alphabet** C = 1 + Σ_i (q^(dim A_i−dim B_i) − q^(dim A_i−dim(A_i∩B_(i−1)))).

A fixed binary encoding of a nonlinear report therefore takes ceil(log_2 C) bits. These count retrieval of the full obstruction class, not merely the Boolean question of closure. Linear cost is in F_q coordinates.

## Linear proof (simultaneous flag basis)

Any two flags of subspaces admit a common adapted basis: for their intersection grid, take a complement at each intersection to the sum of its two immediately deeper intersections; by descending induction the chosen direct pieces span the grid. In that basis write a_j and b_j for the last indices for which basis vector j lies in A and B, respectively. Then 0≤b_j≤a_j≤s. A coordinate is needed exactly on b_j<i≤a_j. Project to all coordinates with b_j<a_j; this gives an encoder of rank equal to their number, which is the sum L above (count each coordinate at birth b_j+1).

For necessity, suppose a nonzero linear combination of active basis directions has zero report. Take the smallest birth among its nonzero terms, i. Every involved direction is in A_i: the earliest births are alive, and later births are still in B_i. At least one earliest-birth direction is not in B_i. The combination violates the criterion. Thus the images of all ever-active directions must be independent, even when their lifetimes do not overlap. This is the key difference from an interval-coloring receiver: a future coordinate can mask a current coordinate through the current lift ambiguity.

## Nonlinear proof (nested coset tree)

Make a conflict graph on K, joining x,y iff some i has x,y∈A_i and x−y∉B_i. At level i, refine every existing cell (a coset of B_(i−1) intersecting A_i) into the cosets of B_i contained in that intersection. All elements of separate children conflict; elements outside A_i in the old cell conflict with none of the retained descendants at this or later levels. They may reuse any child color. Earlier conflicts remain complete between separate old cells. The exact chromatic number equals the number of leaves: induction, since each refinement is a complete join of its child conflict graphs plus isolated discarded vertices. Equivalently choose a representative in each final leaf to form a clique of that size.

At i=1 there is one parent. At each i, the number of active parents is |A_i/(A_i∩B_(i−1))|, and the number of new children is |A_i/B_i|. Therefore the leaf count is precisely C. The construction also gives a decoder: a word in A_i belongs to exactly one live child at level i, which is determined by its eventual leaf color. Discarded vertices can inherit any color descended from their last cell. No hidden use of independent local lifts occurs.

## Explicit unbounded separation on one Jordan chain

Take characteristic p, M=F_p[N]/(N^{p^h+1}), T=1+N, K=NM, I=M/K. At period p^j, j=0,...,h, D=N^{p^j}, A=N^{p^j}M, B=N^{p^j+1}M. The apparent obstruction dimension is exactly ONE at each return. The next A is contained in the previous B. Nevertheless the common linear observer requires h+1 coordinates, while the nonlinear optimum is 1+(p−1)(h+1) symbols. For p=5 and h=4, the five returns 1,5,25,125,625 each see one digit locally, but a common receiver needs five linear digits or just 21 nonlinear symbols (two base-five digits). For p=2 a depth63 example has 64 locally one-bit returns, 64 fixed linear bits, but only 65 symbols, seven fixed binary bits. These are mathematical finite-module examples; no need to build the enormous Jordan matrix explicitly.

The nonlinear receiver records the first nonzero monitored digit, and its value. This is not a claim that the arithmetic global geometry has these flags. It refines the finite closure obstruction in the archived source, while the source's H² representative carry and H³ pentagon remain separate.

## Exact replay

Exhaust all pairs of coordinate flags of three levels in dimensions 1 to 4 over F2 (10 choices (a,b) with 0≤b≤a≤3 per coordinate). For 11,110 flags, independently form the conflict graph and find its maximum clique; also enumerate admissible kernels as actual subspaces. The clique number equals C and the largest admissible kernel has codimension L in every case. The following standalone replay uses only bitmasks:
```js
let checks=0, pc=x=>x.toString(2).replace(/0/g,"").length;
for(let d=1;d<=4;d++){
 let choices=[];for(let a=0;a<=3;a++)for(let b=0;b<=a;b++)choices.push([a,b]);
 for(let t=0;t<choices.length**d;t++){
  let ab=Array.from({length:d},(_,i)=>choices[Math.floor(t/choices.length**i)%choices.length]);
  let N=1<<d,A=[N-1],B=[N-1],C=1,L=ab.filter(([a,b])=>a>b).length;
  for(let r=1;r<=3;r++){
   A[r]=ab.reduce((s,[a,b],i)=>s|((a>=r?1:0)<<i),0);
   B[r]=ab.reduce((s,[a,b],i)=>s|((b>=r?1:0)<<i),0);
   C+=(1<<pc(A[r]&~B[r]))-(1<<pc(A[r]&~B[r-1]));
  }
  let adj=Array(N).fill(0);
  for(let x=0;x<N;x++)for(let y=x+1;y<N;y++)if([1,2,3].some(r=>!((x|y)&~A[r])&&((x^y)&~B[r]))){adj[x]|=1<<y;adj[y]|=1<<x}
  let best=0;function clique(s,k){if(!s){best=Math.max(best,k);return}if(k+pc(s)<=best)return;let bit=s&-s,i=31-Math.clz32(bit);clique((s^bit)&adj[i],k+1);clique(s^bit,k)}
  clique((1<<N)-1,0);if(best!==C)throw Error("clique");
  let allowed=new Set(Array.from({length:N},(_,x)=>x).filter(x=>![1,2,3].some(r=>!(x&~A[r])&&(x&~B[r])))),maxKernel=1;
  function grow(S,i){maxKernel=Math.max(maxKernel,S.length);for(let k=i;k<N;k++){if(S.includes(k)||!S.every(x=>allowed.has(x^k)))continue;grow([...S,...S.map(x=>x^k)],k+1)}}
  grow([0],1);if(d-Math.log2(maxKernel)!==L)throw Error("linear");checks++;
 }
}
console.log(checks); // 11110
```
## Three archive bridges

Neményi's two pressure probes recover one missing *slope* even when one line's entire deviator is known. S5996's ternary central insertion restores the whole missing edge kernel; here the observer handles an entire hierarchy of kernels without reading all coordinates at every stage. The old 3+1 golden conductor lifts scalar traces to an actual nilpotent transport; the Jordan example makes the total fixed cost grow even when every instantaneous defect has dimension one. Peer Erdős's S220 triple residuals require p−1 independent checks even when every pair observer passes. Our formula is the multilevel counterpart distinguishing a fixed linear observer from a nonlinear alphabet. The next question is exact one-error distance of this nested receiver and how to realize the flags by integral local comparisons at every prime. No global shtuka, height inequality, or BSD proof follows.
