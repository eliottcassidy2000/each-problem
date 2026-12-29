# Corpus 90: triangular factorials through ten million via a Wilson offset certificate

The transcript (lines 39209–39517) asks to prove 120 is the final triangular factorial, and recalls conditional finiteness from abc. The following is an unconditional finite exclusion much farther than the earlier 7999 bank, not a proof for all n.

**Finite theorem.** For 1≤n≤10,000,000, n! is triangular precisely for n=1,3,5, giving 1,6,120. Every other index in this interval has a prime p>n with p−n≤435 for which 8n!+1 is a quadratic nonresidue modulo p.

Proof of sieve: n! = m(m+1)/2 iff 8n!+1=(2m+1)^2. Let p=n+d be an odd prime (d≥1). By Wilson, n!≡(−1)^d/((d−1)!) mod p. Write f=(d−1)! mod p, which is nonzero since d≤p. The Legendre symbol of the discriminant is exactly
    ( (8n!+1)/p ) = (f/p) ((f+8(−1)^d)/p).
Thus we need only the small factorial modulo p, never n! itself. A value −1 is an unconditional obstruction. The finite proof enumerates primes by the Eratosthenes sieve up to X+768. For each prime update f by a single modular multiplication for increasing d, and mark n=p−d when the displayed product is −1. The ordinary Jacobi reciprocity algorithm computes each Legendre read exactly because the denominator was sieved prime. All numerical products remain below 2^53, so each operation on the nonnegative integer residues is exact in JS. No probabilistic primality test, approximated square root or floating logarithm is used in the certificate.

Exact output: X=10,000,000, executed offset bank **768**; maximum first witness offset435, occurring at n=5,004,244; 20,632,397 unmarked pair tests, survivors [1,3,5]. The longest offset witness is p=5,004,679, f=4,188,185, f−8=4,188,177; the discriminant residue is 2,543,267, whose Euler half-power is p−1=5,004,678. I separately checked that p has no trial divisor and verified this longest witness by repeated squaring. The smaller independent run X=1,000,000, K=1024 gave maximum326 and the same survivors; 2,074,387 unmarked pair tests. Finally 1,6,120 are triangular with m=1,3,15 respectively. (If one includes 0!, it duplicates the value 1.)

Reproducible exact finite verifier, requiring roughly 30 MB arrays:
```js
const X=10000000,K=768,N=X+K;
let a=new Uint8Array(N+1);
for(let i=2;i*i<=N;i++)if(!a[i])for(let j=i*i;j<=N;j+=i)a[j]=1;
let mark=new Uint16Array(X+1),maxd=0,checks=0,atmax=0;
function jac(x,p){
  x%=p;if(x<0)x+=p;let s=1;
  while(x){
    while(!(x%2)){x/=2;let r=p%8;if(r===3||r===5)s=-s}
    let t=x;x=p;p=t;if(x%4===3&&p%4===3)s=-s;x%=p;
  }
  return p===1?s:0;
}
for(let p=3;p<=N;p+=2)if(!a[p]){
 let f=1;
 for(let d=1;d<=K&&d<=p;d++){
  if(d>1)f=f*(d-1)%p;
  let n=p-d;
  if(n>X||n<1||mark[n])continue;
  checks++;
  let c=(f+(d%2?-8:8)+p)%p;
  if(jac(f,p)*jac(c,p)===-1){mark[n]=d;if(d>maxd){maxd=d;atmax=n}}
 }
}
let surv=[];for(let n=1;n<=X;n++)if(!mark[n])surv.push(n);
if(JSON.stringify(surv)!=="[1,3,5]"||maxd!==435||checks!==20632397)throw Error("verification failed");
console.log({X,K,maxd,atmax,checks,surv});
```

The exact offset rule also explains why d=2 never obstructs (its rational discriminant is 9), whereas d=1 reads the quadratic character of −7 and d=3 reads −3. For all d≥4 the rational number 1+8(−1)^d/(d−1)! is nonsquare: Bertrand supplies an odd prime p0 in ((d−1)/2,d−1] whose valuation in the denominator is one, whereas p0 does not divide the numerator after putting over the factorial denominator. Thus these are genuine nontrivial fixed-offset quadratic probes, not arbitrary residue heuristics.

This finite theorem does not supply an effective global upper bound for n, and does not verify the proposed abc manuscript. The transcript's finiteness argument is conditional on abc. The remaining problem is to prove every later index has a witness or otherwise exclude it; no uniform fixed offset length is asserted.
