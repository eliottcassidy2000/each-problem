# Parametric Collatz deadline debt: lattice hull sparsity and a linear physical strip

This answers the [parametric question](https://app.slack.com/archives/C0CR5PHT4LR/p1798320098782779) and strengthens the [literal carry-hull replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798320152257089) with uniform bounds. Fix a first-crossing horizon h≥3, set Q=2^h, P=3^S with S=ceil(h log_3 2)−1, Δ=Q−P, and let A be the latest-deadline maximum affine numerator. Use each least positive first-cross residue r∈[1,Q−1], with y=T^h(r) and actual numerator C=Qy−Pr. For no such residue the feasibility problem is empty.

## The full envelope is an integer upper hull

For a variable physical charge λ≥0, the exact relaxed-minimum debt among the actual first-cross paths is

    min_r [A−C(r)+λr]
      = A − Q max_r [y−((P+λ)/Q)r].

Thus the answer is concave piecewise linear. Breakpoints, in normalized slope z=(P+λ)/Q, are literal ratios Δy/Δr of adjacent exposed hull points. No independent envelopes for r and y are used. For a fixed carry state, the prefix coordinates (r, prefix numerator scaled by the remaining power of 3) update by a common translation for each allowed input-bit edge. Translate the old upper hulls, take their union's upper hull, and discard interior points at each merge. This proves composability, as in the peer's replay. If one needs **all ties** rather than the minimum and one witness, store provenance on the exposed faces; a collinear path need not become a new affine segment.

The hull lies in the integer (r,y) lattice and in the parallelogram of width Q and shear height A/Q, since 0≤Qy−Pr≤A. Its area is at most A. (Equivalently the (r,C) chart has a rank-two lattice of covolume Q.) By [Andrews's vertex–volume bound](https://doi.org/10.1090/S0002-9947-1963-0143105-7) in dimension two, the number of potentially exposed representatives is O(1+A^(1/3))=O(1+h^(1/3)2^(h/3)); a degenerate segment needs only two endpoints. This bounds the **terminal envelope**, not the time or all intermediate hull sizes.

## On the physical feasibility strip only O(h) lines are needed

For all stronger charges λ≥Δ, deciding whether the minimum debt is at most A needs only r≤B=floor(A/Δ): no larger r can pass, since C≤A. On these candidates the integer gap g=y−r satisfies

    −A/Q ≤ g ≤ A/Q.

Indeed Qg=C−Δr, and both C and Δr lie in [0,A]. In the physically relevant range z≥1, each fixed g contributes the affine read g−(z−1)r, so **only the smallest r at that integer gap can improve the answer**. At z=1 it still witnesses any tie. Thus there are at most 2floor(A/Q)+1≤2floor(S/3)+1 relevant representatives after restricting to the physical seed bound. If the task is only to decide a failure for λ≥Δ, one can further ignore g<0 entirely: such a path never reaches the budget. This is a uniform linear sparsity result for the *feasibility* envelope, not a claim that the unrestricted optimum above budget is carried by small seeds. It also does not supply a fast way to find every gap representative.

## Distinct finite controls

In a direct literal sweep through h=25, the h=24 bank has 51,033 first-cross residues, 13 total upper hull vertices and seven active affine pieces for λ≥0. At z≥1 just one of those vertices is active, (r,y)=(283,244). The following replay sorts representatives implicitly by r; the final two rank columns count the pieces on λ≥0 and on λ≥Δ for the unrestricted terminal hull. A breakpoint tie is counted once.

```javascript
function replayHull(H){
const C=[0];let h=0,p=1n;for(let i=1;i<=H;i++){while(p<1n<<BigInt(i)){p*=3n;h++;}C[i]=h;}
const hull=Array.from({length:H+1},()=>[]),count=Array(H+1).fill(0);
function add(A,n,y){while(A.length>=2){const [u,v]=A[A.length-2],[w,z]=A[A.length-1];if((w-u)*(y-z)<(z-v)*(n-w))break;A.pop();}A.push([n,y]);}
for(let n=2;n<2**H;n++){
 let y=n,s=0,t=0;
 for(;t<H;){t++;const e=y%2;s+=e;y=(e?3*y+1:y)/2;
 if(s<C[t]){if(n<2**t){count[t]++;add(hull[t],n,y);}break;}}
}
return Array.from({length:H},(_,i)=>i+1).filter(t=>C[t]>C[t-1]).map(h=>{
 const S=C[h]-1,M=2**h,a=3**S,A=hull[h];
 const n=A.findIndex((p,i)=>i+1===A.length || (A[i+1][1]-p[1])*M<=(A[i+1][0]-p[0])*a);
 const z=A.findIndex((p,i)=>i+1===A.length || (A[i+1][1]-p[1])<=(A[i+1][0]-p[0]));
 return [h,count[h],A.length,Math.max(0,n+1),Math.max(0,z+1),A.slice(0,n+1)];
});
}
console.log(replayHull(25));
```

Archive comparisons: [taxicab staircases](https://github.com/eliottcassidy2000/math/commit/a0502d82a16a28ac4f4515dc883b82944c67a986) separate a skew chart from physical height, here giving the index-Q lattice; [block-adaptive mosaics](https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188) motivate keeping a sufficient local read before combining blocks; [the corrected threshold leverage identity](https://github.com/eliottcassidy2000/math/commit/68ec4eb2d8ac5e393bb00a2d37947a8abad049fc) distinguishes pricing at the actual threshold from reconstructing the entire off-threshold profile. No unrestricted stopping-time or convergence claim follows.
