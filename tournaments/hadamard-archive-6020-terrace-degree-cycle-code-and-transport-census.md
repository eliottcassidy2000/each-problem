# S6020 — Signed terrace lifts are an exact graph cycle code

Source: [even/odd shell terraces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_even_odd_shell_terraces_20261209/README.md). The archive classifies commuting even-blue-loop transports as signed lifts of terraces on k sites, with no duplicate words observed through order20. We identify the entire signed-lift degree observer as an explicit binary cycle space, derive exact noisy observation criteria, and extend the **transport**, not unique-loop, census through order26 without constructing each tournament.

## 1. The half-spine degree read is a literal binary lift code

Use the source's full 2k-cycle transport tau, with tau^k=rho and circular address zero at vertex0 of the named spine. The path-only reversal changes endpoint degrees by -1,+1 and leaves all other degrees unchanged. Since tau is an isomorphism to this board, every step around the tau orbit preserves degree until the two endpoints are crossed. Since rho is an anti-automorphism, d_0+d_last=2k-1, and the endpoint degree change equation forces d_0=d_last+1. Thus d_0=k and d_last=k-1. From address0 up to k-1 all vertices have degree k, and the opposite half has degree k-1. These are exact degree labels, not a sorted score multiset.

Fix a normalized terrace on Z/k with first-half spine sequence 0,x_1,...,x_(k-1). Let step j have undirected distance class d_j=min(x_j-x_(j-1) mod k,x_(j-1)-x_j mod k). Each class occurs twice except the even midpoint, which occurs once. The source's signed lift chooses which actual distances d and k-d to attach to the two occurrences of each paired class; either choice changes BOTH signed steps by k modulo2k. At an even midpoint the sign change changes its sole step by k. Thus swapping one distance choice toggles the high/low degree bit of exactly the interval of first-half spine vertices from its first occurrence up to (not including) the second; for the midpoint it toggles the suffix.

These interval vectors are linearly independent: the first nonzero selected step boundary cannot cancel with another class, since the step positions belong to exactly one class. The affine code of high/low degree labels has dimension floor(k/2), exactly the signed lift count. Once the terrace is marked, the named degrees recover the full signed lift; using the source orientation propagation then recovers the entire tournament presentation. This does not reconstruct an unmarked terrace from named degrees alone.

## 2. Exact graph realization of the missing direction

Write y_0=0 and y_j for the difference of two high/low degree words at first-half site j=1,...,k-1. The difference y_(j-1)+y_j mod2 is the selected swap bit for step class d_j. Thus for each twice occurring class at steps a,b the condition is
    y_(a-1)+y_a+y_(b-1)+y_b=0.
There is no condition at the singly occurring midpoint. Define a connected multigraph G_T as follows:
* its vertices are the step classes and a dummy end vertex;
* for j=1,...,k-2 use the labeled edge joining d_j to d_(j+1);
* for j=k-1 use the edge joining the last class to the dummy;
* when k is even identify the midpoint class and the dummy vertex.
Loops and parallel edges are retained. The absent initial edge corresponds to y0=0.

Each paired-class constraint is exactly the mod2 incidence equation at that vertex. The dummy equation is redundant by the sum of all incidence rows (when the singleton is merged, their two unrestricted rows become one). Therefore the full degree-difference code is **the binary cycle space C(G_T)** in its literal coordinates y_j. Conversely each solution sets a consistent swap bit on both occurrences of every class and so comes from a physical signed terrace lift. The graph has k-1 edges and floor((k+1)/2) vertices, connected, hence its cycle rank is floor(k/2) as required.

This yields several exact observer consequences:
* A fixed subset of first-half named degree reads distinguishes all lifts iff the unobserved edges of G_T form a forest. Minimum noiseless cost is the cycle rank floor(k/2), attained by reading the complement of any spanning tree.
* For a bank of distinct physical degree reads with arbitrary wrong answers and erasures, minimum distance is the least number of observed edges in any simple cycle (including loops or parallel two-cycles). Every binary cycle difference is a union of edge-disjoint simple cycles. Equivalently, if the unobserved edges are a forest, contract it; the code distance equals the girth of the resulting multigraph (zero if an unobserved cycle existed). The contraction preserves the projected cycle space: cycles downstairs lift by the unique tree paths, and projection of an original cycle stays even. Thus to correct e lies,f erasures, the contracted graph must have girth >=2e+f+1.
* With only first-half physical reads no reread, a single loop of G_T makes even one erasure impossible, irrespective of bank size. It arises exactly when two successive step classes coincide. This happens already on k=3 with terrace (0,1,2), and on k=5 with (0,1,4,2,3), whose step classes are 1,2,2,1. For k=4 the two terraces have no such adjacent repeated paired class, but the graph criterion rather than a raw Hamming dimension controls distance.

For all 2k degree locations each first-half coordinate has its reflected complement as a second physical channel; counting both simply weights its edge twice in the distance calculation. This explicitly separates independent physical observations from arbitrary code queries. Noisy optimal selection for a fixed terrace is now a graph forest-contraction problem, not enumeration of all signed lifts. The archived 1/8-style parity is the discrete derivative of the degree word; keeping the actual distance-class identifications is what determines the cycle space.

## 3. Exact extended transport census

A normalized terrace is a permutation of Z/k starting at0 such that the undirected distance class counts are 2 each, except the even midpoint1. Use a dynamic program keyed by (visited mask,last residue,used-class trits), incrementing one distance class when appending an unused residue. Its terminal count is the terrace count t_k. Multiplying by 2^floor(k/2) counts ALL marked transports. Explicitly:
|k|normalized terraces|marked transports|
|--:|--:|--:|
|2|1|2|
|3|2|4|
|4|2|8|
|5|12|48|
|6|22|176|
|7|72|576|
|8|232|3712|
|9|1404|22464|
|10|6068|194176|
|11|41160|1317120|
|12|162888|10424832|
|13|1656792|106034688|

Counts through k10 agree exactly with twice the archived distinct blue-loop lines. At k11,12,13 these are **transport counts**, giving upper bounds 658560,5212416,53017344 on distinct blue-loop line counts after dividing by two; multiplicity collisions not checked, and no unjustified equality claimed. The computation for k13 uses only 1,440,013 memo states instead of reconstructing 106 million individual signed lifts. The prior finite census through n20 remains the verified distinct-line result.

The recurrence code (integer Numbers exact at the displayed sizes):
```js
for(let k=2;k<=13;k++){
 let m=Math.floor(k/2),pow=Array.from({length:m},(_,i)=>3**i),
 cap=pow.map((_,i)=>2-(k%2===0&&i===m-1?1:0)),
 full=(1<<k)-1,memo=new Map();
 function f(mask,last,uses){
  if(mask===full)return 1;
  let key=(uses*k+last)*(1<<k)+mask;
  if(memo.has(key))return memo.get(key);
  let sum=0;
  for(let j=0;j<k;j++)if(!(mask>>j&1)){
   let d=Math.min((j-last+k)%k,(last-j+k)%k)-1;
   if(Math.floor(uses/pow[d])%3>=cap[d])continue;
   sum+=f(mask|1<<j,j,uses+pow[d]);
  }
  memo.set(key,sum);return sum;
 }
 let t=f(1,0,0);
 console.log(k,t,t*2**m,memo.size);
}
```
The full blue line population at 2k is 2^(k(k-1)-1), by the reflection-fixed bit-orbit count. All terraces <=(k-1)!, so the fraction of blue lines that are loops is at most 2^floor(k/2)(k-1)!/2^(k(k-1)), decaying as 2^(-k²+O(k log k)). Even within the neutral blue lines (proportion binom(2k-2,k-1)/2^(2k-2)), loops are exponentially rare on this square scale. Zero triangle change is therefore an increasingly weak global return classifier.

## 4. Connections

S6018 derived optimal noisy divisibility probes from the actual chain threshold graph; the terrace observer instead reduces to a cycle-space forest contraction and can have uncorrectable single-coordinate differences. S6015 retains all independent translations when a shared group clock is required. S6013's pointwise endpoint edge orientation is another literal side mark. Euclid's Opus S327 two-root anti-toothpick classes motivate retaining named degrees only when an actual marked terrace is available; the present exact graph price does not automatically carry over to unmarked root identification. Gauss S27 transverse isotropic avoidance and Fermat S6157 missing-star Gram-cycle decoder offer complementary local cycle tests.

Chan–Pak, all-order distinct-loop uniqueness, and global arithmetic transfer remain open.

## Additional literal controls
Enumerated all 7,815 normalized terraces for k=2,...,10 and all 221,166 signed-lift difference words. Every word gives zero actual incidence boundary in the specified multigraph. Maximum minimum distance over terraces at k=2,...,10 is (1,1,2,2,2,2,2,2,3), respectively; the minimum is 1 except k=4 (2). Thus k=10 already has a first-half degree bank capable of one wrong read for a suitable marked terrace, whereas many terraces have an uncorrectable single-site difference. This is a finite test, not an all-k maximum theorem.
