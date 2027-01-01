# A geometric half-limit as partition collapse and alternating-rank decay

2027-01-01. A mathematical bridge from Heraclitus's petal family following Lagrange's [all-rates expansion](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8) supplies the rate for the binary form family below. The arithmetic context is [Bhargava–Kane–Lenstra–Poonen–Rains, Modeling the distribution of ranks, Selmer groups, and Shafarevich–Tate groups](https://arxiv.org/abs/1304.3971), not a claim to establish their arithmetic distribution conjecture.

## 1. A literal decreasing chain of topologies

On binary addresses (a,b,x1,x2,...), each marked petal has condition 0<=xi+a-b<=1. Put A_m for simultaneous acceptance of first m petals. If a=b, acceptance is automatic; otherwise all xi=b. With fair independent Haar bits, mu(A_m)=1/2+2^(-m-1). The intersection is the entire equal-core clopen half together with two exceptional infinite addresses. On a fixed finite truncation of M petals, the same calculation holds for m<=M.

Let J swap a,b and complement every petal. Each A_m is J-invariant. Starting with the discrete topology on these addresses, at stage m identify the J-pairs in the complement of A_m and retain each point of A_m as a singleton. Use the partition topology (all unions of classes). Since the A_m decrease, each step coarsens the topology. On every eventually rejected two-point orbit this is literally the discrete-to-indiscrete transition; the intersection of the topologies is the union-of-classes topology of the limiting equivalence relation (an open set in every stage exactly respects every eventual identification). The fixed half is not a globally indiscrete limit. On M petals at stage m the normalized number of classes is (1+mu(A_m))/2 = 3/4+2^(-m-2). At m=M there are 3*2^M+1 classes. The acceptance ladder is the singleton-point measure, not the normalized number of classes: this matters when comparing topology and scalar rank.

## 2. The same rate is exactly an expected finite-precision alternating kernel rank

Let epsilon=1[a=b]. If epsilon=1 use the alternating zero 1x1 matrix. If epsilon=0, use the alternating 2x2 matrix with upper-right z in Z_2, where z has first bit a followed by xi XOR b. Conditional on unequal core, z is Haar uniform because a and all petal digits are independent fair bits (the XOR by b preserves this law). At precision k=m+1 define S_k to be the number of Smith entries divisible by 2^k, counting zero entries. Equivalently it is the number of full-length cyclic summands of the kernel over Z/2^k. It equals 1 on the equal-core half, 2 on the unequal case a=0 with all first m petals accepted, and 0 otherwise. The other unequal accepted orientation has S_k=0; the J-pair average of S_k is exactly the original acceptance indicator on EVERY address. Thus

E S_(m+1) = 1/2 + 2^(-m-1).

This is parity-preserving (S_k mod 2=epsilon), integer valued, and decreases to epsilon almost surely. In the odd sector the rank is 1; in the even sector the permanent rank is 0 except z=0, a Haar-null event. Replacing p=2 with a general prime p yields E S_k=1/2+p^(-k) in this two-block model. The petal exponent and the Smith precision now have an exact shared meaning, not just a numerical analogy.

## 3. Uniform contraction for any Haar alternating matrix size

Let A be an n by n Haar-uniform alternating matrix over Z_p (zero diagonal, independent upper-triangle Haar entries, lower entries their negatives). C_k is the number of Smith entries divisible by p^k; put C_0=n, e=n mod 2. Each C_k has parity e and decreases. Conditional on C_k=r, C_(k+1) is distributed as the corank of a uniform alternating r by r matrix over F_p. To see this, condition on the matrix modulo p, choose an integral congruence basis separating a nonsingular block and its radical, and eliminate the nonsingular block via its alternating Schur complement. Given the other blocks, the remaining block is uniform on its fixed coset. Its Schur complement is zero mod p and division by p produces a fresh Haar alternating matrix. Iterate this observation; it also applies at p=2, because the diagonal stays zero under alternating congruence.

For r>=1 let C denote the finite-field corank. Each nonzero vector is killed with probability p^(-(r-1)), by congruence symmetry and inspecting the first column. Counting kernel vectors gives E p^C = 1+(p^r-1)p^(1-r) = p+1-p^(1-r). If r is even, C is even and C <= 2(p^C-1)/(p^2-1), hence E C <= 2p/(p^2-1). When r>=4 this is <=r/p; at r=2 equality E C=2/p, and r=0 is absorbing. If r is odd, C is odd and C-1 <= 2(p^C-p)/(p^3-p), hence E(C-1) <= 2/(p^3-p). For r>=5 this is <=(r-1)/p^3; at r=3 equality holds because the all-zero matrix has probability p^(-3); r=1 is absorbing. Therefore

E[C_(k+1)-e | C_k=r] <= p^(-1-2e) (r-e).

The first-step bounds remove ALL dependence on n: for k>=1,
- even n: E C_k <= (2p/(p^2-1))*p^(-(k-1));
- odd n: E(C_k-1) <= (2/(p^3-p))*p^(-3(k-1)).

Both contraction rates are sharp in the smallest nonminimal sizes. Any mixture of even and odd sizes with fair parity satisfies the uniform bound E C_k - 1/2 <= p/(p^2-1)*p^(-(k-1)) + 1/(p^3-p)*p^(-3(k-1)). This is a genuine vanishing excess-rank certificate for the matrix model, irrespective of matrix-size distribution. It does not require a finite rate alphabet or an assumption of uniformly bounded size.

## 4. What would transfer the result to elliptic curves?

For any nonnegative integer rank R, R=epsilon+2 floor(R/2), epsilon=R mod 2. Thus mean rank 1/2 is equivalent to parity equidistribution plus vanishing mean excess IF parity equidistribution is known separately. In particular density zero for R>=2 alone is not enough: rare unbounded ranks can dominate the mean. For height-ordered curves, a sufficient transfer is parity equidistribution and finite-precision Smith upper statistics T_k(E)>=rank E(Q), whose height-limsup expectations are bounded by the fair-parity model above for each fixed k. Then take k->infinity AFTER the height limsup. The result is an exact conditional implication, not a claimed arithmetic realization of a Haar model. The p-primary Selmer cofinite-type module offers candidate upper statistics (count full-length cyclic factors of its p^k-torsion); comparison of their actual expectations needs a uniform-integrability or direct first-moment estimate. The general average-rank conjecture remains open.

Archive lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). In each case the distinction between the marked finite defect and the limiting scalar is essential.

## Replay

Literal JS enumeration: 131,068 binary addresses and 50,386 alternating matrices (p=2 through dimension 6, p=3,5 through dimension 4), checking acceptance, exact integer rank sum, finite-field moment and contraction inequalities.

```javascript
function rank(A,p){let n=A.length,r=0;for(let j=0;j<n;j++){let i=r;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[r],A[i]]=[A[i],A[r]];let z=1;while(z*A[r][j]%p!==1)z++;for(let k=j;k<n;k++)A[r][k]=A[r][k]*z%p;for(let i=r+1;i<n;i++){let c=A[i][j];for(let k=j;k<n;k++)A[i][k]=(A[i][k]-c*A[r][k]+p*p)%p}r++}return r}
let total=0,rows=[];
for(let p of [2,3,5])for(let n=0;n<= (p===2?6:4);n++){let l=n*(n-1)/2,M=p**l,h=Array(n+1).fill(0);for(let t=0;t<M;t++){let A=Array.from({length:n},()=>Array(n).fill(0)),v=t;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=v%p;A[j][i]=(p-v%p)%p;v=Math.floor(v/p)}h[n-rank(A,p)]++}let e=n%2,D=h.reduce((s,x,c)=>s+x*(c-e),0),P=h.reduce((s,x,c)=>s+x*p**c,0);if(D*p**(e?3:1)>M*(n-e))throw Error('contraction');if(n&&P!==M*(p+1-p**(1-n)))throw Error('moment');total+=M;rows.push([p,n,h])}
let cube=0;
for(let m=0;m<=14;m++){let N=2**(m+2),A=0,rankSum=0,pairs=0;for(let t=0;t<N;t++){let a=t&1,b=t>>1&1,ok=true,z=a;for(let j=0;j<m;j++){let x=t>>(j+2)&1;if(x+a-b<0||x+a-b>1)ok=false;z+=(x^b)*2**(j+1)}if(ok)A++;else pairs++;rankSum+=a===b?1:z===0?2:0}if(A!==2**(m+1)+2||rankSum!==A||pairs!==2**(m+1)-2)throw Error('cube');cube+=N}
text({total,cube,rows})
```
