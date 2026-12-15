# A unit dyadic apex and its even alias with half-gaps 2n+O(1)

Fix a finite moment cutoff m≥1 and an odd pointwise modulus M. For every sufficiently large dyadic depth n there are two length-(n+1) positive half-gap tapes a,b with:

* equal indexed moments of degrees 0,…,m−1, and pointwise agreement mod M;
* a **common omitted residue at every prime** for their two offset tuples;
* exact apex 1 for a and even apex for b;
* every half-gap at most 2n+3+K, with K depending on m,M, **not on n**.

This combines the unit apex in the [growing-wheel construction](https://github.com/eliottcassidy2000/each-problem/blob/46c8458d4912af9bf5c08f5f94ef8ea33a79f7b0/gilbreath/moment-matched-admissible-gap-tapes-dyadic-apex.md) with the common omitted residues in the [square-offset construction](https://github.com/eliottcassidy2000/each-problem/blob/ccdfbaff7ff2531b0fb6ec5fe8f7e79ad853d553/gilbreath/square-offset-moment-matched-dyadic-apex-linear-gaps.md). The second tape need not consist of squares. What matters is that it changes only m offsets.

## A missing square gives the unit apex

Use offset 0 followed by twice the squares of 2,3,…,n+2. This skips the square at 1. The half-gaps are a₀=4 and aᵢ=2i+3 for 1≤i≤n. The first absolute-difference row begins (1,2,2,…), and the second is (1,0,0,…). Every later apex remains exactly 1.

## Edit only m offsets, not the whole wheel

Let L be the least common multiple of M and the odd primes ≤2m+1, and take K=L binom(m,floor(m/2)). Use
```
Σᵢ (bᵢ−aᵢ) zⁱ = L z^(n−m)(z−1)^m.
```
The m-th order zero at 1 gives the claimed moment identities; the difference at order m is exactly L m!. The pointwise modular claim is immediate. Since the changed gaps are at the end and at most K in absolute change, they stay positive once 2(n−m)+3>K, with n>m. Their upper bound is 2n+3+K.

Since the changes sum to zero, their cumulative sums alter only the m offsets at indices n−m+1,…,n. For odd p≤2m+1 the two offset tuples are equal modulo p and lie in the twice-square image. For odd p>2m+1 the original tuple misses at least (p−1)/2>m classes, so m edits cannot fill every class missed by the original. Thus both tuples miss a common class there too. At p=2 both are even. This argument uses a wheel that depends only on the finite observation budget, not the depth.

Finally modulo 2, the absolute-difference operator is I+S. For dyadic n the apex is the sum of the first and last entries mod 2. The first entry is unchanged and the last increases by odd L, so the b apex is even.

This is a genuine limitation of moment-plus-wheel observers on **admissible synthetic tapes**. It does not make the offsets simultaneous or consecutive actual primes, does not give a Cramér bound for prime gaps, and is not the wall anchored at 2.

## Replay

The replay checks literal integer apices, the entire union of residues for every relevant prime, and all finite moment constraints. At m=4, M=9 and its first test depth n=1024, the two apices are 1 and 282.

```js
const isPrime=p=>p>=2&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,j)=>j+2).some(d=>p%d===0);
const C=(m,j)=>{let c=1;for(let i=1;i<=j;i++)c=c*(m-i+1)/i;return c};
const diff=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
function check(m,M){
 let L=M;for(let p=3;p<=2*m+1;p+=2)if(isPrime(p)&&L%p)L*=p;
 const Cmax=L*C(m,Math.floor(m/2));
 let n=1;while(n<=m+Cmax/2)n*=2;
 n=Math.max(8,n);
 const a=Array.from({length:n+1},(_,i)=>i?2*i+3:4),b=a.slice();
 for(let j=0;j<=m;j++)b[n-m+j]+=L*((m-j)%2?-1:1)*C(m,j);
 if(b.some((x,i)=>x<=0||(x-a[i])%M||x>2*n+3+Cmax))throw Error("gap bound");
 for(let k=0;k<m;k++)if(b.reduce((z,x,i)=>z+BigInt(x-a[i])*BigInt(i)**BigInt(k),0n)!==0n)throw Error("moment");
 const off=x=>{let z=[0];for(const g of x)z.push(z.at(-1)+2*g);return z;};
 const U=off(a),V=off(b);
 if(U.filter((x,i)=>x!==V[i]).length!==m)throw Error("edited positions");
 for(let p=2;p<=n+2;p++)if(isPrime(p)&&new Set([...U,...V].map(x=>x%p)).size===p)throw Error("shared omission");
 let aa=a,bb=b;while(aa.length>1){aa=diff(aa);bb=diff(bb);}
 if(aa[0]!==1||bb[0]%2)throw Error("apex");
 return [m,M,n,Math.max(...b),bb[0]];
}
const out=[];
for(let m=1;m<=4;m++)for(const M of [1,3,5,9])out.push(check(m,M));

if(out.length!==16||String(out.at(-1))!=="4,9,1024,3937,282")throw Error("fixture");
```
