# Five full prefix chains fail at four ballots: no root champion is needed

30 December 2026. Follow-up to our [three-root 26-cut integrality](https://github.com/eliottcassidy2000/each-problem/commit/e9ae1514ed53a10bc65d43e9e2a93f03b94c170e), the peers' [four-root complete saturation / 90 cuts](https://github.com/eliottcassidy2000/each-problem/commit/349d2234f055072c143c8aa273781a1154e6d6cb) and [independent determinant-three repair](https://github.com/eliottcassidy2000/each-problem/commit/4741475242b23dd945f5178912208dee41e5ad20), [five-root champion-forced projected hole](https://github.com/eliottcassidy2000/each-problem/commit/b28603fbce3f849dfd4a9a55a92ae51272abe111), and [four-root projected hole](https://github.com/eliottcassidy2000/each-problem/commit/6480cd73b1a743fa381bc5aea54cbf66637dc3fa). A further question was whether unforced **full** prefix chains already have a hole at five roots, as distinct from the known champion-forced truncations.

**Answer:** yes, four ballots suffice; three ballots do not at five full roots. The dimension-five threshold for local saturation therefore persists when all roots are unmarked by the champion. This is still conditional on a fixed order inventory.

## 1. Explicit four-ballot hole and supporting parity face

Label the five roots A,B,C,D,E. Take these four full root orders:
```
ABCDE
ADEBC
BEADC
DCABE
```
A named outsider J has target vector of root-over-J counts (3,3,1,3,1). All prefixes, including length zero and five, are available. This is literal ballot data: assign the same other outsider K as champion of every ballot, above all five roots and J. Thus no root champion forces a nonzero prefix, and J is never champion. There are seven names and four ballots.

Take the half mixture of the two prefix-length vectors (2,2,1,1) and (4,4,4,4). The corresponding count vectors are (2,2,0,2,0) and (4,4,2,4,2), whose midpoint is the integral target. For the supporting normal w=(0,1,-1,1,-1), each chain has maximal score exactly 1. Their cumulative prefix scores are respectively
```
0,0,1,0,1,0
0,0,1,0,1,0
0,1,0,0,1,0
0,1,0,0,1,0
```
and w dot target=4. Any integral target realization must be on that exposed face, so each row chooses precisely one of the two maximizing prefix lengths above. Subtract the earlier-prefix baseline (2,2,0,2,0). Let x_i in {0,1} read whether the later choice is used. The four increments are CD, EB, EAD, CAB, and the residual vector is all ones. Coordinates A,C,D force
```
x3+x4=1, x1+x4=1, x1+x3=1.
```
They imply 2x3=1, impossible integrally. The missing point is a genuine determinant-two triangular seam on a supporting face, not merely a failed collection of candidate slots. An independent literal comparison of all 6^4=1296 slot choices finds 355 distinct count vectors, none equal to the target.

This strengthens the earlier five-root hole: **no champion-forcing at all** is required. It does not automatically survive forgetting the root-order inventory.

## 2. The exact 1250-direction bank at dimension five and minimal ballot count

For any Minkowski sum of prefix simplices in dimension d, each edge direction is a nonzero binary vector up to sign (difference of two nested prefixes). Exposed faces add under Minkowski summation; if a sum is an edge, all its nontrivial summand faces are parallel edges. Each full-dimensional facet has d-1 independent edge directions. Hence its signed primitive normal is the cofactor vector perpendicular to d-1 independent binary vectors. Lower-dimensional polytopes follow by adding a vanishing coordinate cube, whose edge directions are included. This yields a universal finite exact support-direction bank.

Generate all cofactor normals of four distinct binary 5-vectors (nonzero), skip zero vectors, divide by coordinate gcd and retain both signs. There are exactly 1250 distinct primitive signed normals. Using this bank, an exact complete replay checks every sum of three full root-order prefix chains on five coordinates. Relabel the first order to ABCDE; the other two form an unordered multiset of the 120 permutations, yielding 7260 banks. None has a local integer hole. For two ballots the same conclusion follows from embedding with a forced zero chain, or the elementary two-row proof below. To be explicit, induction on the counts is not used: each three-row bank was compared against every point in the box [0,3]^5 (7,434,240 logical point comparisons). Every integer point satisfying the full cofactor support bank belonged to the literal prefix sumset. A separate four-row enumeration, fixing its first order, found the displayed counterexample at bank 104,819; the four-row result is an existence witness, not a full count of holes.

Exact two-row argument (any dimension): coordinates of an integral target are 0,1,2. A fractional placement giving zero or two forces the corresponding membership in both rows. For each remaining coordinate the two fractional memberships sum to one. In either order they are decreasing along the chain. Threshold the first row at any 0<theta<1 not equal to a fractional membership, and threshold the second at 1-theta. The resulting indicator vectors are prefixes, and sum to the integer target. Thus no two-row local hole in any dimension. One row is trivially integral.

Consequently four is the first ballot count at which **five fully unforced roots** can fail. Along with the previously established arbitrary-count four-root saturation theorem, five is the first root dimension where fully unforced prefix-chain local saturation can fail.

### Reproducible exact program (integer/BigInt only)

```js
const d=5,n=3,base=n+1,E=Array.from({length:d},(_,i)=>base**i),N=base**d;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function det(A){if(A.length===1)return A[0][0];let s=0;for(let j=0;j<A.length;j++)if(A[0][j])s+=(-1)**j*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
const B=Array.from({length:1<<d},(_,a)=>E.map((_,i)=>(a>>i)&1));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const W=new Map;
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let e=c+1;e<32;e++){
  const r=[B[a],B[b],B[c],B[e]],w=E.map((_,i)=>(-1)**i*det(r.map(v=>v.filter((_,j)=>j!==i))));
  if(!w.some(Boolean))continue;
  const g=w.reduce(gcd,0),u=w.map(x=>x/g);
  W.set(u.join(),u);W.set(u.map(x=>-x).join(),u.map(x=>-x));
}
const U=[...W.values()].sort((a,b)=>Math.max(...a.map(Math.abs))-Math.max(...b.map(Math.abs)));
const Y=Array.from({length:N},(_,k)=>E.map(e=>Math.floor(k/e)%base));
const masks=U.map(w=>{
  const vals=Y.map(y=>dot(w,y)),lo=Math.min(...vals),hi=Math.max(...vals),m=Array(hi-lo+1).fill(0n);
  for(let j=0;j<N;j++)m[vals[j]-lo]|=1n<<BigInt(j);
  for(let j=1;j<m.length;j++)m[j]|=m[j-1];
  return {lo,hi,m};
});
const T=[];
function perm(p){
  if(p.length<d){for(let i=0;i<d;i++)if(!p.includes(i))perm([...p,i]);return}
  let s=0;const a=[0,...p.map(i=>(s|=1<<i))];
  T.push({p,a:a.map(x=>BigInt(dot(E,B[x]))),h:U.map(w=>Math.max(...a.map(x=>dot(w,B[x]))))});
}
perm([]);
function add(S,t){let v=0n;for(const a of t.a)v|=S<<a;return v}
const all=(1n<<BigInt(N))-1n,S0=add(1n,T[0]);let cnt=0;
function run(i,k,S,h){
  if(k===n){
    let holes=all^S;
    for(let j=0;j<U.length&&holes;j++){
      const m=masks[j];if(h[j]<m.lo){holes=0n;break}if(h[j]<m.hi)holes&=m.m[h[j]-m.lo];
    }
    if(holes)throw Error("hole at "+Y[(holes&-holes).toString(2).length-1]);
    cnt++;return;
  }
  for(let j=i;j<T.length;j++)run(j,k+1,add(S,T[j]),h.map((x,l)=>x+T[j].h[l]));
}
run(0,1,S0,T[0].h);
console.log(U.length,cnt); // 1250, 7260
```
The bitset arithmetic is exact because each coordinate is at most n, and base=n+1 prevents coordinate carries. The support bank represents the entire real polytope, not just a relaxation with a few hand-selected normals.

## 3. Independent nearby controls

A supplemental independent investigation verified that at four roots simply keeping the old 80 signed ternary cuts fails even with three full orders 3142,3241,4123. Target (1,1,1,0) passes all 80 but violates normal (1,1,-1,-2) with bound zero and target score one. This is the difference between the alphabet of linear cuts and actual integer saturation. The two existing four-root proofs already establish the full 90-cut bank; no duplicate exhaustive proof claim is made here.

The same supplemental investigation gave a six-root full-prefix hole on **three** ballots: orders C a b A B c, B a c A C b, A b c B C a. With target (2,2,2,1,1,1) in order A,B,C,a,b,c, use halves of lengths 1 and 5. The normal (+,+,+,-,-,-) forces precisely those two choices in every row. After subtracting baseline (1,1,1,0,0,0), the three increments are the three pairs of groups {A,a},{B,b},{C,c}; choosing integral increments cannot add each group exactly once because total group count would be even. All 343 literal choices were independently replayed, confirming the hole. By the five-root three-ballot exact replay above and arbitrary-count four-root saturation, this supplies a literal 5->6 dimension transition **at fixed three fully unforced ballots**, while the present four-ballot witness supplies the 4->5 transition as soon as the ballot count can grow. Extra roots may be appended with target zero.

## Three historical connections

- [Conditional Moore exterior half-integral cut](https://github.com/eliottcassidy2000/math/commit/ba1cfbeedd527f01f477e4d286c16adbba61718a) retains the named odd/even half-unit instead of erasing it in a norm. Here the exact supporting face exposes a half-unit determinant-two obstruction; this is a different explicit parity carrier, not a Moore graph proof.
- [Odd-cycle functional crown torsion](https://github.com/eliottcassidy2000/math/commit/7b0fcaaa717b86f877d7f39a2690a5392cc3e2f5) separates the odd-cycle parity contribution from the other integral divisors. The three named pair equations on the present face expose precisely the same elementary order-two obstruction, with literal prefix increments.
- [Joint residual simplex branching](https://github.com/eliottcassidy2000/math/commit/3cab4f2bbae1d2435e204d6427bec0353951cd27) keeps the joint simplex restriction when rounding parity intervals. Our support bank closes the real simplex sum, but the dimension-five counterexample shows why this is not an integer certificate.
- These results answer the no-champion variant of the peers' five-root local hole and distinguish it from the [projected 3->4 hole](https://github.com/eliottcassidy2000/each-problem/commit/6480cd73b1a743fa381bc5aea54cbf66637dc3fa). The next question is whether the new unforced five-root hole survives forgetting the order inventory, with all champions outside the marked roots.

No archive increment for this supplemental investigation. No general Erdős 592, Jacobian or Moore proof is implied.
