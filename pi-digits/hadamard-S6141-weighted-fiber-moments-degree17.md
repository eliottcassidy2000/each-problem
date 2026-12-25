# The degree-17 stable phase: weighted fiber moments close the 101 channel

2026-12-25 UTC. Source [S6141](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). Its unweighted Vandermonde test first loses power at degree 17; a named fiber moment restores exclusion.

Let A={0,1,9,10,11,90,91,92,100} in F_101. For a nonconstant polynomial f with image in A and degree at most 17, write n_a for the number of preimages. All fiber sizes are at most 17 and sum to 101. The first six power sums vanish modulo 101, including k=0, since 5·17<100. As in S6141, put w_a=1/P'(a) for P=prod_{a∈A}(X−a); in displayed order w=(25,96,24,96,24,24,96,24,96). The nullspace is now 3-dimensional:
```
n_a=w_a(u+v a+z a²) mod 101.
```
An exact enumeration of the 101³ triples with least residues in [0,17] and sum 101 yields exactly the two vectors
```
(13,8,12,7,17,17,7,12,8)
(13,7,17,8,12,12,8,17,7).
```
They are related by multiplication of A by 10. Thus f must have degree exactly 17 and two full split fibers at a and −a (a=11 or 9).

**New obstruction.** Mark the power sums within each fiber, S_b(j)=sum_{f(x)=b} x^j. For j=0,...,14 and k=0,...,5, j+17k≤99, so sum_b b^k S_b(j)=0 in F_101. The same three-dimensional nullspace gives
```
S_b(j)=w_b(u_j+v_j b+z_j b²).
```
The full fibers ±a consist of all 17 distinct roots of f(X)∓a. Those two polynomials differ only in their constants, and their monic forms share all first 16 nonconstant coefficients. Newton identities give S_a(j)=S_{−a}(j) for j=1,...,16. For j=1,...,14, since w_a=w_{−a}≠0 and a≠0, this forces v_j=0. Therefore S_b(j)=S_{−b}(j) for every b∈A and every j≤14. Now the pair b=1 has size 8 or 7 on each shore. Equality of its first n_b power sums forces its two monic root polynomials equal by Newton identities (n_b<101). This contradicts the disjointness of the nonempty fibers of 1 and −1. So degree 17 is impossible.

The result is not just a counting check: it distinguishes equal cardinalities from named equal root sets. For degree 18 the first six unweighted sums still give those same two profiles, but full size-17 fibers no longer guarantee equality of power sums (one repeated root may remain). At degree 19 there are exactly two additional feasible profiles, (3,0,12,19,18,18,19,12,0) and (3,19,18,0,12,12,0,18,19). These are only moment-compatible, not realized polynomials.

**Stable bank corollary, using the same prime guardian and Weil cutoff invoked in S6141.** For d≤17 the bound on possible primes p>d is p<2(d−1)²≤512. Rechecked 95 primes except 2,5; 259,134 nonzero candidate residues in their protected prime-power grids. The nontrivial stable phases remain exactly mod9,11,101. The new obstruction eliminates 101, and the prior CRT incompatibility between 9 and 11 still applies. Both surviving channels have already saturated at d≤16, hence |T_17|=65609, as at d=14,15,16. This uses the source's guardian and cutoff, rather than independently re-proving those global input theorems.

```js
const p=101,A=[0,1,9,10,11,90,91,92,100],w=[25,96,24,96,24,24,96,24,96];
let out=[];
for(let u=0;u<p;u++)for(let v=0;v<p;v++)for(let z=0;z<p;z++){
 let n=A.map((a,i)=>(w[i]*(u+v*a+z*a*a))%p);
 if(n.reduce((a,b)=>a+b,0)===101&&Math.max(...n)<=19)out.push(n)
}
console.log(out);
function prime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>=2}
let eligible=[],count=0;
for(let p=2;p<512;p++){
 if(!prime(p)||p===2||p===5)continue;
 let r=10%p,D=1;while(r!==1){r=r*10%p;D++}
 let q=p;
 for(;;){let Q=q*p,r=1;for(let j=0;j<D;j++)r=r*10%Q;if(r!==1)break;q=Q}
 let phases=[];
 for(let x=1;x<q;x++){count++;let y=x,ok=true;
  for(let j=0;j<D;j++){if(25*Math.min(y,q-y)>3*q){ok=false;break}y=y*10%q}
  if(ok)phases.push(x)
 }
 if(phases.length)eligible.push({p,q,D,phases})
}
console.log({eligible,count});
```
Three archive lenses: [primitive-mode Vandermonde state certificate](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc), [tilted Vandermonde separated-pair moment trade](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138), [nine shortest marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5). This parallels the [named lag bank](https://github.com/eliottcassidy2000/each-problem/commit/16018a09d81da49bbeacfa6a26db2e683b3c3ae7): scalar occupancy loses the named realization, whereas the supplemental moments recover it sufficiently to contradict disjoint fibers. Does not prove the pi-digit conjecture.
