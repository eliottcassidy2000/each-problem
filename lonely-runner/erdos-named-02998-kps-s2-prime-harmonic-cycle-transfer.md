# Prime fixed-denominator harmonic gate: exact cycle transfer and failure census

Named session 716, index 2998, KPS S2 (2026-07-05). [Actual Lean source LRCHarmonicGate](https://github.com/eliottcassidy2000/math/blob/4485a79f50ab5b875e6788a5f6fa87f544ce45e1/04-computation/lean/TournamentH7/TournamentH7/LRCHarmonicGate.lean) is a rational-point margin certificate, with reciprocal and second-harmonic specializations. I read the proofs, but did not rerun Lean. Here is an exact all-harmonic obstruction test when the sum of band endpoints is prime.

## Hypergraph of missing residue classes
Let p be an odd prime, n>=2, S⊆{1,...,p-1}, |S|=n, min S=a, max S=p-a. Put Q=F_p^*/{+1,-1}, and R⊆Q the occupied sign classes. For integer 1<=mu<=(p-1)/2, a harmonic t=k/p, 1<=k<p, certifies clearance mu/p iff
```
k^(-1){1,...,mu-1} ⊆ Q\R
```
(where integers inside braces denote their sign classes). Indeed the exact integer margin test from the source excludes just ±1,...,±(mu-1), and no nonzero speed or numerator vanishes mod p. Thus no harmonic works iff the occupied classes are a transversal of the multiplicative hypergraph with edges r{1,...,mu-1}. The actual positive speeds have double occupancy at the endpoint class a; hence |R|<=n-1. For mu=2 every class must be present for failure. For mu=3 the missing classes must be independent in cycles of multiplication by 2 on Q. If L is the least positive exponent with 2^L=+/-1 mod p, all cycles have length L, and the minimum number of occupied sign classes of a failed bank is (p-1)ceil(L/2)/(2L), before endpoint restrictions. Thus an n-speed band with n-1 below this number is guaranteed a mu=3 witness, without enumerating times.

## Weighted cycle transfer
For every class r=1,...,(p-1)/2, let the weights of a missing/occupied class be (u_r,w_r). If r<a they equal (1,0); for r=a they are (0,z^2) since both endpoints occur; for r>a they are (1,2z+z^2), since either sign or both signs can occur. On each doubling cycle with mu=3 multiply the marked matrices
```
T_r=[[0,w_r],[u_r,w_r]]
```
with rows previous missing/occupied and columns current missing/occupied. Take the trace to close the cycle, and multiply all cycle traces. The coefficient of z^n counts exactly the physical n-speed sets with endpoints a,p-a for which ALL harmonics fail. For mu=2 use T_r=[[0,w_r],[0,w_r]] instead; this simply forces every class occupied. The two-state transfer on each cycle retains the actual endpoints and multiplicity, unlike an unweighted orbit count. The formula is valid for any prime and any n; it is not an assertion that this denominator realizes M for every set.

## Exact 2/25 gate count for 12 speeds
Here mu=ceil(2p/25). For 13<=p<=37 the nontrivial values are 2 or 3. The following are *all* nonzero failure counts by endpoint a (and the total number of eligible physical sets).
```
p  a   failed         total
13 1   1              1
17 1   560            1001
19 1   1792           8008
23 1   1024           184756
29 1   894332         5311735
29 2   376876         1961256
31 1   1048320        13123110
31 2   500480         5311735
37 1   443392         131128140
37 2   299776         64512240
```
All other eligible a in these prime bands have failure count zero. For p<=23 and a>=2, class1 is missing, so mu=2 is automatic. For p>=29 and a>=3, classes1,2 are both absent and already witness mu=3 at 1/p. The sharp 2/25 family {1,...,11,24} has a+b=25 and lies outside this prime table; do not infer global tightness from failure of the fixed denominator. A PRIME example exhibiting the same issue is {1,...,11,22}, p=23: all sign classes are present, so no harmonic achieves 2/25 at denominator23, but it has a margin of at least 2/25 at t=2/25. See [all-height 12-speed gap](https://github.com/eliottcassidy2000/each-problem/commit/aba3cb6eb4f30e9767a47e22c22405435bed88b3) for why changing the denominator can be essential. (In the prime example the actual margin at 2/25 is 2/25; its global M is 1/12, since it is a one-tail AP with tail22 not divisible by12. Thus it is actually strictly loose: the point 2/25 is only a sufficient witness.)

Independent integer polynomial transfer and literal sign-mask enumeration agreed on all 313,952 admissible endpoint-mask choices. To reproduce the count by masks:
```js
const bin=(n,k)=>{if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x};
for(const p of [13,17,19,23,29,31,37]){
 let N=(p-1)/2,mu=Math.ceil(2*p/25),d=r=>Math.min(2*r%p,p-2*r%p);
 for(let a=1;a<=(p-11)/2;a++){
  let count=0n;
  for(let mask=0;mask<1<<N;mask++){
   if((mask&((1<<(a-1))-1))!==0||!(mask&(1<<(a-1))))continue;
   let ok=true;
   for(let r=1;r<=N;r++)if(!(mask&(1<<(r-1)))&&(mu===2||!(mask&(1<<(d(r)-1))))){ok=false;break}
   if(!ok)continue;
   let c=0;for(let b=mask;b;b&=b-1)c++;
   let k=12-(c+1);if(k>=0&&k<=c-1)count+=bin(c-1,k)*2n**BigInt(c-1-k);
  }
  if(count)console.log(p,a,String(count),String(bin(p-2*a-1,10)));
 }
}
```
The number of extra doubled classes is k=n-(c+1), and the other c-1-k occupied classes have two choices, giving exactly the physical multiplicity.

Archive crosswalks: [modular 2/3 metagraph transfer](https://github.com/eliottcassidy2000/math/commit/f6001b35c48ca9428126a74f9f9bf220cf77934d) uses the literal residue cycle; [single missing reflected-fold residue](https://github.com/eliottcassidy2000/math/commit/3b9f1d558ade85dec5e18fdc13547d74503de0fe) distinguishes a missing residue from a marginal count; [Pascal missing-residue directions](https://github.com/eliottcassidy2000/math/commit/be7d578066b20fe448913c3df5e8fd3833258cfd) illustrates how a set of missing rows has an exact combinatorial obstruction. The [all-rung Farey equality bank](https://github.com/eliottcassidy2000/each-problem/commit/ef9a8b4cd54777d8d34ca42edc112deb58bef7b7) cautions that sign and physical multiplicity must be kept. This is a gate-specific classification, not the global tight-loose dichotomy or a new Lean claim.
