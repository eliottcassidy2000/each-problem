# Erdős–Straus Type I: antipodal walks with finite edge budgets

For a prime p≡1 (mod 24), try a prime slice parameter ℓ≡3 (mod 4) and put N=(ℓp+1)/4. This is an exact graph formulation for a **particular Type I slice**, not a solution of [Erdős–Straus](https://arxiv.org/abs/1107.1010v6).

## The layered Cayley graph

Take the cycle of discrete logs of the units modulo ℓ. For every prime factor q of N, with multiplicity, add one layer whose exits are a stay, a step by log_g(q), or its negative. A path from 0 to the antipode (ℓ−1)/2 is exactly a certificate. The layers are essential; forgetting them and merely asking if the logs generate a subgroup can give a false positive.

To recover denominators, allocate positive steps to a and negative steps to b, cancel any gcd, and put t=N/(ab), m=(a+b)/ℓ. The path gives ℓ|a+b, and the positive denominators are

    x=a t m,   y=b t m,   z=pN.

Indeed 1/x+1/y=ℓ/N and 1/z=1/(pN), whose sum is 4/p. As a+b≤ab+1≤N+1<ℓp, m is smaller than p; all other factors of x and y divide N and are prime to p. Hence only z is divisible by p. Conversely, in a Type I solution with z=pN, write x=g a,y=g b with gcd(a,b)=1. Then g(4N−1)ab=pN(a+b), so ab|N since p is prime to ab and gcd(ab,a+b)=1. Since 4N−1=ℓp and gcd(ℓ,N)=1, this is exactly the antipodal test. The identity is a rechart of the known Type I parametrization. [Dahan's fixed shifts](https://arxiv.org/html/2608.24035v2#S4) work with (p+c)/4 as a denominator and should not be conflated with N here.

## Three exact small antipodes

- **ℓ=3.** Reach the antipode iff N has at least one prime factor ≡2 mod 3.
- **ℓ=7.** In this p-lane N=(7p+1)/4 is even, hence there is already a ±2 log-step (use generator 3); mixing it with a ±1 step reaches 3. A log-step 3 reaches 3 by itself. Thus reach the antipode iff N has a quadratic nonresidue prime factor modulo 7.
- **ℓ=11.** Use generator 2. Because p≡1 mod 24, N=66k+3 supplies at least one prime factor 3, a log-step of length ±2. A step of length 5 already wins, as does a ±3 step together with the available ±2. Otherwise the only possible odd steps are ±1. Given one such step, a ±4, a second ±2, or two further ±1 steps (with the obligatory ±2) win as well. The total log of N is 8, so the number of odd steps is even. Consequently the slice fails **exactly** if either all factors are quadratic residues, or N has exactly one factor in each of residues 2 and 6, exactly one factor 3, and every other factor is 1 mod 11 (all counts with multiplicity). In the exceptional case it has just two ±1 steps and one ±2 step and cannot reach 5. The opposite signs of the two odd factors are forced by the total exponent 8 and the lone factor 3 (which itself has log 8).

At p=241 and ℓ=11, N=663=3·13·17 is exceptional. The logs generate the whole cycle, but the antipode is not reachable with that inventory. At p=1489, ℓ=3 and 7 both fail and ℓ=11 gives (3276,420,6097455). On the 1,181 primes p≡1 (mod 24) up to 100,000, 148 missed all three slices, and 96 were reached only by ℓ=11. This is a finite test of this chart, not a count of conjecture exceptions.

**Next test.** Use the inventory graph to identify bounded witness families for further ℓ, then study which primes escape *all* these slice tests. A subgroup or an unmarked Cayley graph alone cannot justify such a covering theorem.

## Exact replay (JS)

```js
const P=new Uint8Array(100001).fill(1);P[0]=P[1]=0;
for(let p=2;p*p<P.length;p++)if(P[p])for(let n=p*p;n<P.length;n+=p)P[n]=0;
function mult(n){const f=[];for(let q=2;q*q<=n;q++)while(n%q===0){f.push(q);n/=q;}if(n>1)f.push(n);return f;}
function walk(p,d,g){
 const N=(d*p+1)/4, factors=mult(N), M=d-1,L=[];for(let u=1,i=0;i<M;i++,u=u*g%d)L[u]=i;
 let reach=new Map([[0,[1,1]]]),count=Array(M/2+1).fill(0);
 for(const f of factors){
  const e=L[f%d];count[Math.min(e,M-e)]++;
  const next=new Map(reach);
  for(const [j,[a,b]] of reach){
   next.set((j+e)%M,[a*f,b]);next.set((j+M-e)%M,[a,b*f]);
  }
  reach=next;
 }
 const ab=reach.get(M/2);
 // The walk may put different copies of a prime on both sides; cancel the gcd.
 function gcd(a,b){return b?gcd(b,a%b):a;}
 if(!ab)return {N,factors,count,success:false};
 let [a,b]=ab,W=gcd(a,b);a/=W;b/=W;
 const t=N/(a*b),m=(a+b)/d,x=BigInt(a*t*m),y=BigInt(b*t*m),z=BigInt(p*N);
 if(BigInt(p)*(x*y+x*z+y*z)!==4n*x*y*z||x%BigInt(p)===0n||y%BigInt(p)===0n)throw Error('witness');
 return {N,factors,count,success:true,witness:[Number(x),Number(y),Number(z)]};
}
const evals=Array(8).fill(0),first=Array(8).fill(0);let seen=0, sevenException, elevenDefect;
for(let p=25;p<P.length;p+=24)if(P[p]){
 seen++;const a=walk(p,3,2),b=walk(p,7,3),c=walk(p,11,2);
 const B=b.count[3]>0||b.count[1]>=3||(b.count[1]>=1&&b.count[2]>=1);
 const ant=[[0,0,1,2],[0,0,3,1],[0,0,5,0],[0,1,1,0],[1,0,0,1],[1,0,2,0],[1,2,0,0],[2,0,1,0],[3,1,0,0],[5,0,0,0]];
 const C=c.count[5]>0||ant.some(r=>r.every((v,i)=>v<=c.count[i+1]));
 if(a.success!==(a.count[1]>0)||B!==b.success||C!==c.success)throw Error('classification');
 if(!b.success&&b.count[1]>0&&!sevenException)sevenException={p,...b};
 if(!c.success&&(c.count[1]||c.count[3])&&!elevenDefect)elevenDefect={p,...c};
 const k=+a.success+2*+b.success+4*+c.success;evals[k]++;if(!first[k])first[k]={p,a,b,c};
}
console.log({seen,evals,first:first.map(x=>x?.p),sevenException,elevenDefect,only11:first[4]});
```