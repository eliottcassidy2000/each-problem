# Named theta-change ledger for a directed-triangle reversal

Answers the question at https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613, and complements the independently reproduced homomorphism formula https://github.com/eliottcassidy2000/each-problem/commit/8b0086a4d446b44ff335e390a7b6abe5f55b6628.

Let skew adjacency S be written in triangle/exterior blocks
    S = [ L   R ; −R^T   W ],
where L is a directed three-cycle sign matrix, R its three named port rows, and W the exterior. Reversal sends L→−L only. Write ⟨X,Y,Z⟩=Σ X_ij Y_ij Z_ij componentwise, and set
    A=LR, B=RW, V=L²R−RR^T R+RW²,
    Btt=L²−RR^T, Buu=W²−R^T R.
Then for C=Σ((S²)_ij)^3 and J=Σ S_ij(S²)_ij(S³)_ij the local changes (new minus old) are exactly
    ΔC = −12 ⟨A,B,B⟩,
    ΔJ_TT = 2 ⟨L,Btt,RWR^T⟩,
    ΔJ_TU = −4[⟨R,A,V⟩+⟨R,B,LRW⟩],
    ΔJ_UU = 2 ⟨W,Buu,R^T L R⟩,
    ΔJ = ΔJ_TT+ΔJ_TU+ΔJ_UU.
Here the TU region already counts both orientations of every cross pair, and TT and UU sums are over both directions. These identities apply to any tournament under a directed triangle reversal; the regular Walsh formula then uses the combination 6ΔJ−ΔC. No spectral assumptions are needed to obtain the ledger.

Proof by literal block multiplication. The square blocks TT and UU are unchanged, and TU is B+A before, B−A after. Each column of A sums to zero because L1=0, and each entry is 0 or ±2 since L is a cyclic triangle. Thus the cross cube difference 2Σ[(B−A)^3−(B+A)^3]=−12ΣAB²−4ΣA³ reduces to the displayed ΔC (A³=4A pointwise, sum zero). For the cube, TT has odd-L part L³−LRR^T−RR^T L and even part −RWR^T. Multiplying its odd part by L does not change under reversal, so only the latter contributes to ΔJ_TT. The TU cube is V±LRW; multiplying by B±A and R and using the symmetric copy gives ΔJ_TU. UU cube changes by +2R^T L R (the other two terms W R^T R and R^T R W do not change); the unchanged W and Buu yield ΔJ_UU. This is a named pair ledger rather than a trace difference.

## The cospectral witness
Use the nine-vertex row masks (156,105,58,480,202,337,389,294,23), reverse triangle 012. The named cross C contributions by outside vertex 3..8 are (0,−192,0,−576,0,0), so only outside vertices 4 and 6 carry the cubic-square change. For J:
- TT: pairs 01 → −96, 12 → −32.
- TU: net zero but fourteen nonzero signed pair terms cancel.
- UU: pairs 45,47 → −48 each and 56,67 → −16 each.
Thus ΔC=−768, ΔJ=−256, and Δ(6J−C)=−768. This predicts the observed ΔP6=−4/945 when the full spectrum is fixed.

Full named ledger and exact reproduction:
```json
{
  "jt": [
    [
      0,
      1,
      -96
    ],
    [
      1,
      2,
      -32
    ]
  ],
  "ju": [
    [
      4,
      5,
      -48
    ],
    [
      4,
      7,
      -48
    ],
    [
      5,
      6,
      -16
    ],
    [
      6,
      7,
      -16
    ]
  ],
  "jc": [
    [
      0,
      3,
      -48
    ],
    [
      0,
      4,
      160
    ],
    [
      0,
      6,
      -96
    ],
    [
      0,
      8,
      16
    ],
    [
      1,
      4,
      16
    ],
    [
      1,
      5,
      -144
    ],
    [
      1,
      6,
      48
    ],
    [
      1,
      7,
      80
    ],
    [
      2,
      3,
      48
    ],
    [
      2,
      4,
      -144
    ],
    [
      2,
      5,
      80
    ],
    [
      2,
      6,
      144
    ],
    [
      2,
      7,
      -144
    ],
    [
      2,
      8,
      -16
    ]
  ],
  "dC": -768,
  "dJtt": -128,
  "dJtu": 0,
  "dJuu": -128,
  "dJ": -256,
  "dTheta": -768,
  "crossContrib": [
    0,
    -192,
    0,
    -576,
    0,
    0
  ],
  "R": [
    [
      1,
      1,
      -1,
      -1,
      1,
      -1
    ],
    [
      1,
      -1,
      1,
      1,
      -1,
      -1
    ],
    [
      1,
      1,
      1,
      -1,
      -1,
      -1
    ]
  ],
  "A": [
    [
      0,
      2,
      0,
      -2,
      0,
      0
    ],
    [
      0,
      0,
      -2,
      0,
      2,
      0
    ],
    [
      0,
      -2,
      2,
      2,
      -2,
      0
    ]
  ],
  "B0": [
    [
      3,
      -3,
      3,
      1,
      3,
      -1
    ],
    [
      -1,
      -1,
      1,
      3,
      1,
      3
    ],
    [
      3,
      1,
      1,
      5,
      1,
      -1
    ]
  ]
}
```
```javascript
function ledger(rows){let n=rows.length,S=rows.map((r,i)=>rows.map((_,j)=>i===j?0:(r>>j&1)?1:-1));const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((z,x,k)=>z+x*B[k][j],0))),tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),add=(A,B,c=1)=>A.map((r,i)=>r.map((x,j)=>x+c*B[i][j])),ip=(A,B,C)=>A.reduce((z,r,i)=>z+r.reduce((w,x,j)=>w+x*B[i][j]*C[i][j],0),0),L=S.slice(0,3).map(r=>r.slice(0,3)),R=S.slice(0,3).map(r=>r.slice(3)),W=S.slice(3).map(r=>r.slice(3)),A=mm(L,R),B0=mm(R,W),V0=add(add(mm(mm(L,L),R),mm(mm(R,tr(R)),R),-1),mm(B0,W)),Btt=add(mm(L,L),mm(R,tr(R)),-1),Buu=add(mm(W,W),mm(tr(R),R),-1),RwRt=mm(B0,tr(R)),RtLR=mm(tr(R),A),Lrw=mm(L,B0);
let dC=-12*ip(A,B0,B0),dJtt=2*ip(L,Btt,RwRt),dJtu=-4*(ip(R,A,V0)+ip(R,B0,Lrw)),dJuu=2*ip(W,Buu,RtLR);let jt=[],ju=[],jc=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let x=4*L[i][j]*Btt[i][j]*RwRt[i][j];if(x)jt.push([i,j,x])}for(let i=0;i<n-3;i++)for(let j=i+1;j<n-3;j++){let x=4*W[i][j]*Buu[i][j]*RtLR[i][j];if(x)ju.push([i+3,j+3,x])}for(let i=0;i<3;i++)for(let j=0;j<n-3;j++){let x=-4*R[i][j]*(A[i][j]*V0[i][j]+B0[i][j]*Lrw[i][j]);if(x)jc.push([i,j+3,x])}return {jt,ju,jc,dC,dJtt,dJtu,dJuu,dJ:dJtt+dJtu+dJuu,dTheta:6*(dJtt+dJtu+dJuu)-dC,crossContrib:Array.from({length:n-3},(_,x)=>A.reduce((z,r,i)=>z-12*r[x]*B0[i][x]**2,0)),R,A,B0}}
console.log(ledger([156,105,58,480,202,337,389,294,23]));
```
The three archive lenses are the named signed flip cocycle, the triangle-reversal deletion boundary, and the two independent theta registers. The port rows R alone determine the change in the square cross-block, but the exterior W determines how this change couples to B=RW and the theta contractions. That is exactly why unchanged spectral traces do not certify the full Hamilton count.
