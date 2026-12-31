# Exact composite antipodal-grid obstruction and sharp minimal blocking bank (S553)

Source [oracle:2026-06-01:S553](https://github.com/eliottcassidy2000/math/commit/25f5306d753b793daa6d5ebcb818a562a4433b9e). The actual Link 1 uses inverses of all nonzero residues modulo M=2n-1. This step is valid only for unit pairs. For composite M the proper-divisor denominators give a different exact residual.

## Grid theorem

Let M>=3 be odd and h=2/M. Let V be a nonempty positive integer speed bank. Count all t=a/M modulo 1, not only reduced numerator units, with ||vt||>=h for every v in V. For odd M every proper divisor d<M has d<=M/3; if t has reduced denominator d, any nonzero residue is at distance at least 1/d>2/M, so such times are safe iff d divides NONE of the speeds. At full denominator M, a unit numerator a rejects exactly speeds congruent to 0 or ±a^(-1). Write U(V) for the number of distinct antipodal UNIT pairs occupied by V mod M. Then the total number of safe grid times is exactly

    sum_{d|M, d<M, forall v d does not divide v} phi(d)
      + 1_{forall v M does not divide v} [phi(M)-2U(V)].

The d=1 term is automatically zero. This holds for every speed bank, including repeated residues and composite modulus. Proof: partition the grid by reduced denominator and use the preceding unit argument. It yields exact witnesses with numerator 1 for each good proper denominator, and inverse of a missing UNIT pair at full denominator. A zero-residue speed blocks every denominator on the grid, regardless of how many other pairs are missing.

## Sharp minimum nonzero-residue obstruction

Assume M does not divide any speed, and ask for the smallest number of marked speeds that block ALL M grid times at margin 2/M.

- If M is prime the minimum is (M-1)/2, one speed from every antipodal pair.
- If M is composite the minimum is phi(M)/2 + omega(M), where omega counts distinct prime divisors.

Indeed full-denominator failure requires occupying every antipodal unit pair. Proper-denominator failure is equivalent to having some speed divisible by each maximal proper divisor M/p for each distinct prime p|M: every smaller proper divisor divides one of those maximal ones. For composite M each M/p>1, so these additional witnesses are nonunits. One nonzero residue cannot witness two distinct maximal proper divisors, because their lcm is M. Thus at least omega(M) additional speeds are needed; choose the actual distinct speeds M/p together with one representative of every unit pair. This attains the lower bound.

For M=15 (n=8), the seven-speed bank (1,2,4,5,7,10,12) has no zero residue, misses the nonunit antipodal pair {6,9}, yet has NO safe time on the 15-grid. Unit pairs are all occupied; 5 and 12 block the two maximal proper divisors. Thus missing an arbitrary pair does not certify a witness at this composite modulus. This is not a counterexample to the actual spectral gap; other denominators may clear it.

Nor does a residue transversal reduce the infinite configurations to its least positive representatives for the real maximum. For any fixed odd M, the canonical AP residues 1,...,(M-1)/2 can be represented by distinct odd speeds, using v_i=i for odd i and i+M for even i. They contain speed 1 and hence are primitive; all are at distance 1/2 at t=1/2, whereas the canonical AP has the much lower maximum 1/n. The grid data are identical. Extra monotonicity would be needed to reduce the general conjecture to finitely many canonical representatives.

## Exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let M of [5,7,9,15,21,25,27]){
 let phi=d=>Array.from({length:d},(_,k)=>k).filter(k=>gcd(k,d)===1).length;
 // Exhaust all residue subsets for M<=15, and 2000 structured masks otherwise.
 let lim=M<=15?2**(M-1):2000;
 for(let mask=1;mask<lim;mask++){
   let v=[];
   if(M<=15){for(let i=1;i<M;i++)if(mask&(1<<(i-1)))v.push(i)}
   else {for(let i=1;i<M;i++)if((i*i*mask+i*83+mask*17)%101<35)v.push(i)}
   if(!v.length)continue;
   let expected=0;
   for(let d=1;d<M;d++)if(M%d===0&&v.every(x=>x%d!==0))expected+=phi(d);
   let U=new Set(v.filter(x=>gcd(x,M)===1).map(x=>Math.min(x,M-x))).size;
   expected+=phi(M)-2*U;
   let actual=0;
   for(let a=0;a<M;a++)if(v.every(x=>{let z=x*a%M;return Math.min(z,M-z)>=2}))actual++;
   if(expected!==actual)throw Error("grid");
 }
}
```

Archive lenses: [prime-channel gauge erases quadratic residue](https://github.com/eliottcassidy2000/each-problem/commit/61da1b861dfef17099580b8daf380062c36f7bbc), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The peer's [repeated signed clock separation](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) similarly requires the order of a named difference, rather than treating all nonzero residues as generators. This exact modular obstruction corrects the claimed finite transversal reduction but leaves the unrestricted spectral gap and LRC open.
