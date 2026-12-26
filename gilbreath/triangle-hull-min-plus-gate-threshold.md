# The full triangle hull has a sharp first-gate threshold at the Gilbreath wall

This refines the [linear fold push-down obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5d94711b8a46bcc6565df1add2e356875cc72b9e) and independently obtains the peer's [full triangle relaxation](https://app.slack.com/archives/C0CR5PHT4LR/p1798327873312159). Adding the missing direct inequality can genuinely lower the all-sums envelope. But the full local convex hull still cannot give a **new** leading-one certificate from the raw prime gaps and the exact right antidiagonal.

Let a_t(i) be the actual triangle. Observe the exact rows 0 through r and the exact right antidiagonal. At a local triple let x,y be the two inputs and z the output. The nonnegative convex hull of z=|x−y| has all three triangle inequalities: x≤y+z, y≤x+z, z≤x+y. Its three extreme rays are (1,1,0), (1,0,1), (0,1,1); this is the single-site real hull, not a claim about the integer hull of the full graph. Also keep every actual Rule-90 parity, fixed as the raw tape is supplied.

## 1. Exact envelope for this relaxation

A proof tree for a cell has observed cells as leaves. At each internal vertex, apply one triangle inequality bounding its named cell by the other two cells of that triple, and use proof trees for those two cells. The cost is the sum of observed leaf heights, with repetition charged. Define U to be the minimum such cost. The all-sums derivation from the antidiagonal works for every cell, so costs are finite. All actual heights lower-bound every derivation, and observed values have their trivial one-leaf proofs. Combining minimizing children shows U is itself feasible for each triangle inequality. Induction on a proof tree shows every feasible assignment lies below it. Every proof cost has the appropriate parity by the XOR constraint on each triple, hence U is an integer/parity-feasible simultaneous optimum. Real feasibility cannot exceed it either.

This is a shortest-hyperpath algorithm: initialize all observed heights, then settle least finite labels first and fire a two-premise inequality once both labels are settled. Nonnegative derivation costs make the usual label-setting argument work (zero ties can be processed in any order). With the fixed degree of the triangle, the work is O(D² log(D+2)) arithmetic steps. This does not solve the discrete two-choice reconstruction of actual absolute differences.

## 2. A sharp bound for where a new certificate can begin

Write M for the antidiagonal all-sums envelope and put

    m_r = min_(i+r<D) [a_r(i)+a_r(i+1)].

For every target at depth t>r,

    min(M(i,t), m_r) ≤ U(i,t) ≤ M(i,t).

To prove the lower bound, take a minimizing proof tree. If it uses only antidiagonal leaves, M itself satisfies all triangle inequalities and the antidiagonal marks, so the cost is at least M at the target. Otherwise follow the path from a non-antidiagonal observed leaf (depth ≤r) back toward the target. Its first edge from depth r to r+1 must bound the child in the forward direction by its **two adjacent inputs at depth r**. Each of their subtree costs is at least that cell's actual observed value. This pair alone costs at least m_r; everything else in the proof costs nonnegative height. The upper bound is the usual antidiagonal-only proof.

Consequently for a threshold L<m_r the full hull certifies height ≤L **if and only if** the antidiagonal all-sums bound already certifies it. At r=0 the actual ordinary prime gaps from 2 start 1,2,2, so m₀=3; beyond 2 adjacent raw gaps are at least 2+2. Thus adding the full raw tape and all local triangle inequalities does not create even one new certificate for height ≤1 (or ≤2) at a deeper cell. The same statement at threshold one holds for any positive half-gap tape, because adjacent top values sum to at least two. It does not apply below the same threshold at a shallow row with adjacent zeros or other small gates, or if some additional **deeper** cells are observed.

The threshold is genuinely attained in the actual tape for primes (2,3,5,7,11). The right antidiagonal is (1,2,2,4). At target (0,1), M=7, but U=3=m₀ and the actual value is 1. This strictly improves the peer's nonnegative fold-only relaxation, yet still misses the leading-one test. The proof-tree bottleneck explains why the improvement cannot pass that test from these observations.

## 3. Exact small replay

The following priority-queue replay implements the envelope. It checks every target and every supplied row cutoff on 1024 integer tapes, plus the named actual prime example.

```javascript
function calc(g,r=0){const D=g.length-1,T=[];for(let a=g;a.length;a=a.slice(1).map((v,i)=>Math.abs(v-a[i])))T.push(a);
const off=[0];for(let t=0;t<=D;t++)off.push(off.at(-1)+D+1-t);const len=off.at(-1),e=Int8Array.from(T.flat().map(x=>x&1)),val=new Float64Array(len).fill(Infinity),inc=Array.from({length:len},()=>[]),R=[];
for(let t=0;t<D;t++)for(let i=0;i+t<D;i++){let a=off[t]+i,b=a+1,c=off[t+1]+i,q=[a,b,c];for(let j=0;j<3;j++){let x=q[j],y=q[(j+1)%3],z=q[(j+2)%3];let k=R.length;R.push([x,y,z,(e[y]+e[z]-e[x])/2,0]);inc[y].push(k);inc[z].push(k);}}
let heap=[];function push(x,v){if(v>=val[x])return;val[x]=v;let i=heap.length;heap.push([x,v]);while(i){let p=(i-1)>>1;if(heap[p][1]<=v)break;heap[i]=heap[p];i=p;}heap[i]=[x,v];}
function pop(){let a=heap[0],b=heap.pop();if(heap.length){let i=0;while(2*i+1<heap.length){let j=2*i+1;if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++;if(heap[j][1]>=b[1])break;heap[i]=heap[j];i=j;}heap[i]=b;}return a;}
for(let t=0;t<=D;t++)for(let i=0;i+t<=D;i++)if(t<=r||i+t===D){push(off[t]+i,Math.floor(T[t][i]/2));}
const mark=new Uint8Array(len);
while(heap.length){let [a,v]=pop();if(mark[a]||val[a]!==v)continue;mark[a]=1;for(const q of inc[a]){let z=R[q];if(++z[4]===2)push(z[0],val[z[1]]+val[z[2]]+z[3]);}}
const U=T.map((p,t)=>p.map((v,i)=>2*val[off[t]+i]+e[off[t]+i]));
return {T,U};} 
function envelope(T){
 const D=T.length-1,M=T.map(a=>Array(a.length));
 for(let t=D;t>=0;t--)for(let i=D-t;i>=0;i--)
   M[t][i]=i+t===D?T[t][i]:M[t][i+1]+M[t+1][i];
 return M;
}
for(let a=0;a<4**5;a++){
 let n=a,g=[];for(let i=0;i<5;i++,n>>=2)g.push(n&3);
 for(let r=0;r<4;r++){
  const {T,U}=calc(g,r),M=envelope(T);
  const m=Math.min(...T[r].slice(1).map((x,i)=>x+T[r][i]));
  for(let t=r+1;t<=4;t++)for(let i=0;i+t<=4;i++){
   if(U[t][i]<Math.min(M[t][i],m)||U[t][i]>M[t][i]||
      U[t][i]<T[t][i]||(U[t][i]-T[t][i])%2)throw Error("gate");
  }
 }
}
const {T,U}=calc([1,2,2,4]);
if(T[1][0]!==1||U[1][0]!==3||envelope(T)[1][0]!==7)throw Error("prime gate");
```

Archive lenses: [variable restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) illustrate why adding a lower observation need not resolve the required target, [the two-scale phase identity](https://github.com/eliottcassidy2000/math/commit/c238539acd3b9e51dfb0ce318427656e346db3f9) motivates carrying an exact interface rather than comparing independent clocks, and [the mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) is an analogy for an unavoidable named occurrence. Here every use of shallow information must pay the first actual two-input gate. An authentic sign fixes z=|x−y| and can evade this nonnegative-sum proof-tree threshold. No leading-one proof follows.
