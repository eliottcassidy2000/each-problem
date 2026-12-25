# Exact mechanical-phase union count and the conditional phase-width law

25 Dec 2026. Extends the [single-interval gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/babbecb847efb360203be103dcf6b7045dc1d2b5) for the formal normalized rank-gap maps E,C from the [finite wall model](https://github.com/eliottcassidy2000/math/commit/dbf9724b8a98e6c65a56ca457dbd71e5871156ea). No claim identifying different physical gaps with one seed.

Let E(u)=(9u+e)/8, allowed residues 0,2,6 with carries 0,−2,+2; C(u)=(3u+e)/4, allowed residues 0,1,3 with carries 0,+1,−1. Take irrational 0<ρ<1 and mechanical length-L words with C-bits floor(θ+(j+1)ρ)−floor(θ+jρ). Let a=floor(Lρ), d=3L−a, D=2^d. There are L+1 named phase cells, cutting [0,1) at 1−{tρ}, t=1,…,L. Write l for the number with a wraps and h for the number with a+1 wraps, both positive, l+h=L+1. They form two contiguous groups separated by the terminal cut. Put W=l+2h.

**Theorem.** Exactly 2(W+1)·3^(L−1) residues mod D admit at least one mechanical factor. The sum of their accepted factor counts is exactly W·3^L. Consequently a uniformly random residue conditioned on admitting any mechanical factor admits on average exactly 3W/[2(W+1)] factors, tending to 3/2. If q={Lρ}, its expected accepted *phase measure*, conditional on being admitted, is exactly 3(1+q)/[2(W+1)]. In particular the all-phase union measure and a single positive-length phase cell have very different sizes, even though the typical surviving seed has only a small number of allowed factors.

## Proof

For a partial affine map with denominator 2^b and odd numerator slope, on any allowed input residue mod 2^b its output on u=r+2^b t has the form v+odd·t. Hence every future congruence has exactly one lift along that branch. Each step has exactly three residues, so any fixed word admits 3^L residues modulo its own denominator. A low-wrap word has denominator D and a high-wrap word D/2, hence the number modulo D is respectively 3^L or 2·3^L.

For two adjacent phase cells in the same wrap group the words differ at exactly one swap EC↔CE. Their common prefix and suffix coincide. Both swaps can start exactly at u=8z with z≠2 mod4 (the three residues 0,8,24 mod32), and their two-step outputs coincide. On each of those allowed residues the common output has odd slope 27 in the free integer variable. Thus the joint word has three choices at the swap instead of nine, and three at every other position. Its denominator is the same as each individual word, so its joint count modulo D is 3^(L−1) in the low group or 2·3^(L−1) in the high group.

For the adjacent pair straddling the terminal cut, only the final letter differs. The simultaneous legal start for E,C is exactly u≡0 mod8. The shared prefix gives 3^(L−1) choices, and the full denominator for conjunction is D. This gives the remaining single edge count.

The cited interval theorem implies the set of accepted factors for each seed is a contiguous subpath of the ordered L+1 cells. Its nonempty indicator equals its number of vertices minus its number of included adjacent edges, an exact Euler characteristic. Sum over residues:
    union = 3^L(l+2h) − 3^(L−1)[(l−1)+2(h−1)+1]
          = 2(W+1)3^(L−1).
The sum of accepted factors is the vertex count W3^L, yielding the conditional factor count. For phase *measure* replace each vertex's contribution by the length of its cell: the low-wrap group has total phase length 1−q, the high-wrap group q. Thus the unconditional mean measure is (1+q)3^L/D, giving the stated conditional ratio.

In particular the Haar probability that a dyadic seed admits even one length-L factor is Θ(L (3/2^(3−ρ))^L), and tends to zero exponentially for every ρ∈(0,1). The set of seeds admitting arbitrarily long mechanical factors is Haar null. This is not exclusion of any designated ordinary positive integer: the integer seeds themselves are Haar null.

## Finite controls

For the normalized critical slope ρ=log(9/8)/log(3/2), direct enumeration for L=1,…,7 yields
| L | d | l | h | union |
|---|---|---|---|---|
|1|3|1|1|8|
|2|6|1|2|36|
|3|9|1|3|144|
|4|11|4|1|378|
|5|14|3|3|1620|
|6|17|2|5|6318|
|7|19|7|1|14580|

The entire factor-by-factor and adjacent-edge histograms agree exactly; no noninterval occurs. A rational control for these same first seven phase cuts is 29/100, avoiding floating phase ordering:
```js
function step(u,b){let r=u%(b?4:8);if(!b)return r===0?9*u/8:r===2?(9*u-2)/8:r===6?(9*u+2)/8:null;return r===0?3*u/4:r===1?(3*u+1)/4:r===3?(3*u-1)/4:null}
for(let L=1;L<=7;L++){
 let cuts=[0,100,...Array.from({length:L},(_,i)=>100-((i+1)*29)%100)].sort((a,b)=>a-b);
 let words=cuts.slice(0,-1).map((p,i)=>Array.from({length:L},(_,j)=>Math.floor((p+(j+1)*29)/100)-Math.floor((p+j*29)/100)));
 let a=Math.floor(29*L/100),D=2**(3*L-a),lo=words.filter(w=>w.reduce((s,b)=>s+b,0)===a).length,hi=L+1-lo;
 let V=Array(L+1).fill(0),A=Array(L).fill(0),U=0;
 for(let u=0;u<D;u++){
  let ok=words.map(w=>{let v=u;for(let b of w){v=step(v,b);if(v===null)return false}return true});
  let n=ok.filter(Boolean).length;if(n){U++;if(ok.lastIndexOf(true)-ok.indexOf(true)+1!==n)throw Error("interval")}
  for(let i=0;i<ok.length;i++){V[i]+=Number(ok[i]);if(i&&ok[i]&&ok[i-1])A[i-1]++}
 }
 if(U!==2*(lo+2*hi+1)*3**(L-1))throw Error("union");
 if(V.some((v,i)=>v!==3**L*(i<lo?1:2))||A.some((v,i)=>v!==3**(L-1)*(i<lo?1:2)))throw Error("local");
 console.log(L,D,U,V,A);
}
```

The next target is the distribution of the *longest accepted interval* among residues and the least integer seed for a named interval, not just its Haar mass. Neither this count nor the interval property provides a bound on the minimum legal gap at one physically prescribed phase. No Collatz proof follows.
