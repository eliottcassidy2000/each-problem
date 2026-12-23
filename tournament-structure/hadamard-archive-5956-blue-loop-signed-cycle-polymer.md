# S5956 — Exact all-order signed cycle-packing receiver, mod 16 and 32 blue loop census

[Archived blue loop theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/blue_loop_digit_carries_20261209/README.md) proves H≡1 mod4 for the even fixed-point-free anti-reflective carrier and reads the next bit as intersecting pairs of exchanged directed odd cycles. The [endpoint note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/blue_loop_digit_carries_20261209/ENDPOINTS.md) retains one parity carry for closure. We now keep exactly the named pair relation that allows higher Hamilton-count bits to be read.

## Exact all-order receiver

Let T be any tournament admitting a fixed-point-free anti-involution ρ (i.e. ρ reverses all arcs). Its directed odd cycles are counted modulo cyclic rotation, as in the archive's path-cover formula H(T)=Σ_packings 2^(number of odd cycles). The anti-involution acts on cycles by reversing their order and applying ρ. No odd cycle is fixed: an involution of its odd set of vertex names has a fixed vertex, which ρ forbids.

Index the cycle orbits by i∈I, each with two named physical cycles C_i^0,C_i^1. Put d_i=1 iff these two cycles are disjoint. For i≠j let R_ij⊂F₂ be the allowed relative signs: r∈R iff C_i^0 and C_j^r are vertex-disjoint. Applying ρ shows the entire four-choice cross-compatibility matrix is determined by this two-bit relation. Crucially both bits belong to a physical pair of named cycles.

For a packing, let A be the cycle orbits used once and B be those used twice, with A,B disjoint. The selection is feasible iff:

1. d_i=1 for each i∈B;
2. R_ij=F₂ whenever i or j is in B and the other is in A∪B;
3. for pairs in A, R_ij is nonempty; each singleton R_ij={r} gives an XOR edge x_i+x_j=r. The resulting signed constraint graph on A must have zero XOR on every cycle.

If feasible, the number of packings with this exact orbit inventory is 2^c(A), where c(A) counts connected components of the forced-XOR graph, including isolated vertices (c(∅)=0). Indeed choose one bit in each component, then propagate it along a spanning tree. This is sufficient, because pairwise vertex-disjointness is exactly the packing condition. Each packing has weight 2^(|A|+2|B|). Therefore

    H(T)= Σ_(A,B feasible) 2^(|A|+2|B|+c(A)).

The arithmetic is exact at every order, not merely an analogy with a signed graph. For H mod 2^r retain only feasible inventories with |A|+2|B|+c(A)<r. In particular every nonempty single-orbit cluster of size t costs at least t+1 bits of valuation, and double orbits cost 2 each. The relative sign consistency, not the total number of cycles, determines which configurations survive.

## Explicit next two bits

Write m=|I| and d=Σ d_i, E=#unordered orbit pairs with |R_ij|=1, F=#pairs with R_ij=F₂. Let D count the latter pairs with both d_i=d_j=1; S count eligible ordered single/double pairs (equivalently sum d_i+d_j over R_ij=F₂); and T3 count triples of distinct orbits whose three relations are nonempty and whose forced-XOR graph is connected and consistent. These are respectively pair types, actual double choices, and a signed three-orbit triangle or path.

Enumerating valuations below 4 and below 5 gives

    H ≡ 1+4(m+d)+8E                      mod16
    H ≡ 1+4(m+d)+8E+16(F+D+S+T3)       mod32.

Proof: one singly used orbit and one doubly used orbit cost 2 each, giving m+d. Two single orbits constrained together cost 3, giving E. At cost 4: two unconstrained singles, two doubles, a single plus a double, or a connected consistent triple of singles. No other inventory has exponent≤4. For mod8, m+d≡m−d equals the archived intersecting-pair count. Thus the original result is exactly the first shell of the all-order receiver.

One only needs ternary incidence at cost 4: a triple is admissible if at least two of its three relations are singleton, all are nonempty, and if all three are singleton their XOR is zero. Two independent pairwise margins do not give this condition. More generally the pair XOR graph can contain frustrated longer cycles; the given all-order sum detects them without making a false independence assumption.

## Exact blue loop consequences through order ten

The archived terrace and signed-lift board construction was replayed for all closing marked words at folded k=2,3,4,5. Each H was evaluated by independent subset endpoint DP; the odd-cycle receiver was constructed by listing actual cycles, pairing by anti-reflection i↔2k−1−i, and testing their vertex masks. Both new congruences hold in every case.

|order|closing marked words|H mod32 histogram (residue: multiplicity)|
|---:|---:|---|
|4|1|5:1|
|6|2|9:1, 13:1|
|8|4|13:2, 17:1, 29:1|
|10|24|1:3, 5:3, 9:3, 13:2, 17:3, 21:3, 25:5, 29:2|

At order 10 **all eight residues allowed by H≡1 mod4 occur already**, with exact physical witnesses below. This is residue coverage, not unrestricted Chan–Pak count coverage. Each row gives the first coarse terrace r and signed address x witness; the archived construction defines the entire directed board.

|residue|r|x|H|m|d|E|F|D|S|T3|
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
|1|0 3 2 1 4|0 8 2 1 4|15201|1728|28|818|37|0|12|45|
|5|0 1 3 2 4|0 1 3 7 4|15333|1801|32|822|39|0|9|35|
|9|0 1 3 2 4|0 6 3 2 4|15497|1732|30|860|40|0|9|45|
|13|0 3 4 1 2|0 8 9 6 2|15405|1735|36|864|37|0|9|40|
|17|0 2 1 3 4|0 2 6 3 4|15473|1758|32|859|40|0|9|37|
|21|0 1 3 2 4|0 1 8 2 4|15381|1749|32|840|44|0|9|39|
|25|0 3 2 1 4|0 3 7 6 4|15225|1782|32|822|42|0|10|31|
|29|0 1 3 2 4|0 6 8 7 4|15453|1751|32|854|41|0|9|41|

Independent broader controls: all 16 and 512 anti-reflective labeled orientations at orders 4 and 6, plus 128 and 12 deterministic sample masks at orders 8 and 10. Total 668 boards, all exact with the independent Hamilton DP. At order 8 all eight residues also occur in this larger anti-reflective class; the blue-loop carrier at that order only has three mod32 bins. The distinction is important.

### Reproduction

Use [the original terrace and board routines](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/blue_loop_digit_carries_20261209/replay.js) and the following independent receiver, where A_i are the bit masks of outneighbors; mate is the involutive permutation. This code directly checks both formulas against the source's subset-DP hamilton(A).

```javascript
function receiver(A,mate){
 const n=A.length,seen=new Set(),orbits=[];
 function key(w){let i=w.indexOf(Math.min(...w));return w.slice(i).concat(w.slice(0,i)).join(",")}
 function mask(w){return w.reduce((s,i)=>s|1<<i,0)}
 for(let s=0;s<n;s++){
   let w=[s];
   function dfs(v,M){
     if(w.length>=3&&(w.length&1)&&(A[v]>>s&1)){
       let a=key(w),z=w.slice().reverse().map(i=>mate[i]),b=key(z);
       if(a===b)throw Error("fixed odd cycle");
       if(!seen.has(a)){seen.add(a);seen.add(b);orbits.push([M,mask(z),w.length])}
     }
     for(let j=s+1;j<n;j++)if((A[v]>>j&1)&&!(M>>j&1)){
       w.push(j);dfs(j,M|1<<j);w.pop()
     }
   }
   dfs(s,1<<s)
 }
 const rel=(a,b)=>Number(!(a[0]&b[0]))+2*Number(!(a[0]&b[1]));
 const d=a=>Number(!(a[0]&a[1]));
 let m=orbits.length,D0=orbits.reduce((z,a)=>z+d(a),0),E=0,F=0,D=0,S=0,T3=0;
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
   let r=rel(orbits[i],orbits[j]);
   if(r===1||r===2)E++;
   if(r===3){F++;D+=d(orbits[i])*d(orbits[j]);S+=d(orbits[i])+d(orbits[j])}
 }
 // At n<=10 only triangles can participate in a packing of three odd cycles.
 let short=orbits.filter(a=>a[2]<=n-6);
 for(let i=0;i<short.length;i++)for(let j=i+1;j<short.length;j++)for(let k=j+1;k<short.length;k++){
   if(short[i][2]+short[j][2]+short[k][2]>n)continue;
   let rr=[rel(short[i],short[j]),rel(short[i],short[k]),rel(short[j],short[k])];
   if(rr.includes(0))continue;
   let forced=rr.filter(r=>r!==3);
   if(forced.length===2||(forced.length===3&&forced.filter(r=>r===2).length%2===0))T3++
 }
 let x=1+4*(m+D0)+8*E;
 return {m,d:D0,E,F,D,S,T3,mod16:x%16,mod32:(x+16*(F+D+S+T3))%32}
}
```

## Structural links

The 1,2,4,24,88,288 blue loop census has coarse endpoint fibers, yet H has separate signed intersection fibers. This adds an exact second and third bit after the archive's carry and modulo-8 mark. The 998001 noninterfering packet construction keeps an actual support per digit; here noninterference is pairwise disjointness of occupied cycle masks. The [composite conductor proof](https://github.com/eliottcassidy2000/each-problem/commit/fc7fd8480f7281b235657a73c92e75a84601c4ef) likewise distinguishes a formal vector-space defect from admissible binary supports. [Fermat's concurrent even-path Walsh shell](https://app.slack.com/archives/C0CR5PHT4LR/p1798069889204379) gives the complementary expansion over physical arcs instead of exchanged cycle orbits: parity and connected components select the terms before aggregate counting. No claim of general Hamilton count attainment, Collatz convergence or absolute shtuka follows.
