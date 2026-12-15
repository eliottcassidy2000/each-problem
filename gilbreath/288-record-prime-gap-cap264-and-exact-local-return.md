# Record gap 288: local cap 264, minimum return 147, and a mod-68 source certificate

The gap is 1,294,268,491 to 1,294,268,779 (see the [maximal-gap table](https://primerecords.dk/primegaps/maximal.htm)). Index the latter prime by zero. Depth 1 means an actual prime gap; each depth replaces adjacent entries by their absolute difference, indexed by the right endpoint. Exact sieving and folding for ending offsets −300 through +60,000 gives first uniform depths 259, 261, 264 for caps 8, 6, 4 respectively. This is a checked local band, not a claim about the first global failure of any cap or about the leading 1 of Gilbreath.

At depth 245, offset +64 reaches 30 (prime endpoints 1,294,264,537 and 1,294,269,829). At depth 263, offset +100 still reaches 6 (endpoints 1,294,264,957 and 1,294,270,531). The larger-parent path from each reaches the record gap with tolls 258 and 282. With actual flanks frozen, varying the marked gap H over positive even integers gives sharp cap-four cutoffs: H≤276 at (0,245), H≤262 at (+64,245), H≤282 at (+100,263), and H≤292 at (0,264). The shifted (+100,263) response is identically 6 beyond H=290, even though the straight continuation at (0,245) is H−272 for H≥272. To verify the cutoffs, fold for H up to 310, then propagate affine pairs (slope, intercept), selecting each difference's eventual sign and requiring the sign to hold at 310. These four tests are not full-collar tests; see [Nemenyi's full collar](https://github.com/eliottcassidy2000/math/blob/dc012684644f9b88daf182e3ab6ae8d06cdf2bee/research/nemenyi_gilbreath_288_gap_two_cold_edges_hidden_interior_exact_cut.md).

## Minimum local guard

Set B(j) to one plus the greatest hot relative depth d−245 at column j, or 0 if none. A profile g(j)≥B(j) pays `1[g(j)>0]+max(0,g(j−1)−g(j))` per column. This counts the positive-depth checked cells at relative depths from g(j) through max(g(j),g(j−1)); the existing zero-depth frontier is not counted. A subsequent absolute difference of two numbers in [0,4] remains in that range. Clipping heights at max B=19 never increases cost; if a height exceeds 19 the total descent strictly decreases under clipping on a zero-pinned finite band. No optimum extends to the left or right of the support of B: removing an exterior tail saves occupied columns without increasing total descent. Dynamic programming over adjacent heights, with a parallel exact count, gives minimum **147** and **4,134,380,395,485,600** minimizers. One simple minimizer has plateaus [0,40]:15, [44,45]:2, [64,123]:19, [144,147]:4. This follows the [earlier 282-gap geometry](https://github.com/eliottcassidy2000/math/blob/21b2dafc8fe6e33ab618a61ee18dfd10a0b3b284/research/gilbreath_282_gap_exact_local_guard_and_two_marks.md).

## Four exact marks, only the mod-3 wheel

Take raw labels at offsets −264 through +148, retain their ordered residues modulo 68, and pin four labels: −264=1,294,262,657; −1=1,294,268,491; 0=1,294,268,779; +148=1,294,271,569. Require each lifted label to be nonzero mod 3. Choose R by starting at the left anchor and successively adding the least strictly positive gap of the required residue. Then all possibilities are R_i+68k_i with nonnegative weakly increasing k_i, last k fixed by the right anchor. The backward reachability table prunes exactly impossible prefixes. Exhaustive replay gives **2,016 lifts**. Every lift certifies the displayed 147-cell profile and retains both focal heights (30,6) exactly. No actual-primality assertion is made about the other lifts. This trades two more exact anchors for dropping mod 5 and 7 from [Littlewood's two-anchor certificate](https://github.com/eliottcassidy2000/math/blob/f6e14e56ff28fc3b93db8dcee58ccc4f5ba96d12/research/gilbreath_288_mod68_three_caps_two_anchor_certificate.md); the two observation models are not equivalent.

Archive routes: [staircase fillings](https://github.com/eliottcassidy2000/math/commit/81f440047ab0a3c00153df49bf84730f2c06d728) distinguish shape from filling (here the profile versus arithmetic magnitudes); [graceful and Berggren placement](https://github.com/eliottcassidy2000/math/commit/7753cddad9fa191984abba0e8a6b83b7666cc0c1) motivates retaining a marked parent rather than ranking by height alone; [the A203069 unread-prime collar](https://github.com/eliottcassidy2000/math/commit/80bec0030b95685f47a0d12b38f33237b3c6558a) is a separate example where a finite local cutoff must not be extrapolated from a boundary read.

## Standalone Node.js replay
```js
function primes(L,H){const b=new Uint8Array(H-L+1),R=Math.floor(Math.sqrt(H)),s=new Uint8Array(R+1);
for(let p=2;p<=R;p++)if(!s[p]){for(let i=p*p;i<=R;i+=p)s[i]=1;for(let x=Math.max(p*p,Math.ceil(L/p)*p);x<=H;x+=p)b[x-L]=1;}
const P=[];for(let x=L;x<=H;x++)if(!b[x-L])P.push(x);return P;}
function survey(p0,g){
const P=primes(p0-22000,p0+1700000),J=P.indexOf(p0)+1;if(P[J]-P[J-1]!==g)throw Error("gap anchoring");
const L=-600,H=60000,A=P.slice(J+L,J+H+1);if(A.length!==H-L+1)throw Error("span");
let r=Int32Array.from(A,(x,i)=>i?x-A[i-1]:0), hot={}, caps={}, D=[];
for(let d=1;d<=370;d++){let hi=0,list=[];for(let j=Math.max(d,300);j<r.length;j++){const h=r[j];hi=Math.max(hi,h);if(h>4&&d>=230)list.push([j+L,A[j],h]);}
if(d>=230&&list.length)hot[d]=list;
for(const c of [8,6,4])if(hi<=c&&!caps[c])caps[c]=d;
if([235,240,241,245,250,255,256,260,265,270,280].includes(d))D.push([d,hi,list.length,list.slice(0,8)]);
if(d>=230&&hi<=4)break;
for(let j=r.length-1;j>=d+1;j--)r[j]=Math.abs(r[j]-r[j-1]);
}
return {A,L,H,J0:J,P0:p0,P1:P[J],caps,D,hot};
}
const S=survey(1294268491,288);
const T=S.A.slice(336,749), M=68;
const g=j=>j>=0&&j<=40?15:j>=44&&j<=45?2:j>=64&&j<=123?19:j>=144&&j<=147?4:0;
const B=j=>{let z=0;for(let d=245;d<264;d++)if(S.hot[d]?.some(r=>r[0]===j))z=d-244;return z;};
let F=Array.from({length:20},(_,i)=>i?[Infinity,0n]:[0,1n]);
for(let j=-1;j<=148;j++){
 const U=Array.from({length:20},()=>[Infinity,0n]);
 for(let h=B(j);h<=(j===148?0:19);h++)for(let k=0;k<20;k++){
  const c=F[k][0]+(h>0)+Math.max(0,k-h);
  if(c<U[h][0])U[h]=[c,F[k][1]];else if(c===U[h][0])U[h][1]+=F[k][1];
 }F=U;
}
const C=[0,263,264,412], R=[T[0]];
for(let i=1;i<T.length;i++)R.push(R[i-1]+1+(T[i]-T[i-1]-1)%M);
const K=(T.at(-1)-R.at(-1))/M, W=[], J=[];
for(let i=0;i<T.length;i++)W[i]=Array.from({length:K+1},(_,k)=>(R[i]+M*k)%3!==0&&(!C.includes(i)||R[i]+M*k===T[i]));
J[T.length]=Array(K+1).fill(true);
for(let i=T.length-1;i>=0;i--){let ok=false;J[i]=[];for(let k=K;k>=0;k--){ok ||= W[i][k]&&J[i+1][k];J[i][k]=ok;}}
let count=0;const X=[];
function visit(i,k){
 if(i<T.length){for(let a=k;a<=K;a++)if(W[i][a]&&J[i+1][a]){X[i]=R[i]+M*a;visit(i+1,a);}return;}
 const r=Int32Array.from(X,(x,j)=>j?x-X[j-1]:0);
 for(let d=1;d<=264;d++){
  if(d>=245)for(let k=d;k<r.length;k++){
   const j=k-264,t=d-245;
   if(t>=g(j)&&t<=Math.max(g(j),g(j-1))&&r[k]>4)throw Error("guard");
   if((j===64&&d===245&&r[k]!==30)||(j===100&&d===263&&r[k]!==6))throw Error("marks");
  }
  for(let k=r.length-1;k>=d+1;k--)r[k]=Math.abs(r[k]-r[k-1]);
 }count++;
}
visit(0,0);
console.log(S.caps,F[0][0],String(F[0][1]),count,C.map(i=>T[i]));
```
