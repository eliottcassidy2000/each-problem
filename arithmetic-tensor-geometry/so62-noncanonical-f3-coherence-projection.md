# Noncanonical SO coherence marks improve scalar projection over F3

The standard generator projection at r=5 in Γ=(Z/4)^5 requires a larger field, and the canonical mod-2 basis with arbitrary even lifts fails over F3 by the two-shore obstruction. Changing the mod-2 basis really helps.

Use five marks as columns of the matrix (entries modulo 4)

    2 1 1 2 2
    2 1 2 2 1
    1 1 3 1 2
    2 2 1 1 2
    3 2 1 2 3

and choose all scalar coefficients 1. For each nonzero binary plane address a, let f(a)=Σ_j sin(π (a·g_j)/2), an integer sum of −1,0,1. In the natural binary mask order 1..31 the exact values are

    2,2,−2,2,−2,−2,2,2,−2,−4,2,−2,2,2,−2,
    −1,1,−1,−1,−1,1,1,−1,1,−1,1,1,1,1,−1,−1.

Thus none vanishes modulo 3, with residue counts (0,14,17). The five marks have rank 5 mod 2 (otherwise a nonzero plane would have all real phases). Hence the entire SO62 orientation Pfaffian is nonzero over F3 and changes sign under reflection. This improves the canonical r≤4 limit at p=3 while retaining the optimal symbolic mark count r=5. No upper bound for arbitrary lifts at r≥6 is asserted.

Replay:
```js
let M=[2,1,1,2,2,2,1,2,2,1,1,1,3,1,2,2,2,1,1,2,3,2,1,2,3],r=5,counts=[0,0,0];
for(let a=1;a<32;a++){let sum=0;for(let j=0;j<r;j++){let d=0;for(let i=0;i<r;i++)if(a>>i&1)d+=M[i*r+j];d&=3;sum+=d===1?1:d===3?-1:0}counts[(sum%3+3)%3]++}
if(counts[0]!==0)throw Error("invisible"); console.log(counts)
```

The canonical Davenport bound applies to the standard positive subset-sum polynomial. It does not constrain arbitrary signed character-plane evaluations after a simultaneous basis change. Archive connections: the Fano annihilator capacity, graded Hodge erasures (e553ad494d529a7d8a5a8a4e8881f49fbdb232b6), and marked Frobenius phase aliases (61bbade7610a518589037cdd4831b73bea3d474b). This is a finite projection witness, not automorphic occurrence.
