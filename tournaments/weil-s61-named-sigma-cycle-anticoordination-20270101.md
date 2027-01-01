# S61: named Sigma equals skew square, and exact cycle-reversal preservation

Read archive [S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The source distinguishes lambda/simplex histograms from named A² entries and reports finite c7 determination by low traces. We derive a universal local classification for the stronger named Sigma observer.

Let A be tournament adjacency, S=A-A^T, J the all-ones matrix. As A=(J-I+S)/2, the identity
A²+(A^T)²=((n-2)J+I+S²)/2
holds for every tournament, regardless of regularity (cross terms cancel). The archive's Sigma=(n-2)J_off - (A²+(A²)^T)_off thus equals
Sigma=((n-2)J-S²-(2n-3)I)/2.
Consequently equality of the entire named Sigma is exactly equality of the skew square. For regular tournaments, the constant direction is a known eigenvector, so the unmarked Sigma spectrum is equivalent to the skew spectrum; at prime circulants S69's rigidity applies. At doubly regular order n, S²=J-nI, hence Sigma is a fixed scalar multiple of J-I for every such labelled board; generic DRT distinctions cannot be recovered even by all its named entries.

**Theorem.** Reverse precisely the arcs of a named directed simple cycle of length k≥3, leaving chords and exterior arcs untouched. The full named Sigma remains equal iff one of the following two cases holds.

1. k=3 and the three vertices are a module: every exterior vertex sees all three in one direction.
2. k=2 mod 4, k≥6. Index cycle vertices i mod k so the cycle is i→i+1. For chords at directed offset l, 2≤l≤k-2, the signs must be P_{i,i+l}=(-1)^i a_l with a_l∈{±1}, where a_{k-l}=-(-1)^l a_l. Every exterior vertex sees each parity class of the cycle uniformly, but may see the two classes differently. There are exactly 2^(k/2-1) choices of internal chords in these fixed coordinates (a_2 through a_(k/2)). No other restriction on exterior orientations is needed.

Proof: let S,T be before and after, and P=(S+T)/2, Q=(S-T)/2. Then S²-T²=2(PQ+QP), so equal squares iff P,Q anticommute. Q is the signed directed cyclic shift difference supported on the reversed cycle. For any exterior vertex an off-cycle block of the anticommutator vanishes exactly when its row of signs to the cycle is in ker Q: the condition is x_{i+1}=x_{i-1}. This means uniform across the whole cycle for odd k and uniform on each parity class for even k. Outside-outside block is automatically zero.

On the cycle, write a_{i,l}=P_{i,i+l}. The anticommutator equation is exactly
a_{i,l-1}+a_{i+1,l-1}=a_{i,l+1}+a_{i-1,l+1}.
The offsets 0 and ±1 vanish by definition. At l=1,2, and then inductively, each successive chord-offset row alternates in i. For odd k≥5 an alternating ±1 offset is impossible around the circle. For k=3 there are no chords and the exterior condition gives case 1. For even k, put a_{i,l}=(-1)^i a_l. Skew symmetry forces a_{k-l}=-(-1)^l a_l. In particular at l=k/2, a_l≠0 forces k/2 odd (thus k≡2 mod4). Conversely the listed offset and parity conditions make both adjacent sums zero in every equation, hence anticommute. The free offsets number k/2-1. This proves exact necessity and sufficiency.

Internal exhaustive check k=3,4,5,6,7: total possible chord banks 1,4,32,512,16384; accepted 1,0,0,4,0 by literal PQ+QP=0. For k=10 and all later k≡2 mod4, the theorem supplies a growing family without enumeration. A cospectral nonmodule triangle reversal can still occur, as in earlier nine-site theta witnesses, because equality of a spectrum is weaker than equality of the named matrix.

**Sharp small-size information loss.** Enumerating one representative of each converse pair (highest lexicographic edge bit fixed zero), grouping by exact off-diagonal S², yielded:
n=3: 4 boards, 4 groups; n=4:32 boards,25 groups; n=5:512 boards,352 groups; n=6:16384 boards,11072 groups; regular n=7:1320 boards,1201 groups. The first discrepancy in total H or Hamilton cycle count among these all-board sizes is at 6: masks 85 and 186 share S², but have (H,c6)=(17,1) and (13,0). Convention: bit 1 means i→j for lexicographic i<j, bit 0 reverse. Exact subset DP for paths and for cycles rooted at 0 as verification. No counterexample at n≤5 or in the regular-seven bank for H or c7. This is not an exhaustive c7 test on all order-seven/eight boards, nor a replacement for the archive's different histogram question.

Replay of the internal chord classification:
```js
for(let k=3;k<=7;k++){
 let Q=Array.from({length:k},()=>Array(k).fill(0));
 for(let i=0;i<k;i++){let j=(i+1)%k;Q[i][j]=1;Q[j][i]=-1}
 let E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(!Q[i][j])E.push([i,j]);
 let c=0;
 for(let m=0;m<2**E.length;m++){
  let P=Array.from({length:k},()=>Array(k).fill(0));
  E.forEach(([i,j],z)=>{P[i][j]=m>>z&1?1:-1;P[j][i]=-P[i][j]});
  let ok=true;for(let i=0;i<k;i++)for(let j=0;j<k;j++)
   if(P[i][(j+k-1)%k]-P[i][(j+1)%k]+P[(i+1)%k][j]-P[(i+k-1)%k][j]!==0)ok=false;
  c+=ok;
 }
 console.log(k,c);
}
```

Archive connections: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) retain alternating offsets, [parity pyramid](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750) reminds us the parity split is marked, [signed support from the complement](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the untouched chords. The recent named antisymmetric A² decoder contrasts with the named symmetric A² data: the former reconstructs all arcs, the latter already loses H at n=6. The cycle-flip classification is not a general classification of equal squares and does not settle Chan–Pak.
