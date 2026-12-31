# Sharp mark-free primitive CRT reconstruction below q AP masks

Companion to [Transfer 1015](https://github.com/eliottcassidy2000/each-problem/commit/f225c117aa9eb7900befae94da8943bbd1cac708), [two/three-digit decoder](https://github.com/eliottcassidy2000/each-problem/commit/a138d042c0b2a3b299f1fa739e303a52243a45d2), and [Ramanujan's row/column audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798717105061429). His column observation gives a more general exact primitive tracer.

## Theorem (no cover or flat-row hypothesis)

Let p,q be distinct primes, and let D be the incidence sum of t unit-step APs of length q in Z/(pq), with multiplicity allowed. The number t and any fixed additive guard G are known. In CRT coordinates (h,r) mod (q,p), the single marked algebraic number
```
theta = sum_(h,r) (D(h,r)+G(h,r)) zeta_q^h zeta_p^r
```
determines the full incidence table D if t<q. No source, flat row, covering condition, row sparsity or primitive-root assumption on p mod q is necessary. It does not necessarily determine the decomposition into APs.

Subtract the known G contribution. Put C_r=sum_h D(h,r). Every unit APq hits each h once, so row sum t and total qt. It hits each r either floor(q/p)=a or a+1 times, hence
```
ta <= C_r <= t(a+1).
```
Let x=zeta_q, y=zeta_p, theta now with G subtracted. The integer trace gives
```
T(h,r)=Tr_Q(zeta_pq)/Q(theta x^(-h) y^(-r))
      = sum_(h',r') D(h',r') (q*[h'=h]-1)(p*[r'=r]-1)
      = pq D(h,r) - p C_r.
```
Here the product is exactly the two prime Ramanujan sums; the two terms involving the row sum and total cancel. Thus W(h,r)=T(h,r)/p=qD(h,r)-C_r is an explicitly known integer. Its negative modulo q gives C_r modulo q from ANY h. The column interval has width t<q, hence contains at most one representative. It exists for actual incidence data. Recover that representative and then D(h,r)=(W(h,r)+C_r)/q. This is a finite algebraic inverse mapping. In particular the primitive projection alone cannot hide a constant-column shift even for noncovering AP banks.

For the actual 91-stalk subtract G before carrying out this procedure (or use the signed defect theta with the known sign and guard). With p=7, q=13, t=5, the AP column sums lie in [5,10]. For the full signed defect d=1-G-D, row sum zero, C_r lies in [3-G_r,8-G_r] where G_r is the guard column sum, so the same inverse applies directly to d. The full primitive coordinate determines the signed table without source or flat mark. Moreover, off the blocker sources d<=0 and G_r is either 3 or 4. Therefore off-source deficit is at worst -1 and ONLY on r=0,...,4 (the columns with G_r=4). Every off-source duplicate appears at most once in a column, by the column sum bound. This proves the one-source target injection and <=5 holes (<=4 if its source is in {0,...,4}) without enumerating physical covers.

## Sharp threshold

At exactly t=q, choose a unit AP A={0,1,...,q-1}. Sum its q translates A+ip for i=0,...,q-1. The translations sweep every h at each fixed r, so D is constant in h and each column value is the corresponding column count of A. Translate the whole bank by 1 and the column counts change: q is not divisible by p, so the longer columns are a proper nonempty subset. Both sums have primitive coordinate zero; the tables are different. This is a realized AP alias, not just an abstract array. For t>q pad both banks by the same additional masks. The guarantee t<q is therefore sharp for unrestricted AP multisets.

## Exact checks

Executed the following deterministic integer replay (the trace is evaluated by its exact Ramanujan identity, not floating-point roots):
```js
let z=1234567, checks=0;
function next(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return z%n}
for(let p of [3,5,7])for(let q of [3,5,7,11,13])if(p!==q){
 let N=p*q,units=Array.from({length:N},(_,i)=>i).filter(i=>i%p&&i%q);
 for(let k=0;k<100;k++){
  let t=next(q),D=Array(N).fill(0);
  for(let i=0;i<t;i++){
   let a=next(N),b=units[next(units.length)];
   for(let j=0;j<q;j++)D[(a+b*j)%N]++;
  }
  let C=Array(p).fill(0);
  for(let s=0;s<N;s++)C[s%p]+=D[s];
  for(let s=0;s<N;s++){
   let T=D.reduce((a,v,u)=>a+v*((s-u)%q===0?q-1:-1)*((s-u)%p===0?p-1:-1),0)
   let W=T/p,lo=t*Math.floor(q/p),c=lo+(((-W-lo)%q)+q)%q;
   if(W!==q*D[s]-C[s%p]||c!==C[s%p]||(W+c)/q!==D[s])throw Error();
   checks++;
  }
 }
}
console.log(checks) // 50200
```
Separate enumeration checked all 20,512 oriented unit APs for these prime pairs; the visit-count range was exactly one, and the sharp t=q alias was verified in each of the twelve pairs. The proof, unlike the replay, is all-order.

Three archive lenses:
- [Ramanujan Toeplitz census](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_census_toeplitz_ramanujan_kps.py) gives the exact modular unit trace.
- [unit-atom pair correlation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_atom_paircorrelation_ramanujan_opus_20260701.py) retains squared Fourier magnitudes; here the marked algebraic value, not its modulus, is the lossless carrier.
- [dihedral atom charts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/tournament_dihedral_atoms_klein.py) retain rotation and center labels; here actual cyclic translations realize the sharp missing mode.

This proves full-coordinate uniqueness independently of the atlas and exactly identifies the column threshold where it fails. It does not supply the smaller two/three-digit unmarked precision theorem without an atlas, the repeated-direction extraction, or a temporal owner-arrival transfer.
