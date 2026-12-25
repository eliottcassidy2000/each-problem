# Exact all-pair mechanical intersection count and geometric survivor law

25 Dec 2026. Advances the [exact union count](https://github.com/eliottcassidy2000/each-problem/commit/2414c1f8d1c712b729e14e644d5b596a5bc61eca) and [one surviving phase interval](https://github.com/eliottcassidy2000/each-problem/commit/babbecb847efb360203be103dcf6b7045dc1d2b5). Same formal E,C gap-map model, not an unrestricted Collatz theorem.

Order the L+1 mechanical phase cells by phase, numbered 0,…,L. Let l,h be the low and high wrap cell counts (l+h=L+1), d=3L−floor(Lρ), D=2^d. For any i≤j, put r=j−i.

**Pair theorem.** The exact number of residues mod D that survive both cell i and cell j is

    3^(L−r) · (2 if both are high-wrap, otherwise 1).

By the interval property this is also the count surviving their whole intervening phase bank. Thus there are no unexplained overlaps at any separation, not just adjacent pairs.

## Scalar compiler for both endpoints

At any prefix time the two cumulative wrap counts either coincide or differ by one, since the phases differ by less than one. Their counts differ exactly when the named cut lies between the two phases. Over t=1,…,L this happens exactly r times.

When the wrap counts coincide, simultaneous survivors have a single common output (by the cited interval gluing theorem). When they differ, the low-wrap output is 9z and the high-wrap output is 6z for an integer z. Track a single scalar (common output or z). The exact transition compiler is:
- Equal to equal: same E or C, three legal residues, denominator 8 or 4, odd slope.
- Equal to different: the two words take E and C; they are both legal iff the common u is divisible by 8. New z=u/8. One residue, denominator 8, odd slope 1.
- Different to different: both letters coincide. Both E(9z),E(6z) are legal iff z≡0 mod8, giving new z=9z/8. Both C(9z),C(6z) are legal iff z≡0 mod4, giving new z=3z/4. One residue, denominator 8 or 4, odd slope.
- Different to equal: low-wrap takes C on 9z, high-wrap takes E on 6z. Direct substitution gives exactly z≡0,1,3 mod4 and common output (27z+e)/4 with e=0,+1,−1. Three residues, denominator 4, odd slope 27.

These conditions follow by checking z mod8. The product of denominators is exactly the ordinary denominator of the lower-phase word: in a split that word takes E (factor 8), and in a join it takes C (factor 4). Each branch maps its residue progression bijectively onto future dyadic residues because its scalar slope in the free integer variable is odd. Exactly the r steps ending in the different-wrap state have one instead of three local choices. Therefore the conjunction has 3^(L−r) residues modulo the lower-phase denominator, giving the stated factor 2 when that word is high-wrap. This also recovers the all-phase exact intersection: i=0,j=L gives one residue mod D, necessarily zero.

## Entire survivor interval distribution

Let K be the number of accepted cells of a uniform residue. For 1≤q≤L+1 define
    B_q = 3^(L−q+1) [L+2−q + max(h−q+1,0)],
and let B_(L+2)=0. The number of contiguous q-cell windows wholly accepted by a residue is max(K−q+1,0). Summing over named windows via the pair theorem yields B_q: there are L+2−q windows and max(h−q+1,0) wholly high-wrap windows, counted twice.

Hence the exact number of residues with K≥q is B_q−B_(q+1), and with K=q is B_q−2B_(q+1)+B_(q+2) (set subsequent B=0). For every fixed q≥1 the conditional tail as L→∞ is
    Pr(K≥q | K>0) → 3^(1−q).
This is a geometric law on {1,2,…}, parameter 2/3, not merely the previously obtained limiting mean 3/2. The conditional tail is uniformly O(3^(1−q)): B_q≤3^(L−q+1)(l+2h) and B_1−B_2=2(W+1)3^(L−1). Thus all fixed positive moments converge; for example variance→3/4.

## Direct residue controls

At rational slope 29/100 (same first seven phase orders as the normalized real slope), exhaustive pair and interval-tail checks for L=1,…,7 all pass. The K=1,…,L+1 histograms are:
1: 7,1
2: 28,7,1
3: 108,28,7,1
4: 297,60,16,4,1
5: 1188,324,87,16,4,1
6: 4536,1296,360,96,25,4,1
7: 10935,2592,756,216,60,16,4,1.

```js
function step(u,b){let r=u%(b?4:8);return b?(r===0?3*u/4:r===1?(3*u+1)/4:r===3?(3*u-1)/4:null):(r===0?9*u/8:r===2?(9*u-2)/8:r===6?(9*u+2)/8:null)}
for(let L=1;L<=7;L++){
 let cuts=[0,100,...Array.from({length:L},(_,i)=>100-((i+1)*29)%100)].sort((a,b)=>a-b);
 let words=cuts.slice(0,-1).map(p=>Array.from({length:L},(_,j)=>Math.floor((p+(j+1)*29)/100)-Math.floor((p+j*29)/100)));
 let a=Math.floor(29*L/100),D=2**(3*L-a),lo=words.filter(w=>w.reduce((s,b)=>s+b,0)===a).length,h=L+1-lo;
 let P=Array.from({length:L+1},()=>Array(L+1).fill(0)),hist=Array(L+2).fill(0);
 for(let u=0;u<D;u++){
  let ok=words.map(w=>{let v=u;for(let b of w){v=step(v,b);if(v===null)return false}return true});
  hist[ok.filter(Boolean).length]++;
  for(let i=0;i<=L;i++)if(ok[i])for(let j=i;j<=L;j++)if(ok[j])P[i][j]++;
 }
 for(let i=0;i<=L;i++)for(let j=i;j<=L;j++)if(P[i][j]!==3**(L-j+i)*(i>=lo?2:1))throw Error("pair");
 let B=q=>q>L+1?0:3**(L-q+1)*(L+2-q+Math.max(h-q+1,0));
 for(let q=1;q<=L+1;q++)if(hist.slice(q).reduce((a,b)=>a+b,0)!==B(q)-B(q+1))throw Error("tail");
 console.log(L,hist.slice(1));
}
```

The compiler provides an exact sparse progression bank for a prescribed pair, rather than requiring either individual bank's full 3^L residues. It potentially gives arithmetic control when one physical gap is independently known to serve multiple phase contexts; the essential missing step remains proving such joint contexts for actual ranked Collatz gaps. The geometric law is a dyadic residue probability, not a theorem on ordinary positive Collatz orbits.
