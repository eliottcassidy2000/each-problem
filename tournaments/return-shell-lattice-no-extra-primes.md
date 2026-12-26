# No extra primes in the full return-shell moment lattice

For the [full parity coefficient lattice](https://github.com/eliottcassidy2000/each-problem/commit/893c2ed7973267c9fdb535956a0f53637b7ae1b5), after any number t≥0 of return shells, the vertical Hamilton tariff has **no prime divisors outside {2,3,7} on the odd rail or {2,3} on the even rail**. This complements the all-shell lower plateau divisibilities from the modular exterior-cube argument. It does not yet give upper valuations at 2,3 or odd-rail 7. Nor does it apply to a truncated core lattice before all generating columns fit, or to the physical subset of possible contrasts.

## Large primes: a cyclic row, not an invertible matrix
Let P be an odd prime, m=(P−1)/2 and ε=±1 the parity. The parity-exponent evaluations span all parity functions on F_P vanishing at 0 (interpolate in the m distinct nonzero squares, stripping a factor r or r²). The shell map on that evaluation space, using r=1,…,m, is a tridiagonal matrix M with
```
M[r,r] = r² + [r=m] εm
M[r,r+1] = r
M[r+1,r] = −(r+1).
```
This follows from q(m+1)=ε q(m); the upward step at P is killed by its own coefficient on the full residue system. Assume m≥3. The row e_1 is cyclic by the nonzero upper off-diagonal entries, and its first three Krylov rows span exactly the coordinate rows 1,2,3. Hence the observed three rows after t shells are dependent exactly when some nonzero polynomial B of degree at most two has e_1 B(M) M^t=0. By cyclicity this requires the characteristic polynomial of M to divide x^t B(x). Thus **at least three nonzero characteristic roots with multiplicity** suffice for rank three forever, even at primes where M is singular.

For P≥11, reduce the usual power sums with m=−1/2 mod P. The first three power traces are −ε/2, −ε/4, 29ε/32. For detail, write d_r=r²+[r=m]εm. The first is Σd_r; the second is Σd_r²−2Σ_{r<m}r(r+1); the third is Σd_r³−3Σ_{r<m}r(r+1)(d_r+d_(r+1)). The unmodified sums Σ r², Σ r⁴, Σ r⁶ reduce to zero, while the latter sums before the boundary modification reduce to 1/8 and 1/16, respectively. Newton's formula gives e_3=(9ε−2)/32, nonzero for every P≥13. At P=11 on the odd rail, and P=7 on the even rail, the determinant is 6 modulo the corresponding prime, by the two-term tridiagonal determinant recurrence (start D_0=1, D_1=d_1, then D_j=d_j D_(j−1)+j(j−1)D_(j−2)). P=11 on the even rail is already covered by e_3. Thus all these primes are absent in the full three-row lattice index, not merely absent after dividing by the projected index.

## The residual prime five
Modulo 5 the first two observed rows are dependent by parity, so every projected minor is divisible by 5. Modulo 25 no dual walk from an observed row reaches site 11: traversing upwards from ≤3 to 11 includes the factors 5 and 10. On sites 1–10, the joint three-row state repeats with preperiod 2 and period 120. For each state and rail, at least one triple minor is not divisible by 25. It follows that both projected and full indices have valuation exactly one and their ratio is a unit at 5. The first ten parity-exponent columns suffice by the monic recurrence in the ten squared sites.

```js
const replay=function b5(){
const M=25,N=10,mod=x=>(x%M+M)%M;
const power=(x,k)=>{let z=1;while(k--)z=mod(z*x);return z;};
let rows=[2,3,1].map(j=>Array.from({length:N+1},(_,r)=>+(r===j))),seen=new Map,max=[0,0], mins=[99,99];
for(let t=0;t<200000;t++){
 const key=rows.flat().join();if(seen.has(key))return {t,pre:seen.get(key),period:t-seen.get(key),max,mins};seen.set(key,t);
 for(let p of [1,2]){
  const v=Array.from({length:N},(_,j)=>rows.map(R=>mod(R.reduce((s,a,r)=>s+a*power(r,p+2*j),0))));
  let P=2,D=2; const ord=x=>x%5!==0?0:x%25!==0?1:2;
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let [a,b]=[v[i],v[j]],s=a[0]*b[1]-a[1]*b[0];P=Math.min(P,ord(s));for(let k=j+1;k<N;k++){let c=v[k],d=a[0]*(b[1]*c[2]-b[2]*c[1])-b[0]*(a[1]*c[2]-a[2]*c[1])+c[0]*(a[1]*b[2]-a[2]*b[1]); D=Math.min(D,ord(d));}} 
  max[p-1]=Math.max(max[p-1],D);mins[p-1]=Math.min(mins[p-1],P);
 }
 rows=rows.map(R=>R.map((a,r)=>r===0?0:mod(a*r*r+(r-1)*(R[r-1]??0)-(r+1)*(R[r+1]??0))));
}
return {t:"failed",max,mins};
};
const r=replay();
if(r.pre!==2||r.period!==120||r.max.join()!=="1,1"||r.mins.join()!=="1,1")
 throw Error(JSON.stringify(r));
```
Here max records the largest, across checked states, of the minimum triple-minor valuation truncated at two; mins records the smallest minimum projected valuation. The rank-two input at P=5 already gives the opposite divisibility needed for the conclusion.
