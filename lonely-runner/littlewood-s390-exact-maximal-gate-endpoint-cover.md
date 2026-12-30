# Exact lower-speed protection of all endpoints of the maximal speed n

[S390](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59658-L59669) computed that a maximal speed 16 requires exactly nine lower residues to protect its 32 endpoints. We derive the exact answer for every n>=3 and every lower-speed subset, with all optimal protectors classified.

At threshold 1/n, consider a runner of speed n, and a nonempty set U of lower speeds in {1,...,n-1}. Its 2n endpoints are

    t_(j,s)=(nj+s)/n² mod 1, j=0,...,n-1, s=+/-1.

Runner u<n strictly protects this endpoint iff ||u t_(j,s)||<1/n. The exact condition is that uj=0 mod n, OR uj=-s mod n. Indeed multiply the residue by n²: the displacement su has |su|<n, so only the phases with original residue 0,1,-1 mod n can enter the forbidden interval. Residue 0 always enters; residue -s enters strictly; the other adjacent residue moves outside. All other phases stay outside. In particular the conditions for the two signs are distinct except at residue zero.

## Exact uncovered count

At j=0 both endpoints are protected by any nonempty U. At a unit j mod n, the unique lower protector for sign s is u=-s/j mod n. Thus each missing unit u causes exactly two unprotected endpoints, and no other speed can repair them. At nonzero nonunit j, the congruence uj=-s is impossible; the two endpoints are protected precisely when U contains a multiple of n/gcd(j,n).

Consequently the exact number of unprotected endpoints is

    2 * #{units u modulo n absent from U}
    + 2 sum_{g|n, 1<g<n} phi(n/g) * 1[U contains no multiple of n/g].

This is a weighted divisor-sieve reading of actual named endpoints, not an independence approximation. It separates the sign-adaptive unit owners from the common protector on nonunit rows.

## Optimal protection and uniqueness at dyadic n

All units must occur. At composite n, for each prime p dividing n, some u in {n/p,2n/p,...,(p-1)n/p} must occur, by the row gcd(j,n)=p. These families are disjoint and contain no units: their intersection for distinct p,q would require u divisible by lcm(n/p,n/q)=n. Every such choice sufficiently protects every nonunit j, because select a prime p dividing gcd(j,n). Thus the minimum number of lower protectors is exactly

    phi(n)+omega(n)   if n composite,
    phi(n)            if n prime.

For composite n every minimum is the complete unit set plus exactly one member of the displayed family for each p|n. There are exactly product_(p|n)(p-1) optimal subsets. For prime n the unit set alone is forced and sufficient.

In particular n=2^r>=4 has a unique optimum: all n/2 odd speeds plus n/2. At n=16 the nine are {1,3,5,7,8,9,11,13,15}. The lower set can be arbitrarily enlarged without altering necessity. This proves S390's local maximum-gate claim and its general analogue. It does not say that all other endpoints or the open gaps are protected; even a complete local maximum-speed cover can coexist with a positive gap elsewhere.

## Independent exact audit

```javascript
let checks=0,rows=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
for(let n=3;n<=18;n++){
 let best=Infinity,count=0,expectedCount=1,phi=0,w=0;
 for(let p=2;p<=n;p++)if(n%p===0&&prime(p)&&p<n){w++;expectedCount*=p-1}
 for(let a=1;a<n;a++)phi+=gcd(a,n)===1;
 let masks=[];
 for(let v=1;v<n;v++){let x=0n;for(let j=0;j<n;j++)for(let s of [-1,1]){
   let z=((v*(n*j+s))%(n*n)+n*n)%(n*n);
   if(Math.min(z,n*n-z)<n)x|=1n<<BigInt(2*j+(s===1))
 }masks.push(x)}
 let full=(1n<<BigInt(2*n))-1n;
 for(let S=1;S<1<<(n-1);S++){
   let x=0n,ct=0;for(let i=0;i<n-1;i++)if(S>>i&1){x|=masks[i];ct++}
   let unc=0;for(let j=0;j<2*n;j++)if(!(x>>BigInt(j)&1n))unc++;
   let pred=0;for(let a=1;a<n;a++)if(gcd(a,n)===1&&!(S>>(a-1)&1))pred+=2;
   for(let j=1;j<n;j++)if(gcd(j,n)>1){
     let d=n/gcd(j,n),ok=false;for(let u=d;u<n;u+=d)if(S>>(u-1)&1){ok=true;break}
     if(!ok)pred+=2
   }
   if(unc!==pred)throw Error([n,S,unc,pred]);
   if(x===full){if(ct<best){best=ct;count=1}else if(ct===best)count++}checks++
 }
 if(best!==phi+w||count!==expectedCount)throw Error([n,best,count,phi+w,expectedCount]);
 if([6,12,14,15,16,18].includes(n))rows.push([n,best,count])
}console.log({checks,rows})
```

262,124 exact lower-speed subsets through n=18. Minimum and multiplicity at n=6,12,14,15,16,18 are (4,2),(6,2),(8,6),(10,8),(9,1),(8,2). The formula uses the actual speed n, not a general arbitrary maximal speed or a proof of LRC16.
