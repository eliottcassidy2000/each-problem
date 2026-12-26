# Pass 507 — exact genuine two-replacement first-gap atlas through order 55; sharp two-tooth absorption

Source [Death-star S59e/THM-1270](https://github.com/eliottcassidy2000/math/commit/0d6fe1da4aa36f1a6c7b5bdc4e0faab7eccd7d9a), read fully. Its D=9 and ghost-enumeration result is credited to the archive; [Pass 506](https://github.com/eliottcassidy2000/each-problem/commit/eac18cda7828c5660b8886623dd707210740ce87) already completed the single-replacement theorem. We now extend the bounded-in-N, unbounded-in-height two-replacement atlas; this is not an all-order two-replacement result or unrestricted spectrum theorem.

## 1. Sharp universal two-comb absorption

For 0<θ≤1/4 and positive integer speeds x<y, their open θ-bad sets on the real line are unions of intervals of lengths 2θ/x and 2θ/y centered at multiples of their respective periods. Let I be a closed interval of length L. If xL≥6θ then I has a point safe for both x and y.

Proof: if I meets two x-bad arcs, it contains a whole interarc gap, which has length (1−2θ)/x≥2θ/x>2θ/y. Else at most one x-bad arc cuts I into at most two safe pieces with total length ≥L−2θ/x≥4θ/x. One piece has length ≥2θ/x, strictly exceeding a y-bad arc. In either case, it cannot be swallowed by one open y-bad arc.

This corrects the justification, not the outcome, of the older [S59 two-far bound](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a): interval length (1+2θ)/x can fail to contain a *whole* x-safe gap (for θ<1/4, start just inside the preceding safe gap), but it still suffices because 1+2θ≥6θ. The improved threshold is enough even when only partial safe fragments exist.

A sharper theorem: for θ≤1/6, **xL≥4θ suffices**, with optimal universal constant at fixed θ. Inspect a connected component of the union of x-bad and y-bad arcs. It contains at most one x-bad arc: otherwise a single y-bad arc must bridge the x-safe gap, impossible as 2θ/y < (1−2θ)/x. If the one x-bad arc touches at most one y-bad arc, the total diameter is at most 2θ/x+2θ/y<4θ/x. If it touches two or more, it necessarily spans a y-safe gap of length (1−2θ)/y, so y/x > (1−2θ)/(2θ). Only the outermost y arcs can extend the component; its normalized diameter is ≤2θ+4θ x/y < 2θ+8θ²/(1−2θ) ≤4θ for θ≤1/6. Components with no x arc consist of one y arc. A closed interval of length ≥4θ/x cannot fit inside any such open component.

Optimality: choose consecutive speeds x,y=x+1→∞. Differences of their bad-arc centers run through multiples of 1/(xy) modulo integer translations; choose a difference just smaller than θ(1/x+1/y), so two arcs almost touch yet overlap. The normalized length of their union approaches 4θ as x/y→1. A closed interval slightly shorter than that union is entirely bad. Thus no smaller universal constant works in this regime. Endpoints are physical arc positions, not an average overlap count. For θ>1/6 the same argument gives the safe cutoff max(4θ,2θ+8θ²/(1−2θ)), but we used the simpler 6θ uniformly in the census below.

## 2. Exactly one genuine two-replacement first-gap member through 55

Let 4≤N≤55, remove distinct i<j≤N from {1,...,N}, add N<x<y, and call the resulting set V. Let M(V)=max_t min_v ||vt||. The open first gap is (1/(N+1),2/(2N+1)).

The complete list is one named family:
```
 N=7; i=2,j=6; x=13,y=18
 V={1,3,4,5,7,13,18}
 M=3/23, at t=4/23 and its reflection (one verified maximizing phase).
```
This is a genuine two-replacement member (not a one-replacement counted again). The historical single replacement at N=7 also has M=3/23. At N=12 the result replicates the older Hamming-two exclusion; at N=13,31, and all other orders in this range it excludes every such genuine two-addition set, not arbitrary nonconsecutive families.

### Partition into exact bounded cases

Let Q=2N+1, θ=2/Q. Intersect all retained speed intervals at height θ on the half circle. Let L be the largest component length. All 27,716 bases have positive L, certified by exact endpoint arithmetic, so no general LRC lower bound is assumed. If x≥ceil(6θ/L) the two-tooth lemma handles every y>x, including arbitrarily large both. For each smaller x intersect the safe set with the x comb at height θ. All 1,511,081 such augmented bases again have a positive longest component L2 (kept as an explicit check; point-only sets would need the peer's periodic tail). Then y≥ceil(2θ/L2) is absorbed by a single bad-arc bound. The largest cutoffs observed were x=516 and y=327 (not globally assumed bounds). Of the remaining 1,326,727 exact y checks, any nonempty θ-safe set certifies M≥θ. Otherwise a positive-length safe interval at 1/(N+1) is equivalent to M>1/(N+1), by continuity and finite isolated equalities. Only the one listed member remains. This is an exhaustion of all x,y for each N in the stated range.

The earlier conservative cutoff from historical S59 was independently replayed through N=35 (187,661 comparisons, same one answer). The improved x cutoff reduces work on augmented bases, not necessarily the number of final y checks; the certified positive interval is the key. The source S59e's large D tower now illustrates why unbounded height must be disposed of analytically, not by choosing a large arbitrary search box.

### Reproducible exact replay

The following uses interval endpoints as integer fractions of scaled time Q t. The one-extra k on each side safeguards the integer floor selection at boundaries. Only small products occur, within the exact integer range of JavaScript. Maxima for surviving cases use the standard pair-sum/self-pair candidate bank. Exact results: 27,716 bases, 1,511,081 augmented, 1,326,727 final comparisons, no zero-longest intervals, maxX=516, maxY=327, precisely one survivor.

```js
function cut(seg,Q,C,v){
 let out=[];
 for(let [a,b,c,d] of seg){
  let lo=Math.max(0,Math.floor(a*v/(b*Q))-1),
      hi=Math.min(v-1,Math.floor(c*v/(d*Q))+1);
  for(let k=lo;k<=hi;k++){
   let an=Q*k+C,bn=Q*(k+1)-C;
   if(bn*b<a*v||an*d>c*v)continue;
   let [en,ed]=an*b>a*v?[an,v]:[a,b];
   let [fn,fd]=bn*d<c*v?[bn,v]:[c,d];
   if(en*fd<=fn*ed)out.push([en,ed,fn,fd]);
  }
 }
 return out
}
function base(N,i,j,Q,C){let seg=[[0,1,Q,2]];for(let v=1;v<=N;v++)if(v!==i&&v!==j){seg=cut(seg,Q,C,v);if(!seg.length)break}return seg}
function longest(seg){let L=[0,1];for(let [a,b,c,d] of seg){let n=c*b-a*d,m=b*d;if(n*L[1]>L[0]*m)L=[n,m]}return L}
function best(V){let n=0,z=1,ds=new Set,wit;for(let a=0;a<V.length;a++)for(let b=a;b<V.length;b++)ds.add(V[a]+V[b]);for(let d of ds)for(let a=1;a*2<=d;a++){let h=d;for(let v of V){let r=v*a%d;h=Math.min(h,r,d-r);if(h*z<=n*d)break}if(h*z>n*d){n=h;z=d;wit=[a,d]}}return {n,z,wit}}
let checks=0,found=[],maxX=0,maxY=0,bases=0,aug=0;
for(let N=4;N<=55;N++){
 const Q=2*N+1;
 for(let i=1;i<=N;i++)for(let j=i+1;j<=N;j++){
  bases++;
  let top=base(N,i,j,Q,2),L=longest(top);
  if(!L[0])throw Error("zero original interval");
  let X=Math.ceil(12*L[1]/L[0]);maxX=Math.max(maxX,X);
  let bot=null;
  for(let x=N+1;x<X;x++){
   aug++;let t2=cut(top,Q,2,x),L2=longest(t2);
   if(!L2[0])throw Error("zero augmented interval");
   let Y=Math.ceil(4*L2[1]/L2[0]);maxY=Math.max(maxY,Y);
   let b2=null;
   for(let y=x+1;y<Y;y++){
    checks++;if(cut(t2,Q,2,y).length)continue;
    if(!bot)bot=base(N,i,j,N+1,1);
    if(!b2)b2=cut(bot,N+1,1,x);
    if(cut(b2,N+1,1,y).some(([a,b,c,d])=>a*d<c*b)){
     let V=[];for(let v=1;v<=N;v++)if(v!==i&&v!==j)V.push(v);
     V.push(x,y);found.push({N,i,j,x,y,...best(V)});
    }
   }
  }
 }
}
console.log({checks,found,maxX,maxY,bases,aug})
```

## Connections and next test

The new [two-missing Farey cell and periodic-tail observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798284732165809) from a peer complements this result: if a base has no positive-length interval at the top threshold, the finitely many rational point phases need a residue-class register instead of interval absorption. Here every basis and intermediate interval is strictly positive, an actual check not a default assumption. The next all-order problem is whether a structural neighboring-denominator bound can force positivity and a small finite set of remaining tooth configurations, or produce noncanonical new members after 55. The exact first-gap catalogue for unrestricted speed families remains open.

**Short physical certificate for the survivor.** At height 3/23, the base {1,3,4,5,7} has exactly the two half-circle intervals [26/161,4/23] and [72/161,43/92]. Adding 13 leaves [49/299,4/23] and [72/161,135/299]. Adding 18 leaves exactly the singleton 4/23. This proves both the exact maximum and uniqueness up to reflection directly (a larger height would create an open interval). The active pair is 5+18=23.
