# Rule 30 fifth and eighth ticks: exact Walsh thresholds by maximal-gap cluster factorization

2026-12-29. This extends [Euler's maximal-gap rank-one theorem](https://github.com/eliottcassidy2000/each-problem/commit/d58435050f1590c71b9aab771cf95ea40ba5ed28), [Euler's fifth-tick endpoint witness](https://github.com/eliottcassidy2000/each-problem/commit/fa3e55d7c92d393aa82dcd77a08bd9bbde793db7), and the [third-tick nilpotent fence](https://github.com/eliottcassidy2000/each-problem/commit/e8dbbace39a5a4ea00350cc9f56f08149f1f68e8).

**Theorem.** On a uniformly random initial binary n-ring (n≥3), the first nonzero output Walsh order at tick five is ceil(n/9), except n=4,8 where it is 2; at tick eight it is ceil(n/15), except n=13 where it is 2. Hence the corresponding joint uniformity extends up to one fewer read. All lengths, not only tested rings. At tick t=3,5,8, a nonzero Walsh mask with k marks and h maximal gaps 2t must obey the stronger inequality n≤(2t−1)k−h. At n=(2t−1)k≥3 the only minimal masks are equally spaced, with coefficients (−2)^k, (−2)^k, 2^k respectively.

## Maximal-gap cluster factorization at every depth
Put M=2t. A gap greater than M kills the coefficient by left permutivity. Cut at the shared endpoint at the middle of every gap of length M. Consecutive cuts enclose a cluster of marked light cones and their private input variables. The left endpoint appears in exactly the first output cone in that cluster, so summing over its internal variables at fixed endpoint bits gives a 2×2 signed transfer matrix of form u v^T with u=(1,−1)^T, regardless of the shorter gaps inside the cluster. Different cluster interiors are disjoint. For a circular mask with at least one maximal gap, its coefficient is therefore **the product of the individual cluster traces**, since trace(∏ u v_i^T)=∏(v_i^T u). The two ends are identified on a one-cluster ring. This is stronger than merely knowing the isolated maximal-gap matrix is square-zero; it applies to arbitrary mixed shorter gaps, including triple overlaps inside clusters. A single zero cluster trace kills the whole mask.

When adjacent overlaps are disjoint, define K_ab (size 2^a ×2^b) by fixing the a left and b right input bits of the local cone and summing its sign over all remaining bits. A gap g corresponds to overlap M+1−g. Thus a cluster with no internal gaps has K11; with internal overlap widths v_1,…,v_s it has K_(1,v1) K_(v1,v2)…K_(vs,1), provided the overlap widths on either side of each cone sum to ≤M+1. This holds for the low-deficit clusters used below.

## Exact low-deficit cluster test for t=3,5,8
Write B=K22. Assign each internal gap g<M deficit M−1−g≥0. The following finite identities hold at all three ticks:
- trace K11=0;
- trace(K12 B^a K21)=0 for a≥0;
- trace of a cluster whose internal overlap widths are all 2 except exactly one 3 is also zero.
The last two are a finite test: B³=E B² with E=−2,−2,2 at the respective ticks. Test powers 0,1,2 of B in each of the two runs of 2s on either side of the 3; absence of a run is separately tested. Thus every nonzero cluster has deficit ≥2. There are h clusters for h maximal gaps; the whole length is (M−1)k+h−total deficit, proving the stronger fence. If h=0 the ordinary bound follows by summing individual gap lengths. At equality n=(M−1)k every gap must be M−1 and trace B^k=E^k, since trace B=E, trace B²=E², and the power identity.

## All-length witnesses at fifth/eighth ticks
For both t=5,8 let L=M−1, k=ceil(n/L), r=Lk−n. First take n≥M+1, so k≥2, and r=L−1 is impossible at k=2. Use overlap widths rather than lengths: an overlap a is a gap M+1−a. The following cyclic overlap words give nonzero witnesses.

- r=0: k copies of 2; coefficient E^k.
- r=1: overlaps 1,4, followed by k−2 copies of 2. For k=2,3,4 the coefficients are 16,−32,64 (t=5), −24,−48,−96 (t=8). Subsequent multiplication by E follows from the same B power identity.
- 2≤r≤M−3: overlaps r+2 and k−1 copies of 2. The coefficients at k=2 are listed below and multiplication by E for each added 2 follows from the finite k=3,4 checks and the B power law:
  t=5, r=2..7: 16,−4,−8,4,8,8.
  t=8, r=2..13: −20,24,−88,24,92,48,108,12,−4,−48,−24,−12.
- r=M−2: k≥3. At tick five use overlaps (4,5,5) plus k−3 copies of 2; coefficients for k=3,4,5,6 are 320,32,−64,128. At tick eight use (6,7,7) plus k−3 copies of 2; coefficients −8576,−10592,−21184,−42368. The power rule gives all subsequent k. These overlap sums respect the disjointness condition.

Small rings n≤M are checked by direct exact input enumeration: t=5, n=3..10, single-mask minimum orders (1,2,1,1,1,2,1,2); t=8, n=3..16, orders (1,1,1,1,1,1,1,1,1,1,2,1,1,2). This covers all residual exceptions. These are finite initial rings, not a ring-length cutoff for the theorem.

## Exact replay
All matrix entries below are integer signed sums over at most 17 local input bits. The matrix powers required for certification fit within exact JS integer arithmetic.

```js
function mat(t){let N=1<<(2*t+1),s=new Int8Array(N),M=(1<<(2*t+1))-1;for(let x=0;x<N;x++){let w=x,len=2*t+1;while(len>1){w=((w>>2)^((w>>1)|w))&((1<<(len-2))-1);len-=2;}s[x]=w?-1:1}return s}function K(t,S,a,b){let L=2*t+1,m=L-a-b,A=Array.from({length:1<<a},()=>Array(1<<b).fill(0));for(let i=0;i<1<<a;i++)for(let j=0;j<1<<b;j++)for(let z=0;z<1<<m;z++)A[i][j]+=S[(i<<(m+b))|(z<<b)|j];return A}const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)));const tr=A=>A.reduce((s,r,i)=>s+r[i],0); const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i==j)));
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
for(let t of [3,5,8]){
 const M=2*t,S=mat(t),memo={};
 const A=(a,b)=>memo[a+","+b]??=K(t,S,a,b);
 let B=A(2,2),E=tr(B),P=[id(4),B,mul(B,B)];
 if(E!==(t===8?2:-2)||tr(P[2])!==E*E||!eq(mul(P[2],B),scale(P[2],E)))throw Error("power");
 if(tr(A(1,1)))throw Error("empty cluster");
 for(let p of P)if(tr(mul(mul(A(1,2),p),A(2,1))))throw Error("zero deficit");
 for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++){
  let L=i<0?A(1,3):mul(mul(A(1,2),P[i]),A(2,3));
  let R=j<0?A(3,1):mul(mul(A(3,2),P[j]),A(2,1));
  if(tr(mul(L,R)))throw Error("one deficit");
 }
 if(t===3)continue;
 const W=v=>{let X=id(1<<v[0]);for(let j=0;j<v.length;j++)X=mul(X,A(v[j],v[(j+1)%v.length]));return tr(X)};
 let b=[2,3,4,5].map(k=>W([...Array(k-2).fill(2),1,4]));
 if(!b[0]||b.slice(1).some((x,i)=>x!==E*b[i]))throw Error("r1");
 for(let r=2;r<=M-3;r++){
  let X=mul(A(2,r+2),A(r+2,2)), w=P.map(p=>tr(mul(X,p)));
  if(!w[0]||w.slice(1).some((x,i)=>x!==E*w[i]))throw Error("single gap");
 }
 let tri=t===5?[4,5,5]:[6,7,7],v=[3,4,5,6].map(k=>W([...Array(k-3).fill(2),...tri]));
 if(!v[0]||!v[1]||v[2]!==E*v[1]||v[3]!==E*v[2])throw Error("triple gap");
 // For r=M-2, B^3=EB^2 extends the check past the three inserted 2s.
}
function R(x,n){let mask=(1<<n)-1;return (((x<<1)&mask)|(x>>(n-1)))^(x|((x>>1)|((x&1)<<(n-1))));}
for(let t of [5,8])for(let n=3;n<=2*t;n++){
 let a=0,pairs=Array(n).fill(0);for(let x=0;x<1<<n;x++){
  let y=x;for(let j=0;j<t;j++)y=R(y,n);
  a+=(y&1)?-1:1;for(let i=1;i<n;i++)pairs[i]+=((y^(y>>i))&1)?-1:1;
 }
 let expect=t===5?[4,8,10].includes(n):[13,16].includes(n);
 if((a===0)!==expect||(expect&&!pairs.some(x=>x)))throw Error("small ring");
}
```

No conclusion about the actual single-impulse central column or all-time output independence. At higher ticks the same cluster method gives a finite local defect price if the requisite low-deficit traces vanish, without enumerating all possible ring lengths.
