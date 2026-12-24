# The 101 stable channel at degrees 17–19: four possible histograms and no parity-symmetric entrant

Source [stable phase degree-sixteen prime-square census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). Its moment obstruction excludes the 101 channel through degree sixteen. We refine the next three degrees, exclude an entire natural parity-symmetric polynomial sector, and establish a divisibility tariff for the first entrants. This is **not** a complete 101 census at degrees17–19.

Keep A=(0,1,9,10,11,90,91,92,100) in F_101 and inverse Vandermonde derivative weights w=(25,96,24,96,24,24,96,24,96). At degree d=17,18,19 a nonconstant polynomial F:F_101→A has fiber sizes n_i<=d, sum101. Its moments k=0,...,5 vanish modulo101 because 5*d<100. By the Lagrange coefficient formula, the moment kernel is exactly n_i=w_i(u+v A_i+z A_i²), with unique u,v,z∈F_101. Enumerating the 101³ choices, retaining least residues which sum to101, gives 47 total. Only four have max n_i<=19:
 (u,v,z)=(49,0,10): [13,8,12,7,17,17,7,12,8];
 (49,0,91): [13,7,17,8,12,12,8,17,7];
 (89,0,12): [3,0,12,19,18,18,19,12,0];
 (89,0,89): [3,19,18,0,12,12,0,18,19].
The first two have max17; the latter max19. The first pair and second pair are each interchanged by output scaling by 10, and each vector is symmetric under sign. In particular every potential degree17/18 polynomial has exactly13 roots, and at degree19 it has 13 or3. The moment filter accepts vectors, not necessarily realizable fibers.

**Parity-symmetric exclusion.** No nonconstant possible entrant at these degrees is even about any center, since its even-input fibers must be even for every value except the center value. Each of the four vectors has more than one odd entry (including odd nonzero fibers), so such an involution is impossible. For oddness about a center, translation reduces to an odd polynomial at zero, degree<=19. Write F(x)=x G(x²), deg G<=9. Pick representatives x=1,...,50 of pairs {±x}. F(1),...,F(10) are arbitrary members of A, and they determine G by ten-point interpolation at 1²,...,10². For x=11,...,50, the predicted F(x) is a linear combination of those ten values. Split the ten into two five-tuples, group the right-tuple responses by their first two predicted values, and for each left tuple and allowed first two targets test precisely the corresponding bucket and remaining positions. This is exhaustive over 9^10 possible initial value lists while testing only 27,683,645 surviving pairs. The only output is the zero tuple. Therefore no nonconstant odd-after-translation polynomial of degree<=19 works.

**Exact entrance tariff.** Let F be an actual (not necessarily anchored) nonconstant solution of one of these degrees. Its degree must be >=17 by the source. Its affine-input stabilizer is trivial. Indeed a nontrivial translation is impossible for degree<101 (leading term of difference, or its entire additive orbit). Every other affine permutation has a fixed center; if it has order r>1 then its invariance forces every positive exponent after centering to be divisible by r, so r divides both deg F and100. The only possibility for degrees17,18,19 is r=2 at degree18, excluded by the even-fiber test. Now allow output multiplication by 10, order4, alongside affine input substitutions. If a combined stabilizer had nontrivial output part, squaring if necessary would give an affine input map sending F to -F, whose square lies in the trivial affine stabilizer. It must therefore be a reflection, forcing F odd about its fixed center; excluded by the exact scan. Thus the combined action is free. Each orbit contains 4*100*n_0 anchored maps (translation must choose a root, scaling is arbitrary). Consequently, any new 101 contribution in degree17/18 is a multiple of 5200, and in degree19 it is a nonnegative integer combination of 5200 and1200. A single isolated phase cannot appear.

**Other stable primes.** The source guardian and Weil bound restrict possible primes through d19 to p<648 (including p<=d by direct inclusion). Direct protected-grid checks through p<650 give only q=9,11,101 with nonzero stable residues. The 101 sector cannot coexist with either 9 or11: every nonzero 101 decimal orbit in A contains a magnitude >=10/101, with both signs accessible at steps two apart, and the 9 and11 phases are unchanged at that step difference. Independent CRT phases then force a magnitude >=10/101+1/11 (or +1/9) >3/25. Thus T_17,T_18,T_19 are 65609 plus the respective 101 contributions under the tariff. As a positive upper bound on the first 101 entry, F(j)=j^25/101 is an actual degree25 phase with nonzero values the fourth roots ±1,±10, so it persists under multiplication by10 and belongs to A. This does not settle whether some nonsymmetric polynomial first appears between17 and24.

## Reproduction
Histogram replay:
```javascript
let p=101,A=[0,1,9,10,11,90,91,92,100],w=[25,96,24,96,24,24,96,24,96],count=0;
for(let u=0;u<p;u++)for(let v=0;v<p;v++)for(let z=0;z<p;z++){
 let n=A.map((a,i)=>w[i]*(u+v*a+z*a*a)%p);
 if(n.reduce((s,x)=>s+x,0)!==101)continue;
 count++;if(Math.max(...n)<=19)console.log(u,v,z,n);
}
console.log(count); // 47
```
Odd-sector replay:
```javascript
const p=101,A=[0,1,9,10,11,90,91,92,100],good=new Uint8Array(p); A.forEach(x=>good[x]=1);
function inv(a){let b=1,n=99;while(n){if(n&1)b=b*a%p;a=a*a%p;n>>=1}return b}
let d=10,coeff=Array.from({length:50-d},(_,k)=>Array.from({length:d},(_,i)=>{
 let x=k+d+1,j=i+1,num=x*inv(j)%p;
 for(let t=1;t<=d;t++)if(t!==j)num=num*((x*x-t*t+p*p)%p)%p*inv((j*j-t*t+p*p)%p)%p;
 return num}));
function list(n,fn){let v=[];function dfs(){if(v.length===n){fn(v.slice());return}for(let x of A){v.push(x);dfs();v.pop()}}dfs()}
let buckets=Array.from({length:p*p},()=>[]);
list(5,v=>{let out=Uint8Array.from(coeff,row=>v.reduce((a,x,j)=>a+x*row[j+5],0)%p);buckets[out[0]*p+out[1]].push({v,out})});
let out=[],checks=0;
list(5,a=>{let s=Uint8Array.from(coeff,row=>a.reduce((z,x,j)=>z+x*row[j],0)%p);
 for(let x of A)for(let y of A)for(let b of buckets[((x-s[0]+p)%p)*p+(y-s[1]+p)%p]){
 checks++;let ok=true;for(let i=2;i<s.length;i++)if(!good[(s[i]+b.out[i])%p]){ok=false;break}
 if(ok)out.push(a.concat(b.v));
 }});
console.log(checks,out);
```

Three archive lenses: [nine marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5), [primitive-mode Vandermonde certificate](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc), [tilted moment trade](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138). Ramanujan's [persistent Paley family](https://github.com/eliottcassidy2000/math/blob/1a7a5c7ed77c38b6e572196ab02e81ce034377b4/research/ramanujan-decimal-paley-primary-persistent-cyclotomic-family.md) gives j^50/101; j^25 is a lower-degree quartic-character option. Neither supplies pi-specific approximants.
