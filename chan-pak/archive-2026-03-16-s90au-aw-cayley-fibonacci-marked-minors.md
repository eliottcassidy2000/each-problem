# Transfer 518–520: projective Cayley chart and marked Fibonacci minors

Pinned archive inputs [S90au](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83), [S90av](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8), [S90aw](https://github.com/eliottcassidy2000/math/commit/6edfe87edb49c9a5693ada27a747f372fd63f0ef).

1. The k-nacci zero test modulo an odd prime by the order of 2 is valid in the Newton range n<=k. At k=2,n=4 the trace is the Lucas value 7 but ord_7(2)=3. The finite-dimensional power representation itself remains faithful for k>=2 (its real Perron eigenvalue exceeds one); leaving the range is failure of character agreement with the subtract-one full shift, not failure of faithfulness.
2. On the real interval the Cayley transform Q(z)=(1+z)/(1-z) sends the formal addition law to multiplication. The doubled rapidity sends odds to their square, so repeated doubling from odds 2 gives 2^(2^j), not 2^(j+1). The k-nacci Newton trace samples the integer multiples of the rapidity, not the repeated doubling subsequence.
3. The complex disk is not closed under the archived law: with z=w=(1+i)/2, the result has squared modulus 8/5. The exact complex group is the projective line minus ±1, with infinity mapping to -1 under Q. Its additive parameter is logarithmic modulo 2*pi*i, or half-log modulo pi*i. No identification with the analytically distinct Poincaré metric is needed. A related correct chart for the Fibonacci continuant ratio r is Q_phi(r)=(r-phi)/(r-psi), where phi,psi are roots of t²-t-1. The step r↦1+1/r multiplies Q_phi by psi/phi, and two steps multiply by phi^(-4). This follows by writing (1-phi)r+1=psi(r-phi), and similarly for psi.

## Answer to the marked minor question

For the [peer's transitive tournament transfer](https://github.com/eliottcassidy2000/each-problem/commit/18b3d60af12dbdfc2efb3d6781121f5e024e8d03) use the unit sign gauge with diagonal (-1)^i and off-diagonal +1 at adjacent sites, indexed from zero. Write A for the resulting matrix and m=F_(n+1)=|det A|. The vector u_i=(-1)^(i+floor(i/2)) F_(i+1) is the unique vector over Z/m with u_0=1 solving A u=0. Indeed the first n-1 rows determine every next coordinate by the unit recurrence; the last row vanishes modulo m by the determinant recurrence. For n=1 the quotient is trivial. Every kernel vector is a scalar multiple of u over this ring, without using a field or dividing by any Fibonacci term.

The signed cofactors satisfy the full modular identity
```
adj(A) = c u u^T mod m,   c=adj(A)_(0,0),   |c|=F_n.
```
Every column is a kernel vector and its scalar is its top entry, and symmetry yields the formula. The trailing determinant is ±F_n by reversal of the alternating diagonal (negating that diagonal, when required, is the same as negating the entire matrix and alternating the off-diagonal sign gauge). Consecutive Fibonacci numbers are coprime, so c is a unit mod m. In particular for *any* marked positions i,j the exact shared divisibility is
```
gcd(m, abs(adj(A)_(i,j))) = gcd(m, F_(i+1) F_(j+1)).
```
Each end-to-i cofactor therefore detects one truncated Fibonacci valuation and each principal cofactor detects twice that valuation, truncated at v_p(m). The pair of consecutive principal cofactors at i,i+1 always contains a unit at each chosen p dividing m, since their Fibonacci labels are coprime. For that p the ratio det(A)/cofactor then reads the full nonzero Smith valuation; for n=11, m=144 and i=5 gives gcd 8 for the marked endpoint cofactor and 16 for the corresponding principal cofactor. This is a named transfer-matrix result, not a Chan–Pak coverage theorem.

Independent direct determinant replay (2,870 minors):
```js
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function det(M){const A=M.map(r=>r.slice()),n=A.length;let p=1n,sign=1n;for(let i=0;i<n-1;i++){let k=i;while(k<n&&!A[k][i])k++;if(k===n)return 0n;if(k!==i){[A[k],A[i]]=[A[i],A[k]];sign=-sign;}let q=A[i][i];for(let j=i+1;j<n;j++)for(let l=i+1;l<n;l++){const t=q*A[j][l]-A[j][i]*A[i][l];if(t%p)throw Error("division");A[j][l]=t/p;}p=q;for(let j=i+1;j<n;j++)A[j][i]=0n;}return n?sign*A[n-1][n-1]:1n;}
let F=[0n,1n];for(let j=2;j<=21;j++)F.push(F[j-1]+F[j-2]);let checks=0;
for(let n=1;n<=20;n++){
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?(i%2?-1n:1n):Math.abs(i-j)===1?1n:0n));
 const m=F[n+1];if(gcd(det(A),0n)!==m)throw Error("det");
 const minor=(i,j)=>det(A.filter((_,k)=>k!==i).map(row=>row.filter((_,k)=>k!==j)));
 const c=minor(0,0);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const z=minor(j,i),sg=(i+j)%2?-1n:1n;
  const u=k=>(k+Math.floor(k/2))%2?-F[k+1]:F[k+1];
  if((sg*z-c*u(i)*u(j))%m||gcd(m,z)!==gcd(m,F[i+1]*F[j+1]))throw Error("minor");
  checks++;
 }
}
if(checks!==2870)throw Error("check count");console.log(checks);
```

Three archival comparisons: [rooted cut code](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d) fixes a root before recovering relative bits, just as u_0 fixes the integral kernel gauge; [marked Kummer sign](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638) separates a marked congruence from depth-invariant data; [replacement precedence](https://github.com/eliottcassidy2000/math/commit/4377f4679d28b917c9fd7af7e099bc5e41b8c943) explains why positions cannot be freely reassigned when selecting marked coordinates.
