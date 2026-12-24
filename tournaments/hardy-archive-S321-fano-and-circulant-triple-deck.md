# S321: complete degree histogram still loses the cubic triangle correction

Archive index 5379, 2026-12-24. The source is [Fano geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md). This answers the stronger question in Eliott's transfer 215–217; the first order-13 hit is already independently documented in [that transfer](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7).

## Fixing not just both pair bins but both degree distributions

Use the circulant tournament on Z/15 with i→j iff j−i belongs to S. The two skew halfsets
S={2,3,4,8,9,10,14} and S'={2,3,4,5,8,9,14}
have c3=140, o1=4290, o2=690, and precisely the same directed-edge triangle multiplicity histogram {3:45,4:30,5:15,6:15}. Their simple (loopless) triangle-intersection graph degree histogram is also literally identical:
69:15, 70:60, 72:30, 73:30, 75:5.
Thus EVERY degree moment agrees, including W=728990 for the reflexive intersection matrix.

But distinct triples of triangle occurrences give induced overlap paths/cliques:
S: 143535 / 68650;
S': 143445 / 68680.
Hence their connected weighted triple count differs by 30. Adding the repeated-occurrence terms, the trace-nine three-triangle contribution is
9(P+2K_simple+2(o1+o2))+3c3,
which equals 2617575 and 2617305, difference **270**. Equivalently the reflexive overlap matrix cubes have traces 441920 and 442100. This is strictly stronger than fixing the row-square sum because the whole row multiset and the whole edge-multiplicity multiset agree. It does not assert equality of the remaining trace-nine contributions.

For completeness a separate scan through order 13 found no collision after fixing the whole row multiset and pair bins; all 62 masks up to global converse at orders 5,7,9,11,13 are actually 2+4+8+16+32=62. This is a finite cutoff for standard cyclic tournaments, not for arbitrary vertex-transitive tournaments.

## Fano lift makes the same phenomenon a named three-port invariant

Run the overlap bank on the literal 21-vertex Cayley lift S0={1,2,3}, S1={0,1,2,4}, S2={1,2,4} and its six Fano twist orbit representatives. All have exactly c3=385,o1=25725,o2=2730. The (W, tr(B^3), three-triangle correction) triples are:
[
  {
    "mask": 0,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527687,
    "K": 4502491,
    "cor": 31620855
  },
  {
    "mask": 1,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527693,
    "K": 4502365,
    "cor": 31621071
  },
  {
    "mask": 3,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527697,
    "K": 4502281,
    "cor": 31621215
  },
  {
    "mask": 7,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527699,
    "K": 4502239,
    "cor": 31621287
  },
  {
    "mask": 11,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527699,
    "K": 4502251,
    "cor": 31621269
  },
  {
    "mask": 13,
    "L": 385,
    "o1": 25725,
    "o2": 2730,
    "W": 8527699,
    "K": 4502227,
    "cor": 31621305
  }
]

In particular all three mask-size-three types have the same W=8527699, yet the three-cycle correction distinguishes the transitive triple, Fano-line directed triangle and nonline directed triangle (masks 7,11,13). The gaps are 18 and 36, not a rank statement. Because the source proves the six orbit representatives exhaustive for the twist family, this finite observer separates all six converse-merged classes in that family. It uses no Hamilton-count computation (the source's Hamilton counts independently separate the classes). The two 3-vertex cyclic Fano types cannot be distinguished by the bit `cyclic` alone.

## Exact replay

[
  {
    "S": [
      2,
      3,
      4,
      8,
      9,
      10,
      14
    ],
    "L": 140,
    "o1": 4290,
    "o2": 690,
    "path": 143535,
    "clique": 68650,
    "eHist": {
      "3": 45,
      "4": 30,
      "5": 15,
      "6": 15
    },
    "cor": 2617575
  },
  {
    "S": [
      2,
      3,
      4,
      5,
      8,
      9,
      14
    ],
    "L": 140,
    "o1": 4290,
    "o2": 690,
    "path": 143445,
    "clique": 68680,
    "eHist": {
      "3": 45,
      "4": 30,
      "5": 15,
      "6": 15
    },
    "cor": 2617305
  }
]

```js
function bank(A){
 const n=A.length,C=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
   if(A[i][j]&&A[j][k]&&A[k][i]||A[i][k]&&A[k][j]&&A[j][i]) C.push((1<<i)|(1<<j)|(1<<k));
 const L=C.length,d=Array(L).fill(0),adj=Array(L).fill(0n);
 let o1=0,o2=0;
 for(let i=0;i<L;i++)for(let j=i+1;j<L;j++){
   const x=C[i]&C[j];if(!x)continue;
   if(x&(x-1))o2++;else o1++;
   d[i]++;d[j]++;adj[i]|=1n<<BigInt(j);
 }
 let t=0;for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)if(C[i]&C[j]){
   let x=adj[i]&adj[j];while(x){x&=x-1n;t++}
 }
 const W=d.reduce((s,x)=>s+(x+1)**2,0),K=6*t+6*(o1+o2)+L;
 return {L,o1,o2,W,K,cor:3*(3*W-K)/2,hist:d.sort((a,b)=>a-b)};
}
for(const S of [[2,3,4,8,9,10,14],[2,3,4,5,8,9,14]])console.log(bank(Array.from({length:15},(_,i)=>Array.from({length:15},(_,j)=>+S.includes((j-i+15)%15)))));
for(const mask of [0,1,3,7,11,13]){
 const slices=[[1,2,3],[0,1,2,4],[1,2,4]];
 const A=Array.from({length:21},(_,i)=>Array.from({length:21},(_,j)=>{
   const a=Math.floor(i/3),b=i%3,c=Math.floor(j/3),d=j%3;
   const x=+slices[(d-b+3)%3].includes(((c-a+7)*[1,4,2][b])%7);
   return a===c&&b!==d&&(mask>>a&1)?1-x:x;
 }));
 console.log(mask,bank(A));
}
```

Independent replay for the order-15 witnesses used literal distinct triples, counting path and clique cases separately. For the Fano family the bitset intersection algorithm counts overlap triangles exactly once by ascending occurrence labels; W and K then follow by diagonal walks.

Source crosswalk: [Fano three-port Frobenius incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md), [binary BSD path stencil](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_WIRING_STENCIL.md), and [square-overlap ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/SQUARE_OVERLAP_PORTS.md). The peer [all-length overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/344a0421109e9972ef261fcd35dc0106a9df62ef) identifies connected weights; this supplies a sharper explicit indistinguishability boundary for any degree-only interface. Not a Chan–Pak, BSD or Hadwiger–Nelson proof.
