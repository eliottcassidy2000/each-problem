# The Tribonacci reset over F₄₃₃ has an unbounded precision ladder

For the [two-D-run jet theorem](https://github.com/eliottcassidy2000/each-problem/commit/6cf8a02b56cd640fe81b546132dfa22ed4a5dc8e), keep its matrices C(t),D(t) and its compressed minor F_k(t), now over F_p[[t]], p=433. Put L=62641=37·1693. The complete outcome is:

- Scan k modulo L for F_k(0)=0. Exactly 133 residues pass. All other k have valuation zero.
- For each passing residue k₀ there is exactly one j modulo p for which k=k₀+jL has valuation ≥2. Every other shift has valuation one.
- Of those 133 deeper classes modulo pL, 132 have valuation exactly two. The exception is k≡1 mod pL. On the entire progression k=1+uL, with u>0, **v_t F_k=p^v_p(u)**; F₁ is identically zero. In particular k=14 has valuation two, with coefficient 384 mod p.

These statements give the Smith exponents (0,min(v_t F_k,a,b),a+b−min(v_t F_k,a,b)), and the last exponent is the exact value recovery order. D's first two diagonal eigenvalues at t=0 are units, and C is invertible; the compressed 2×2 block cannot be zero because two independent columns cannot both lie in the third coordinate line. This is why the original minor proof applies unchanged.

Proof of the scan and the infinite exceptional law. C(0) has irreducible polynomial X³−X²−X−1 over F_p (test the p possible roots). Its order is L: multiply to verify C(0)^L=I, and C(0)^(L/37), C(0)^(L/1693) are not the identity. The code below obtains C(t)^L=I+tB+t²B₂ mod t³ and verifies the finite counts. In characteristic p this power raised to p is I mod t^p, so the second-jet residues repeat modulo pL. The derivative on each base residue is affine in j, with every relevant slope nonzero; computing the quadratic coefficient on the selected j produces exactly the reported unique exception.

To resolve that exception beyond any fixed jet cap, write u=p^v h with p not dividing h. Then C(t)^k=C(t)(I+h t^(p^v) B^(p^v)+O(t^(p^v+1))). Since F₁=0, the leading response is h times the linearized minor evaluated at C(0)B^(p^v). The matrix B commutes with C(0) by differentiating the power commutation, therefore lies in its irreducible cubic centralizer field. The p-power iterations of B cycle with period dividing three. In order v=0,1,2 the leading linearized responses are 302,379,185 mod 433, all nonzero. For V₁(0) the all-ones matrix the linear functional of a perturbation A of C is A₀₀+A₂₀+A₁₁−A₀₁−A₂₁−A₁₀. These formulas give the exact unbounded ladder without deeper word enumeration.

Finite two-jet replay (JavaScript; supplies the base residue generator too):
```js
const p=433,L=62641,n=3,I=[1,0,0,0,1,0,0,0,1],O=I.map(()=>0),C=[[0,1,0,1,1,1,1,0,0],[1,1,0,0,0,0,0,0,0],O],mod=x=>(x%p+p)%p;
function mm(A,B){const R=[...O];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)R[3*i+j]=mod(R[3*i+j]+A[3*i+k]*B[3*k+j]);return R}
function mult(A,B){return [0,1,2].map(j=>{const R=[...O];for(let i=0;i<=j;i++){const v=mm(A[i],B[j-i]);for(let k=0;k<9;k++)R[k]=mod(R[k]+v[k]);}return R;});}
function f(A){return [0,1,2].map(j=>{let z=0;for(let i=0;i<=j;i++)z+=(A[i][0]+A[i][6])*A[j-i][4]-(A[i][1]+A[i][7])*A[j-i][3];return mod(z);});}
let A=[I,O,O],Z=[];for(let k=0;k<L;k++,A=mult(A,C))if(f(A)[0]===0)Z.push([k,A]);const R=A;
const freq=[0,0,0,0], del=[];
function bin(R,j){return [I,R[1].map(x=>mod(j*x)),R[2].map((x,i)=>mod(j*x+j*(j-1)/2*mm(R[1],R[1])[i]))];}
for(const [k,A] of Z){let a=f(A)[1],s=mod(f(mult(A,R))[1]-a);if(s===0&&a===0){freq[0]++;for(let j=0;j<p;j++){const v=f(mult(A,bin(R,j)));if(!v[2])del.push([k,j,"flat"]);}}else if(s===0)freq[1]++;else{freq[2]++;for(let j=0;j<p;j++)if(!mod(a+j*s)){const v=f(mult(A,bin(R,j)));if(!v[2])del.push([k,j]);if(k===1||k===14)console.log(k,j,v);}}}
console.log({Z:Z.length,freq,del,R});
```

Archive parallels: [uniform translates versus bounded-height tests](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26783-L26790), [spectral symmetry versus another observable](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51343-L51350), and [recursive quotient/depth ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72477-L72484). This is an exact formal jet result, not an assertion that arbitrary input jets are physically realizable by tournaments.
