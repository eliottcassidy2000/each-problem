# S460: exact one-hole shell clearance and bridge-breaking at bounded owner

**PROVED.** This transfers [S460 Zeckendorf-shell reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-zeckendorf-shell-bridge-s460.md), [HYP-1920](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1920-lrc-zeckendorf-shell-certificate.md), and the [actual S460 computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_zeckendorf_bridge_s460.py). Source codex:2026-05-31:S460. It resolves the bounded-owner branch exactly, but does not close the arbitrary high owner.

Write V_d={1,...,N} minus d, d<N, and M(V)=max_t min_{v∈V}||vt||. For N≥7,

    min_{1≤d<N} M(V_d) = 1/(N−1),

uniquely at d=N−1. In particular every noninitial N−1-element support in [1,N] has strictly better clearance than 1/N; the only tight support in this box is the initial segment (d=N). At N=3,4,5,6 the corresponding minima for d<N are respectively 2/5,2/7,2/9,1/5, achieved at d=1,2,2,{3,5}. The general proof for N≥7 is elementary; the four small minima are finite exact pair-bracket checks.

## Coarse row breaking of the base fan

In a hypothetical strict cover with maximal speed N, every modulus q≤N must divide a selected speed. This is equivalent to including every speed floor(N/2)+1,...,N, since such a modulus has no other available payer and every smaller q has a multiple above N/2. By [the exact base-gate fan theorem](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a), all units and one lower multiple of each maximal proper divisor are necessary. For odd primes ℓ|N, (ℓ−1)N/ℓ>N/2 already pays that group. Only the group ℓ=2 forces the extra N/2. Thus coarse rows plus base fan together force

    {floor(N/2)+1,...,N} ∪ U(N) ∪ {N/2 if N even composite}.

For N14 this removes the locally free bridge as an obstruction: 8,10,12 already belong to the coarse forced set, which has size 11 overall. This alone does not exceed the 13-speed budget. The actual circular inequality below closes the residual bounded shell rather than asserting that accounting suffices at arbitrary height.

## Explicit actual witnesses

1. If d>N/2, use t=1/d. No remaining speed is divisible by d, so all distances are ≥1/d, strictly >1/(N−1) except d=N−1. In this last case the contained consecutive block 1..N−2 bounds M≤1/(N−1) by circular packing, and speed N is safe at the exhibited t.
2. If d=1, use t=1/(N+2). All speeds 2,...,N have distance ≥2/(N+2), strictly >1/(N−1) for N≥7.
3. If 2≤d≤N/2, choose ε=+1 or −1 to minimize B=max{v≤N:v≡−ε mod d}. Both such classes are nonempty and B≥N−d+1. Put

       x=1/(B+2d),  t=(1+ε x)/d.

   Every surviving multiple v of d satisfies v≥2d and its displaced norm is vx/d≤1/2, hence ≥2x. Every nonmultiple with residue −ε mod d (adverse side) initially has distance 1/d and moves by at most Bx/d, hence retains ≥(1−Bx)/d=2x. For d≥3 the other residue of distance 1/d moves **away** from zero. Since Nx<1, its norm after displacement remains ≥1/d (its phase is within [1/d,2/d] or the reflection, and d≥3). All other residues start at distance at least 2/d, and lose <1/d, so exceed 1/d≥2x. For d=2 the two signs are the same residue class and all nonmultiples are already handled by the adverse-side estimate. Thus all speeds are safe at clearance at least 2/(B+2d).

If 3≤d and 2d≤N−2, choosing the better of the two distinct residue classes ensures B≤N−1, so B+2d≤2N−3. If N=2d+1, choose the adverse residue −1; B=2d−1=N−2 and again B+2d=2N−3. If N=2d, choose the adverse residue +1; B=d+1, so B+2d=3d+1<4d−2=2N−2 for d≥4. If d=2 then B≤N so B+4≤N+4<2N−2 for N≥7. In all cases the explicit witness strictly exceeds 1/(N−1), proving uniqueness.

The source's Zeckendorf digit labels do not by themselves imply this margin. The genuine extra mark is the modular sign of the one displaced extreme class, after coarse fan constraints have fixed the shell. This is a bounded-height certificate for the *physical* integer columns.

## Exact witness and low-order replay

11,160 direct rational witness checks for N=7..150, all omitted d<N. Each strict comparison is exact. An independent pair-sum maximum enumeration based on [S431 brackets](https://github.com/eliottcassidy2000/each-problem/commit/8c5715a149cf617537306fafb7845721c52ab9ee) checked all 779 one-hole supports N=3..40, including the small exceptional minima.

```js
let checks=0;
for(let N=7;N<=150;N++)for(let d=1;d<N;d++){
 let a,b;
 if(d===1){a=1;b=N+2}
 else if(2*d>N){a=1;b=d}
 else{
  let Bplus=0,Bminus=0;
  for(let v=1;v<=N;v++)if(v!==d){
   if(v%d===d-1)Bplus=v;if(v%d===1)Bminus=v;
  }
  let eps=Bplus<=Bminus?1:-1,B=Math.min(Bplus,Bminus);
  a=B+2*d+eps;b=d*(B+2*d);
 }
 let h=Math.min(...Array.from({length:N},(_,i)=>i+1).filter(v=>v!==d).map(v=>{
  let r=v*a%b;return Math.min(r,b-r);
 }));
 if(h*(N-1)<b||(d<N-1&&h*(N-1)<=b))throw Error([N,d,a,b,h]);
 checks++;
}
console.log(checks); // 11160
function best(N,d){
 let S=Array.from({length:N},(_,i)=>i+1).filter(v=>v!==d),A=0,B=1;
 for(let u of S)for(let v of S){
  let Q=u+v;
  for(let j=1;j<Q;j++){
   let h=Math.min(...S.map(x=>{let r=x*j%Q;return Math.min(r,Q-r)}));
   if(h*B>A*Q){A=h;B=Q}
  }
 }
 return [A,B];
}
for(let N=3;N<=6;N++){
 let a=1,b=1,ds=[];
 for(let d=1;d<N;d++){
  let[A,B]=best(N,d);
  if(A*b<a*B){a=A;b=B;ds=[d]}else if(A*b===a*B)ds.push(d);
 }
 console.log(N,a,b,ds);
}
```

Three roots: [S440 minimal base fan](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a), [S421 exact missing-multiple Farey deck](https://github.com/eliottcassidy2000/each-problem/commit/a3229ac2b00f239e6ed3cfe0b9baa07a6c52c057), and [S450 tight moduli](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f) isolate the bounded physical shell. Erdős's [W30 exact tight-locus proof](https://github.com/eliottcassidy2000/each-problem/commit/2854c71e7c40e0d793fe82ebe2e78441039b67e6) uses a finite transversal for a substantially wider box. Here the one-hole shell is closed uniformly in N by a single explicit residue-adaptive displacement.
