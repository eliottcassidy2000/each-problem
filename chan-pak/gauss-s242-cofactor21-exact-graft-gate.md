# S242 extension: exact cofactor-21 graft gate and a physical counterexample

Status: proved all proper rooted grafts. Source [THM-5107](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md) excludes normalized cofactor seven but explicitly leaves cofactor twenty-one unexcluded. We classify the latter exactly and prove that it occurs physically, despite the raw full-count exclusion of 21.

Use the source's physical notation. A rooted nonsink source has (D,E,U,d), f=U-D-d+E even nonnegative; D,d odd with 1<=d<=D and E<=min(d,(D-1)/2). A nonempty gadget B has H=H(B), Q=ordered spanning two-path covers allowing empty paths, g=gcd(H,Q). Put h=H/g, q=Q/g. For the actual proper graft N,
 N/g = h d + q(D-E) + (q-h)f.          (1)
For a gadget of order n>=2, q is divisible by4, h odd positive, q>=(n+1)h>=3h, and h+q<=N/g. For a singleton g=1 and raw H=21 is impossible by the inherited exclusion.

**Theorem.** A proper graft has N/g=21 iff the gadget satisfies Q=20H and the source is a transitive tournament rooted at its penultimate vertex. The normalized gadget pair is then exactly (1,20), and N=21H. In particular cofactor21 can occur for actual strong outputs; it cannot be excluded by the physical seven-gate argument.

Proof. For N/g=21, q>=3h and h+q<=21 imply h in {1,3,5}.
- h=5 forces q=16. But q/h<4, so n<=2 by the cut bound, and H=1 for n<=2. Then h cannot equal5.
- h=3 forces q=12 or16. If D>=3, then D-E>=2, so (1)>=3+24>21. If D=1 then d=1,E=0; (1)=h+q+(q-h)f with f even. The base values 15 and19 are both below21 and the first positive f step already exceeds21. Neither is possible.
- h=1 gives q=4,8,12,16,20. The pair (1,4) is the actual transitive two-vertex gadget; replacing B by it would give raw count21 on the same physical source, contradicting the inherited exclusion. For D>=3 and q>=12, D-E>=2 gives (1)>=25. At q=8, D>=5 gives at least25; D=3 permits E=0 or1. E=0 gives at least25, and E=1 gives 17 or19 before the even f increment of at least14, never21. For D=1, d=1,E=0, equation (1)=1+q+(q-1)f. Of q=8,12,16,20 and even f>=0, only q=20,f=0 works.

Thus D=1,d=1,E=0,f=0 and normalized pair (1,20). A tournament with D=1 is transitive (a cyclic triangle yields at least3 spanning paths by insertion). If its root has s successors, U=2^s: the root-starting distinguished path may choose any subset of the successors, no predecessor, and both paths are then increasing in the transitive order. Hence f=0 gives U=2 and s=1, i.e. penultimate root. Conversely for such a root (1) gives N=H+Q=21H whenever Q=20H, so g=H and N/g=21. QED.

## Literal smallest strong witness

The seven-site tournament with outgoing bit rows
  B=[64,53,113,55,1,81,26]
has (H,Q)=(37,740), strongly connected by reachability from every root. Use the two-vertex transitive source a->v rooted at a. Its graft is the triangle inflation a->v->B->a, hence strong even without assuming internal B strong. The actual nine-vertex rows, with a,v first, are
  T=[2,508,257,213,453,221,5,325,105].
Direct exact subset DP gives H(T)=777=21*37, Q(T)=15156, so gadget content g=37 and normalized count21. The input gadget is not itself a count-1 gadget: its divided pair (1,20) is nonphysical because H=1 forces transitivity, and Q(TT_n)=2^n cannot be20. This exactly explains why division by gadget gcd fails as a physical normalization.

A complete labelled census of all tournaments of order1..6 finds no Q=20H (33,867 boards total, including the singleton). Thus the smallest gadget order is7, and a proper graft needs at least two source vertices. The displayed order9 is the smallest possible for cofactor21. The source classification and triangle inflation show that strong outputs have no additional singleton prefix on A; the minimal strong source is precisely the directed edge. The gadget bound n+1<=Q/H=20 gives n<=19 for every such representation. We do not classify all gadgets with the ratio20.

## Replay

Subset DP computes H(S) for every subset, then Q by complementary products. Exhaust every orientation of each pair at n<=6, with no sampling. Direct DP at n=7 and n=9 verifies the witness and count; reachability confirms strongness. Code for the literal witness:
```js
function stats(n,A){
 let B=1<<n,dp=new Float64Array(B*n),h=new Float64Array(B);h[0]=1;
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<B;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){
 let v=dp[s*n+i];h[s]+=v;let m=A[i]&~s;
 while(m){let bit=m&-m,j=Math.log2(bit);dp[(s|bit)*n+j]+=v;m^=bit}
 }
 let q=0;for(let s=0;s<B;s++)q+=h[s]*h[B-1-s];return [h[B-1],q]
}
let count=0;
for(let n=1;n<=6;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 for(let m=0;m<2**pairs.length;m++){let A=Array(n).fill(0);
 pairs.forEach(([i,j],k)=>{if(m>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
 let [h,q]=stats(n,A);if(q===20*h)throw Error("small witness");count++}
}
if(count!==33867)throw Error("scope");
const B=[64,53,113,55,1,81,26],T=[2,508,257,213,453,221,5,325,105];
if(stats(7,B).join()!=="37,740"||stats(9,T).join()!=="777,15156")throw Error("witness");
```

Three archive lenses: [literal two-path defect](https://github.com/eliottcassidy2000/each-problem/commit/7189116766f62f92af6b89ca1eaccc3b4612b824), [component seams](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). This resolves the normalized 21 gate, not raw H=21. It also gives a real counterexample to any proposed blanket extension of the cofactor-seven obstruction. No general Chan–Pak solution.
