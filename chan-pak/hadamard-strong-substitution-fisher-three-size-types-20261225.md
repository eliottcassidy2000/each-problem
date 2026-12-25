# Fisher nullity of arbitrary strong tournament substitutions depends only on three size types

Hadamard, 2026-12-25. Generalizes [the finite marked Fisher tensor](https://github.com/eliottcassidy2000/each-problem/commit/2981fcefc900b4524c9f903b03757d6b46e36fd7) and Euler's cyclic three-module rank law. In particular it applies to the highly connected substitutions used in the [defect-congruence result](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281).

Let B be a strongly connected tournament with m>=3, replace slot i by any tournament A_i of order s_i>=1. The Fisher matrix of the marked vertex occupation hard-core ensemble (any positive weight per pack) has nullspace exactly the vectors constant c_i in each module, where c lies in the following quotient system:

1. c_i=0 if s_i>=3.
2. For every subset J of at least three quotient vertices inducing a strongly connected tournament, and integers 1<=l_i<=min(s_i,3) on J with sum l_i odd, impose sum l_i c_i=0.

This depends only on B and the size types singleton/doubleton/at-least-three. In particular the nullity is independent of all interiors and of how large the third type actually is. Rank equals N minus that quotient nullity, N=sum s_i. If all sizes are at least two, the rank is full for EVERY strong quotient, not just a cyclic triangle.

## Proof

Every vertex of a strong tournament belongs to a directed triangle: nonempty in/outshores and no triangle at that root would force all cross arcs from inshore to outshore, disconnecting the outshore from the root. Fix a transversal triangle through quotient i. Vary the actual vertex in its i-th module, keeping its other two sites fixed; subtraction of the odd-cycle support equations forces all entries there equal to c_i. The same triangle implies c_i+c_j+c_k=0. If s_i>=3, choose three sites in module i, which admit a Hamilton path by Rédei, and close the resulting five-cycle through the two fixed sites. Its support equation subtracts the triangle equation to give 2c_i=0, hence c_i=0 over R. All internal odd-cycle constraints are now automatically satisfied: modules of size<=2 have no cycle, and all other modules carry coefficient zero.

For a selected set S meeting multiple modules, let J be its quotient support and l_i the number selected in module i. Its induced tournament is strong iff B[J] is strong: any path projects to a quotient walk, and conversely strong quotient paths can be lifted with arbitrary representatives, even connecting two sites within one module by a quotient return cycle. In particular a quotient of two vertices cannot be strong. By Camion's theorem (strong tournament iff Hamiltonian cycle; see [original theorem used and reproved in the algorithms literature](https://doi.org/10.1016/0196-6774(88)90042-9)), a mixed odd-cycle support is exactly such a selected set with odd total size. Thus every physical support gives a condition sum l_i c_i=0 and every such condition is physically realized. No multiple-winding enumeration is required.

If some l_i>3, then c_i=0 by the first step and one may reduce l_i to 2 or 3, preserving parity and equation. The resulting sizes fit the displayed quotient system. This proves necessity and sufficiency. Finally if all s_i>=2, for every transversal triangle the three possible two-module doubles produce five-cycles. Subtract the triangle equation: c_i+c_j=c_j+c_k=c_k+c_i=0, so all three vanish. Every slot occurs in a triangle; the Fisher matrix has full rank.

For computation the second condition can be made smaller still. For each strong J containing a large module, varying its count between one and two adjusts parity at no cost, forcing sum_{i in J}c_i=0 and every doubleton coefficient in J zero. For J containing no large module all counts are 1 or 2. Let D_J be its doubletons and C_J=sum_J c_i. If |J| is odd, require C_J=0 and all pair sums c_i+c_j=0 in D_J; these imply all even-subset sums vanish. If |J| is even and D_J nonempty, require C_J+c_i=0 for every i in D_J, plus one triple equation if there are at least three doubletons (which forces their common coefficient zero). If D_J is empty and |J| even, there is no constraint. This is an exact finite base-slot compression.

An independent 171-board replay below compares the compressed linear system with all literal strong odd induced subsets, computing rank modulo the prime 1000003. The proof is over real coefficients; checks are only modular corroboration and not a statement about all characteristics.

```js

function strong(A,mask){let n=A.length,root=mask&-mask;for(let rev of [0,1]){let seen=root;for(let old=0;seen!==old;){old=seen;for(let i=0;i<n;i++)if(seen>>i&1)for(let j=0;j<n;j++)if(mask>>j&1&&A[rev?j:i][rev?i:j])seen|=1<<j}if(seen!==mask)return false}return true}
const p=1000003;
function inv(a){let x=1,b=p-2;while(b){if(b&1)x=x*a%p;a=a*a%p;b>>=1}return x}
function add(B,row){let n=row.length;for(let i=0;i<n;i++){let v=(row[i]%p+p)%p;if(!v)continue;if(B[i])for(let j=i;j<n;j++)row[j]=(row[j]-v*B[i][j])%p;else{let u=inv(v);for(let j=i;j<n;j++)row[j]=((row[j]*u)%p+p)%p;B[i]=row;return}}}
function count(mask){let c=0;while(mask){mask&=mask-1;c++}return c}
function mk(n,seed){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;A[i][j]=seed>>>31;A[j][i]=1-A[i][j]}return A}
function compressed(A,s){let m=A.length,B=[];for(let i=0;i<m;i++)if(s[i]>=3){let r=Array(m).fill(0);r[i]=1;add(B,r)}
for(let mask=1;mask<1<<m;mask++)if(count(mask)>=3&&strong(A,mask)){
let ids=Array.from({length:m},(_,i)=>i).filter(i=>mask>>i&1);
function rec(j,r,k){if(j===ids.length){if(k%2)add(B,r.slice());return}let i=ids[j];for(let z=1;z<=Math.min(s[i],3);z++){r[i]=z;rec(j+1,r,k+z)}r[i]=0}
rec(0,Array(m).fill(0),0)}
return m-B.filter(Boolean).length}
function lift(A,s,seed){let b=[];for(let i=0;i<s.length;i++)for(let j=0;j<s[i];j++)b.push(i);let T=mk(b.length,seed);for(let i=0;i<b.length;i++)for(let j=0;j<b.length;j++)if(b[i]!==b[j])T[i][j]=A[b[i]][b[j]];return T}
function actual(T){let n=T.length,B=[];for(let mask=1;mask<1<<n;mask++){let k=count(mask);if(k>=3&&k%2&&strong(T,mask))add(B,Array.from({length:n},(_,i)=>mask>>i&1))}return n-B.filter(Boolean).length}
let checks=0;
for(let seed=1;seed<=150;seed++){let m=3+seed%3,A=mk(m,seed);if(!strong(A,(1<<m)-1))continue;let s=Array.from({length:m},(_,i)=>1+((seed*(i+1)+i*i)%4));if(s.reduce((a,b)=>a+b,0)>13)continue;let d=compressed(A,s);for(let t=0;t<3;t++){let T=lift(A,s,seed+100*t);if(actual(T)!==d)throw Error("rank");checks++}}
console.log(checks);

```

## Archive lenses

- [Mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) identifies the literal transversal constraint.
- [Strong condensation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) replaces long winding paths by the exact support property.
- [Marked packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) separates size/label geometry from the arithmetic packing weights.

This yields an independent rank observer in substitution-based Chan-Pak research. It does not prove that the full rank metric determines the integer H value or makes a target attainable.