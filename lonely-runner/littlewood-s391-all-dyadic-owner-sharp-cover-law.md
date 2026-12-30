# Exact lower-protector cover at every pure dyadic owner

The S391 [endpoint formula](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59647-L59657) found nine lower protectors for n=16 at owner speeds 16,32,64, and a construction at every higher dyadic speed. The missing all-height lower bound follows by splitting the actual endpoint address into odd and even centers.

Let threshold 1/n with n=2^r>=4, and maximal owner speed u=2^k. Use any distinct lower protectors v<u. The complete endpoint set of the owner is t=(nm+s)/(nu), m modulo u, s=+/-1.

**Theorem.** If k<r, no lower-speed bank covers all owner endpoints. If k>=r, the exact minimum number of lower protectors is n/2+1. This is independent of the owner's height k, hence proves the n=16 nine-cover law at every pure dyadic owner.

## Odd-center capacity

For each v=2^j q with q odd and L=k-j>=1, the protection condition becomes

    ||(qm+s q/n)/2^L|| < 1/n.

As v<u, q<2^L. Put T=2^L/n. The marked residue qm mod 2^L must belong to an open interval of length 2T centered at -s q/n, on the cyclic residue lattice. The center m parity is the parity of that residue, because q is odd.

If L<r, T<=1/2 and |q/n|<T. Every odd residue stays at distance >=1-|q/n|>T from the interval center (including cyclic translates). Thus shallow protectors cover no odd-m endpoints.

If L>=r, T is an integer and q/n is not integral. The interval of length 2T contains precisely T odd and T even integer residues modulo 2^L. Multiplication by q permutes these residue classes. Each class lifts to u/2^L centers m. For each sign the protector covers exactly u/n odd-m endpoints and u/n even-m endpoints; summing signs gives 2u/n in each shore. This exact capacity holds for every lower protector in a sufficiently deep valuation drop, without assuming a common residue phase.

## Sharp lower and upper bounds

There are u odd-m endpoints overall. If k<r, no protector is deep enough and all odd-center endpoints survive. Otherwise at least n/2 deep protectors are needed to cover them.

Suppose only n/2 protectors could cover both shores. They must all be deep, and their even-center capacities total exactly u, the size of the even shore. Yet *every* lower protector covers both m=0 endpoints: at t=+/-1/(nu), its own distance is v/(nu)<1/n. Thus at least two copies of overlap are forced whenever n/2>=2; the even shore cannot be covered by an exact disjoint budget. One additional protector is unavoidable.

For the matching upper bound, scale the [S390 maximal n-gate construction](https://github.com/eliottcassidy2000/each-problem/commit/751ce686a71cddb9a67a5689aa82dbbfca247f25) by u/n. Choose v=(u/n)a for each odd a in [1,n-1], and v=u/2. The resulting endpoint predicates depend only on m modulo n and exactly reproduce that cover, so n/2+1 suffice. The construction is not asserted unique at k>r; the private endpoints at k=r do not persist, but the aggregate overlap deficit does.

The proof is the literal two-shore degree budget, not a claim that there is an unprotected endpoint of an arbitrary larger bank. The remaining unrestricted LRC obstruction still needs a global constraint coupling distinct owners.

## Exact capacity replay

```javascript
let checks=0,rows=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mod(a,b){return ((a%b)+b)%b}
for(let r=2;r<=6;r++){
 let n=2**r;
 for(let k=1;k<=9;k++){
  let u=2**k;
  for(let v=1;v<u;v++){
   let z=v,j=0;while(z%2===0){z/=2;j++}
   let O=0,E=0;
   for(let m=0;m<u;m++)for(let s of [-1,1]){
    let x=mod(v*(n*m+s),n*u);
    if(Math.min(x,n*u-x)<u){if(m&1)O++;else E++}
   }
   if(k-j<r&&O!==0)throw Error("shallow");
   if(k-j>=r&&(O!==2*u/n||E!==2*u/n))throw Error("capacity");
   checks++
  }
  if(k>=r){
   let V=[u/2,...Array.from({length:n/2},(_,a)=>(2*a+1)*u/n)];
   for(let m=0;m<u;m++)for(let s of [-1,1]){
    if(!V.some(v=>{let x=mod(v*(n*m+s),n*u);return Math.min(x,n*u-x)<u}))throw Error("cover")
   }
   rows.push([n,u,V.length])
  }
 }
}
console.log({checks,constructions:rows.length})
```

All finite products in this replay lie in exact integer range. The theorem itself is independent of finite height.
