# The odd cyclotomic probe bank at prime-power moduli: sharp conditioning

For real s>1 and every odd m≥3, let U_r be residue pushforward by multiplication by r on the antisymmetric ℓ² register, and M_s=Σ_{r≥1}r^(-s)U_r. The [cyclotomic regulator read](https://github.com/eliottcassidy2000/each-problem/commit/eb27af2a04f2f7bf92a2c42f11d7f805e4382f32) is M_s followed by the normalized sine transform, which does not alter its condition number. Uniformly over m,
```
log κ₂(M_s) =
    2 Σ_{p^a || m} cos(π/(a+2)) p^(1/2−s) + O_s(1).
```
This extends the squarefree primorial law to arbitrary prime-power depth and arbitrary odd moduli. At a=1 the coefficient is 1, at a=2 it is √2, and at large depth it tends to 2. In particular at critical s=3/2, for fixed exponent a and m the a-th power of the odd primorial through Y, κ₂ is of order (log Y)^[2 cos(π/(a+2))] by the reciprocal-prime sum. The statement concerns the full real-linear register, not optimal recovery on feasible integer histograms.

## Local upper bound: the valuation path

For fixed m the Euler product M_s=Π_p(I−p^(−s)U_p)^(-1) converges absolutely because ∥U_r∥≤√m and U_rU_q=U_rq. At primes not dividing m, U_p is orthogonal, so their total contribution to log conditioning is O_s(1).

For p^a || m, use the local CRT factor ℂ^(ℤ/p^a) and the orthogonal decomposition by valuation j=0,…,a with j=a the zero residue. Multiplication by p maps layer j<a into layer j+1 and has no other off-diagonal blocks; its operator norm on each block is ≤√p. The zero layer has a norm-one diagonal block. The other CRT factors contribute a unitary. If x is unit and y_j is the norm of its j-th component, then
```
|⟨x, Re(U_p)x⟩| ≤ √p Σ_(j<a) y_j y_(j+1) + y_a²
                  ≤ √p cos(π/(a+2)) + 1 .
```
The last step is the upper eigenvalue of the length-(a+1) path with neighbors of weight 1/2, with the explicit sine eigenvector. For ∥E∥ bounded away from 1, the Gram matrix expansion gives log∥I+E∥=λ_max(Re E)+O(∥E∥²). Apply it to E=−p^(−s)U_p, and to the inverse by the Neumann expansion. Each local log condition cost is bounded above by 2 cos(π/(a+2)) p^(1/2−s)+O(p^(−s)+p^(1−2s)). Restricting to the antisymmetric register cannot weaken this upper bound. The errors are summable for s>1.

## Simultaneous lower bound: anchor one odd character

Select any anchor q^b || m. On its q-adic factor take a normalized odd character vector supported on q^(b−1) times the nonzero residues mod q. Such a character exists since −1 is nonidentity in the cyclic unit group mod q. Multiplication by a unit acts on this vector by a unit scalar, and U_q kills it because the character sum is zero. On each other p^a factor keep the (a+1) radial vectors, namely normalized indicators of the exact valuation layers. Their tensor with the anchor lies in the antisymmetric register and is invariant under all U_r and the Euler factors and their inverses.

Indeed local units fix the radial vectors. Multiplication by p on its radial factor is the shift with coefficients √p on j→j+1 for j<a−1, √(p−1) on the last shift, and terminal diagonal coefficient 1. These factors are tensored, up to the character scalar of absolute value 1. In the Hermitian part a diagonal unitary removes the common off-diagonal phase; the remaining matrix differs from √p times the path matrix by a norm-O(1) change of the last edge and terminal diagonal, independently of a. Its two extreme eigenvalues are consequently ±√p cos(π/(a+2))+O(1). The same first-order expansion as above gives the lower local costs with summable errors. Tensor condition numbers multiply. The q-factor is identity on the anchor, and all outside-prime factors restrict to scalars, which cancel in a condition number. Omitting q in the leading sum costs O_s(1), proving the claimed law.

No statement here asserts that one may omit any physical probe or recover pack disjointness from cycle lengths. Those are separate information losses.

## Independent finite structure check and archive lenses

In constructing the radial shift, each nonterminal fiber has size p, and the final shell has p−1 elements all mapping to zero. The short integer replay verifies this directly for 1,856 shell transitions and source points across p=3,5,7,11,13 and all a with p^a≤700.

- [Prime-power radial Satake gap](https://github.com/eliottcassidy2000/math/commit/8cbc1cde040cd9d8040f667fc5e5418da4618c72) is another case where keeping a local prime-power chain matters more than a single prime-level norm.
- [Exact cubic valuation shells](https://github.com/eliottcassidy2000/math/commit/8e4b3d043136f8c771dfe9ad41235f0e6a28581f) separate the exceptional center from the other strata; here that difference is the last √(p−1) edge and the terminal self-loop.
- [Dominant-band CRT Smith law](https://github.com/eliottcassidy2000/math/commit/bf84da1bdf3a7b2915d3db5d05a5a5588d0a1aba) preserves the local register before recombining. This computation keeps singular norms instead of Smith factors.
- [GCD-paid granularity atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/53aa77959543f056bd8aa8699e57a8f790c91038) motivates recording the whole gcd-sector profile rather than only the distinct primes in the modulus.

```js
let sites=0;
for (const p of [3,5,7,11,13]) for(let q=p,e=1;q<=700;q*=p,e++) {
 function val(x){if(!x)return e;let j=0;while(x%p===0){x/=p;j++;}return j;}
 const pre=Array.from({length:e},()=>new Map());
 for(let x=0;x<q;x++){sites++;const y=x*p%q,j=val(x);if(j===e){if(y!==0)throw Error("zero");continue;}
 if(val(y)!==j+1)throw Error("layer");
 pre[j].set(y,(pre[j].get(y)||0)+1);}
 for(let j=0;j<e;j++)for(let x=0;x<q;x++)if(val(x)===j+1 && pre[j].get(x)!==(j+1===e?p-1:p))throw Error("fiber");
}
console.log(sites);
```
