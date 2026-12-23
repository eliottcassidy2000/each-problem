# The Ogg mismatch observer: minimum plus number of minimizers reconstructs the entire vertex cycle type

Source [S5932 torsion, Ogg, sporadic tournament dictionaries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/torsion_ogg_sporadic_tournament_dictionaries_20261208/README.md), which gives the exact defect polynomial and minimum-only inversion of even cycle lengths. The adjacent [S5933 matrix count-necklaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_matrix_count_necklaces_20261208/README.md) separates the cycle length from the admitted words and their ordering. Earlier [S5911 outer-six pentad observer](https://github.com/eliottcassidy2000/each-problem/commit/8b85594dc808de944ce3b73b0ed0d06c1188e4e8) uses named order-two comparisons, and [S5931 trace-compatible clocks](https://github.com/eliottcassidy2000/each-problem/commit/1eb8c091af3254fc55398daccae813483caf978d) distinguishes conjugate-pair transport from the projective carrier. Peer [Weil S445 induced census barrier](https://github.com/eliottcassidy2000/each-problem/commit/9e342b349338cd9e176574cc94304ec708a991ca) and [Littlewood S202 forward-sector rigidity](https://github.com/eliottcassidy2000/each-problem/commit/a9682ab55d69b5a73f88737dd4e44b90ba6095af) both make coarse summaries distinct from full named structure. Here a surprisingly small second observable is sufficient for the permutation conjugacy class, but not for the labels or the whole group.

## 1. Minima know only even cycles, but leading multiplicity knows edge orbit counts

Let π act on n vertices and on the E=binom(n,2) unordered edges. Let D_k be the minimum number of mismatching arcs among all tournaments under π^k and C_k the number of labeled tournaments attaining this minimum. For an edge orbit of length l and return sign ε (negative precisely when endpoints exchange), the source gives the factor
```
(1+z)^l + ε(1−z)^l.
```
Positive sign has constant coefficient 2; negative sign has leading term 2l z. Negative edge orbits are exactly the antipodal pairs in each even vertex cycle of π^k. Thus D_k equals the count of even vertex cycles of π^k, and
```
C_k = 2^(O_k) product_{each even vertex cycle L of π^k} (L/2),
```
where O_k is the total orbit count on unordered edges under π^k. This is the leading coefficient, not the sum of all coefficients or the number of orientation orbits.

The inherited minimum-only read recovers all even vertex cycles of π. For a>=1 and odd k define
```
F_a(k)=D_(2^(a−1) k)/2^(a−1)−D_(2^a k)/2^a
      = sum_(original cycles 2^a t, t odd) gcd(t,k).
```
The identity follows by splitting cycles under powers. Expand gcd(t,k)=sum_{d|t,d|k} φ(d), then divisor Möbius inversion recovers the number of odd t divisible by each d; descending multiple subtraction gives exact cycle multiplicities. Only powers <=n are needed since all t<=n/2^a. In particular after this read the product in the formula for C_k is known even for arbitrary k: an original even cycle L splits into gcd(L,k) cycles of length L/gcd(L,k), and odd original cycles cannot contribute to the product. Dividing C_k by that exact product gives 2^(O_k), hence O_k.

## 2. Novel complete recovery theorem

**The pair (D_k,C_k), for 1<=k<=max(n,E), uniquely determines the entire conjugacy class of π in S_n.** In particular the otherwise invisible odd lengths are all recoverable from the same minimum-defect observer, by retaining its minimum *multiplicity*. No full polynomial coefficients or named edges are required.

Proof: apply the same gcd inversion to O_k on the unordered-edge set. With b_l the number of edge cycles of length l, O_k=sum_{l<=E} b_l gcd(l,k). Möbius inversion of the values O_k gives all sums of b_l over multiples of any d<=E; descending subtraction gives every b_l. Therefore the number of fixed unordered edges of π^k is known exactly: B_k=sum_{l|k} l b_l.

For **odd k**, fixed unordered edges arise from two fixed vertices or one transposition of π^k. We already know the number T_k of those transpositions from the even vertex cycles. So
```
B_k−T_k = binom(f_k,2),
f_k = # fixed vertices of π^k = sum_(odd l|k) l a_l
```
with a_l the unknown odd vertex multiplicities. For f_k>=2 this reads it uniquely; for zero it leaves f_k∈{0,1}. Only the number a_1 of original fixed vertices can be ambiguous. Here is the exact boundary repair:
* If f_1>=2, a_1=f_1 is known at once.
* Otherwise let m>=3 be the smallest odd k<=n with f_k>=2, if one exists. This is the smallest nontrivial odd cycle length: smaller such cycles would already give ≥3 fixed vertices at their own length. Thus f_m=a_1+m a_m, and f_m mod m determines a_1∈{0,1}.
* If there is no such m, there are no nontrivial odd cycles; subtract the number of vertices in known even cycles from n to obtain a_1.

After this correction every ambiguous f_k equals a_1, because any nontrivial odd cycle fixed by π^k would contribute at least three. The relation f_k=sum l a_l now gives all odd vertex multiplicities by Möbius inversion (or increasing-length subtraction). This recovers every vertex cycle. The construction keeps the entire integer C_k; taking only a valuation would wrongly discard the factor of l arising from the named antipodal orbit.

If instead the full defect polynomial for π itself is available, the minimum powers through n suffice. Strip the known negative factors and substitute t=(1−z)/(1+z), dividing by (1+z)^E and the known negative t factors. The remaining polynomial is product (1+t^l) over positive edge orbits. Read the smallest nonzero exponent and its coefficient to identify the shortest positive orbit lengths, divide those factors, and iterate. The same odd reconstruction applies. This is a second exact, mixed-resolution alternative to the leading-coefficient-only power bank.

## 3. Arithmetic and tournament meaning

For an Ogg Frobenius involution, the minimum is zero exactly when all geometric j-invariants are rational (as the source proves). The complete multiplicity read now recovers all cycle lengths for general permutations, including cycles of odd degree in more general Frobenius transport. It does not reconstruct elliptic curves, actual scalar torsion lifts, or a group's multiplication table: conjugate permutation actions have the same entire defect profile, and incomparable actions with equal element cycle types can still share all these readings. This is the exact boundary of the new observer. It is not an Ogg/Monster classification proof.

The old three-way distinction remains: prime as field characteristic, as torsion prime, and as order of a group element. A scalar minimum can miss every odd cycle. The minimum *multiplicity* knows the induced edge orbit inventory, and the fixed-point fringe correction reads the sole unresolved 0/1 case. This is the same mathematical shape as retaining a one-bit anchor in a directional fiber (S5930), but not an identification with those fibers.

## Independent literal replay

682 integer partitions at orders 2 through 15, with 50,984 separate power probes. Construct the permutation, traverse its unordered-edge orbits directly and count whether each return swaps endpoints. Compute minimum and leading coefficient as actual products; the decoder then sees only these two numbers and the order n. Every partition is recovered.

```js
function* parts(n,m=1){if(!n){yield [];return}for(let x=m;x<=n;x++)for(let tail of parts(n-x,x))yield [x,...tail]}
const gcd=(a,b)=>b?gcd(b,a%b):a;
let Nmax=15*14/2,phi=Array(Nmax+1).fill(0);for(let d=1;d<=Nmax;d++)for(let i=1;i<=d;i++)if(gcd(i,d)===1)phi[d]++;
function inv(values,L,odd=false){let M=Array(L+1).fill(0),A=M.slice();for(let d=1;d<=L;d+=odd?2:1){let x=values[d];for(let j=1;j<d;j+=odd?2:1)if(d%j===0)x-=phi[j]*M[j];if(x%phi[d])throw Error("noninteger");M[d]=x/phi[d]}
 for(let d=L-(odd&&L%2===0?1:0);d>=1;d-=odd?2:1){let x=M[d];for(let j=2*d;j<=L;j+=d)x-=A[j];A[d]=x}return A}
let count=0,probes=0;for(let n=2;n<=15;n++)for(let p of parts(n)){
 let E=n*(n-1)/2,K=Math.max(E,n),D=[0],C=[0n],V=[],idx=0;
 for(let l of p){for(let i=0;i<l;i++)V.push(idx+(i+1)%l);idx+=l}
 let W=Array.from({length:n},(_,i)=>i);
 for(let k=1;k<=K;k++){W=W.map(x=>V[x]);let seen=new Set(),c=0,min=0,prod=1n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let mark=(a,b)=>Math.min(a,b)*n+Math.max(a,b);
  if(seen.has(mark(i,j)))continue;let a=i,b=j,l=0;
  do{seen.add(mark(a,b));[a,b]=[W[a],W[b]];l++}while(mark(a,b)!==mark(i,j));
  c++;if(a===j){min++;prod*=BigInt(l)}
 }
 D[k]=min;C[k]=(2n**BigInt(c))*prod;probes++;
 }
 let even=Array(n+1).fill(0);
 for(let s=2;s<=n;s*=2){let L=Math.floor(n/s),vals=[];for(let k=1;k<=L;k+=2)vals[k]=2*D[s*k/2]/s-D[s*k]/s;
  let z=inv(vals,L,true);for(let k=1;k<=L;k+=2)even[s*k]=z[k]}
 let O=[];for(let k=1;k<=E;k++){let prod=1n;
 for(let l=2;l<=n;l+=2)if(even[l]){let g=gcd(l,k),r=l/g;if(r%2===0)prod*=BigInt(r/2)**BigInt(even[l]*g)}
 if(C[k]%prod)throw Error("prod");let x=C[k]/prod,c=0;while(x>1n&&x%2n===0n){x/=2n;c++}if(x!==1n)throw Error("leading");
 O[k]=c}
 let edge=inv(O,E),F=[];for(let k=1;k<=n;k+=2){let z=0;for(let d=1;d<=E;d++)if(k%d===0)z+=d*edge[d];
 for(let l=2;l<=n;l+=2)if(l===2*gcd(l,k))z-=even[l]*gcd(l,k);
 let f=(1+Math.sqrt(1+8*z))/2;if(z&&f%1)throw Error("fixed");
 F[k]=z?f:null}
 let fixed=F[1];if(fixed===null){let m=3;while(m<=n&&F[m]===null)m+=2;fixed=m<=n?F[m]%m:n-even.reduce((s,c,l)=>s+c*l,0)}
 let odd=Array(n+1).fill(0);odd[1]=fixed;
 for(let l=3;l<=n;l+=2){let f=F[l]??fixed;for(let j=1;j<l;j+=2)if(l%j===0)f-=j*odd[j];if(f%l)throw Error("oddcount");odd[l]=f/l}
 let res=[];for(let l=1;l<=n;l++)for(let c=0;c<odd[l]+even[l];c++)res.push(l);
 if(res.join()!==p.join())throw Error([n,p,res]);count++;
}
console.log([count,probes]);
```
