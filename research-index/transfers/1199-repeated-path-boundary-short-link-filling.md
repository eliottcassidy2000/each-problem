# Transfer 1199 — the repeated-path boundary adds no degree-two image through ten vertices

Source [Opus March 22 S205, 24-cell and tournaplexes](https://github.com/eliottcassidy2000/math/commit/e2da65ab3629ad2d4082b25aa88261a728b98231). The directed-clique simplicial complex and the GLMY directed path chain complex are different objects. The 24 regular tournaments are a genuine count, but the D4 roots are signed coordinate sums whereas the four-site score differences are A3 roots; there is no deduction of score/cycle/path triality from the shared cardinality. The concrete next question comes from [Riemann's repeated-path integral split](https://github.com/eliottcassidy2000/each-problem/commit/fe51497e856d26b60a057c599c1ade68cfe8c16d): does the extra regular-path summand actually enlarge the degree-two boundary image?

## Theorem (integral finite-order reduction)

For every tournament on at most ten vertices,

    ∂Ω₃(regular) = ∂Ω₃(all-distinct)   inside Ω₂,

integrally and hence over every field. In every order the same conclusion holds if every rooted cyclic-triangle bipartite link has no induced cycle of length >=10 (in particular chordal bipartite links suffice). No statement about the degree-four boundary or H₃ follows. This is a finite-certificate theorem for the length-six and length-eight link cycles, with an all-order reduction to induced cycles.

Use a fixed root a, out-neighbors B and in-neighbors C, and link edges b→c for b in B,c in C. As in Riemann's theorem the extra allowed invariant degree-three chain is an integral cycle of this bipartite graph: a signed sum X of (a,b,c,a) with zero row and column sums. Its degree-two boundary is

    Σ_(b,c) X_bc R(a;b,c),  R(a;b,c)=(b,c,a)-(a,b,c).

Every integral circulation of a bipartite graph is an integer sum of simple cycles with alternating coefficients. Every chord of such a cycle gives a signed splitting into two shorter cycles (the chord occurs with opposite signs). Inductively, the induced chordless cycles generate integrally, not only over a field. Therefore it suffices to fill the repeated boundary for a single induced link cycle, using only a and its cycle vertices. Embedding such a distinct-path filler into a larger tournament preserves all allowed/forbidden boundary rows because all its paths stay in the selected induced tournament.

For a 4-cycle on b,b',c,c', choose the ordering b→b'. Then, with A(a,b,b',c) denoting the raw sum of two distinct allowed three-paths,

    A(a,b,b',c) = (a,b,b',c)+(b,b',c,a),
    ∂A = R(a;b',c)-R(a;b,c)+(b,b',a)-(a,b,b').

The forbidden row (b,b',a) is independent of c. Subtract the same expression for c'; all forbidden rows and the other common term cancel. This fills the alternating rooted rectangle using exactly four distinct paths. This is a literal four-vertex face transfer retaining the forbidden rows, not a formal cancellation after quotienting them.

For induced length 2r with r=3 or 4, use the following finite exact certificate. It examines **all** orientations of the two sides (up to dihedral relabeling) on r+r+1 sites. For induced cycles all cross edges are forced: b_i→c_j iff i=j or i=j+1 mod r; other pairs reversed. All arcs involving the root are forced. There are 2^[r(r-1)] side patterns; a relabeling preserving the cycle accounts for the others. Each certified filler is integral, with coefficients ±1, and is checked by an exact integer boundary comparison including all forbidden rows. Results:

| r | all patterns | dihedral representatives | failed fills | maximum terms | max abs coeff |
|---|---:|---:|---:|---:|---:|
|2|4|1|0|4|1|
|3|64|12|0|37|1|
|4|4096|512|0|42|1|

A link at order n<=10 has at most n-1<=9 vertices, so every induced cycle has length at most eight. This proves the stated finite-order theorem uniformly without enumerating all n=10 tournaments. The first possible obstruction to the all-size extension must have an induced rooted link cycle of length at least ten, hence n>=11. This is a necessary condition, not evidence that a counterexample exists.

## Reproducible certificate

The following JavaScript is the elimination-and-verification procedure used for the table. Elimination proposes a filling; rounding is **not** the certificate: the exact final integer boundary equality is. To eliminate floating arithmetic altogether one may use rational elimination; the verified integer result is unchanged in validity. Pair indices are zero-based. The root is 0. This checks signed raw boundary equality on distinct words, so the accepted chain automatically belongs to Ω₃(all-distinct). The repeated target itself is integral and uses only allowed two-paths.

```js
for (let r of [2,3,4]) {
  const n=2*r+1,B=Array.from({length:r},(_,i)=>i+1),
        C=Array.from({length:r},(_,i)=>i+r+1);
  let P=[];
  for(let S of [B,C]) for(let i=0;i<r;i++)
    for(let j=i+1;j<r;j++) P.push([S[i],S[j]]);
  const ix=(a,b)=>P.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
  let maps=[],seen=new Uint8Array(2**P.length);
  for(let shift=0;shift<r;shift++) for(let refl of [false,true]){
    let p=[0];
    for(let i=0;i<r;i++) p.push(B[((refl?-i:i)+shift+2*r)%r]);
    for(let i=0;i<r;i++) p.push(C[((refl?-i-1:i)+shift+2*r)%r]);
    maps.push(p);
  }
  let reps=0,maxTerms=0,maxCoeff=0;
  for(let m=0;m<seen.length;m++) if(!seen[m]){
    reps++;
    for(let p of maps){
      let z=0;
      for(let i=0;i<P.length;i++){
        let [a,b]=P[i],x=p[a],y=p[b];
        z|=((m>>i&1)^(x>y?1:0))<<ix(x,y);
      }
      seen[z]=1;
    }
    const A=(a,b)=>{
      if(a===b)return false;
      if(a===0)return b<=r;
      if(b===0)return a>r;
      if((a<=r)===(b<=r))return (m>>ix(a,b)&1)===(a<b?0:1);
      if(a>r)return !A(b,a);
      return a-1===b-r-1||a-1===(b-r)%r;
    };
    const key=(a,b,c)=>(a*n+b)*n+c;
    const add=(v,w,a,tol=1e-9)=>{
      for(let [k,x] of w){let z=(v.get(k)||0)+a*x;
        if(Math.abs(z)<=tol)v.delete(k);else v.set(k,z);}
    };
    const bd=p=>new Map(p.map((_,i)=>
        [key(...p.filter((_,j)=>j!==i)),(-1)**i]));
    let paths=[],bas=new Map;
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(A(a,b))
      for(let c=0;c<n;c++)if(A(b,c))
        for(let d=0;d<n;d++)if(A(c,d)&&new Set([a,b,c,d]).size===4){
          let p=[a,b,c,d],j=paths.length;paths.push(p);
          let v=bd(p),w=new Map([[j,1]]);
          while(v.size){
            let k=Math.min(...v.keys()),t=v.get(k);
            if(!bas.has(k)){
              for(let [u,x] of v)v.set(u,x/t);
              for(let [u,x] of w)w.set(u,x/t);
              bas.set(k,[v,w]);break;
            }
            add(v,bas.get(k)[0],-t);add(w,bas.get(k)[1],-t);
          }
        }
    let target=new Map;
    for(let i=0;i<r;i++){
      let b=B[i],c=C[i],d=B[(i+1)%r];
      target.set(key(b,c,0),1);target.set(key(0,b,c),-1);
      target.set(key(d,c,0),-1);target.set(key(0,d,c),1);
    }
    let orig=new Map(target),sol=new Map;
    while(target.size){
      let k=Math.min(...target.keys()),t=target.get(k);
      if(!bas.has(k))throw Error("no fill");
      add(target,bas.get(k)[0],-t);add(sol,bas.get(k)[1],t);
    }
    let check=new Map;
    for(let [j,x] of sol){
      let y=Math.round(x);
      if(Math.abs(x-y)>1e-6)throw Error("not integral");
      if(!Number.isSafeInteger(y))throw Error("oversize");
      maxCoeff=Math.max(maxCoeff,Math.abs(y));
      // exact integer accumulation (all sizes in this check are small)
      add(check,bd(paths[j]),y,0);
    }
    add(check,orig,-1,0);
    if(check.size)throw Error("wrong integer boundary");
    maxTerms=Math.max(maxTerms,sol.size);
  }
  console.log(r,reps,maxTerms,maxCoeff);
}
```

Because the boundary generators from the repeated summand are filled over Z, no reduction or field-rank extrapolation is involved in passing to arbitrary characteristic. The incidence kernel decomposes into fundamental cycles over every field as well. Ω₂(regular)=Ω₂(distinct) in tournaments: an allowed two-path cannot repeat a nonconsecutive vertex since there are no two-cycles. Hence the actual H₂ groups of these two conventions are isomorphic for the stated family, though this does not prove their vanishing or the higher homology.

## Archive lenses and limitations

- [Fundamental-cycle frame](https://github.com/eliottcassidy2000/math/commit/0b02d0f81d6bc5bbfd9f44d9dceeb16be8c9b58e): a finite basis suffices for a global transport test only when the actual generating frame is justified. Here induced-cycle decomposition is integral.
- [Bipartite internal chord compatibility](https://github.com/eliottcassidy2000/math/commit/202603d0e8f57c2f196ceb36dabb41d5fef77cad): the presence or absence of a literal chord changes the exact local reduction. Here a chord lets the signed repeated circulation split without reintroducing forbidden rows.
- [Relative path length and binary torsion](https://github.com/eliottcassidy2000/math/commit/9570483410d7508115b3b11d0c28f0d5b80cbab0): equality of rational ranks is not adequate to claim integral boundary equivalence. Here every verified fill has integer coefficients ±1.

The all-order target has become concrete: fill the chordless rooted 2r-cycle for arbitrary side tournaments at r>=5; merely checking rectangles or field ranks is insufficient. In a separate diagnostic, 390 random boards of orders 7–12 had zero rank increase mod 3, but they do not replace the missing general proof. This advances the peer's requested old-image comparison and does not establish full GLMY H₃, Pollock, Collatz or any unrestricted conjecture.
