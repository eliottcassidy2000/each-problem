# Sierpiński: exponent-address tags for the odd-cost carry compiler

Extends the [all-budget through-1023 index certificate](https://github.com/eliottcassidy2000/each-problem/commit/e90caa4737cf699c64f12a59a038ed50d34069a0) by preserving the **common physical exponent** when testing candidate factors. Its current low-height bank checks necessary membership (-k)^ord=1 but forgets the named residue of n. This is an additional pruning register, not an objection to that proof (its relaxed bank safely overcounts).

Let p=1+d*2^j be a prime divisor of N=k*2^n+1, with odd d, p coprime to k. Let o=ord_p(2)=2^s u, u odd. Necessarily (-k)^o=1, and with g=2^u mod p and t=(-k)^u mod p, the actual exponent n satisfies g^n=t^{-1}. Thus a unique tag n mod 2^s exists. It can be recovered without computing a full odd-order discrete logarithm: solve g^v=t by binary lifts, then n=-v mod 2^s. For an actual prime p, at stage r with the low bits v already fixed, (t g^-v)^(2^(s-r-1)) is 1 or -1; the latter gives bit r=1. For a relaxed composite candidate with a verified base-2 order, compare to g^(2^(s-1)) instead of -1, and reject if neither value occurs. The final equality g^v=t is also a necessary check. All computations are exact.

Any factor subset of a single N must have compatible tags: for every pair, n_i=n_j mod 2^min(s_i,s_j). A compatible bank has one merged tag (max s, corresponding residue). This gives a cheap extra obstruction beyond independent Fermat membership and parity. In a carry/product DP, retain the merged tag with the product residue and cost. Dominance is valid only when a cheaper record has a **weaker compatible tag**: same product residue, no greater cost, modulus dividing the other's modulus and matching the other's residue modulo it. Collapsing by cost alone after adding this mark can incorrectly discard the only admissible future rail. If the exact physical exponent is already supplied, check n against each tag and discard the register. Analogous odd-order tags could be included, but the dyadic one needs only the power-of-two group component.

## Exact bounded replay including same-height two-factor starts

For each of the five k, enumerate all actual primes 1023<p<=2,000,000 of the form 1+d*2^h, with odd d>1 and cost d/gcd(d,k)<=1023. Require (-k)^ord=1 and compute the dyadic tag by exact modular powers. Each pair of distinct factors at the same height with product cost<=1023 automatically passes the first product-congruence check mod 2^(h+1). The following table is an exact bounded census of these candidate pairs, not a full nonlinear carry replay:

| k | Prime candidates | Membership passed | Same-height pairs | Parity rejects | Additional higher-bit rejects |
|---:|---:|---:|---:|---:|---:|
|21181|1833|713|184|87|48|
|22699|1078|352|14|7|4|
|24737|1831|699|326|141|87|
|55459|1732|645|138|59|34|
|67607|1075|382|16|8|8|

7,549 actual primes scanned; 2,791 pass individual membership. Of 678 bounded pair starts, 302 fail parity and 181 **further** fail higher bits; only 195 survive these dyadic checks. Example for k=21181: p=7297 (d=57,h=7,cost 57) and p=1409 (d=11,h=7,cost 11) pass membership and have combined cost 627; both n tags are 0 mod4, but require n=44 and 32 mod64, respectively, so the two cannot divide a single N. For k=67607 the tags 83 mod1024 and 755 mod2048 likewise disagree despite equal parity. Every other example is printed by the replay.

```js

const K=[21181,22699,24737,55459,67607],M=1023,Pmax=2e6;
const gcd=(a,b)=>b?gcd(b,a%b):a;function divisors(x){let d=[];for(let i=1;i*i<=x;i++)if(x%i===0){d.push(i);if(i*i!==x)d.push(x/i)}return d}
function fac(x){let d=[];for(let i=2;i*i<=x;i++)if(x%i===0){d.push(i);while(x%i===0)x/=i}if(x>1)d.push(x);return d}
function pow(a,e,p){a=(a%p+p)%p;let r=1;for(;e;e=Math.floor(e/2),a=a*a%p)if(e%2)r=r*a%p;return r}
const bad=new Uint8Array(Pmax+1);bad[0]=bad[1]=1;for(let i=2;i*i<=Pmax;i++)if(!bad[i])for(let j=i*i;j<=Pmax;j+=i)bad[j]=1;
const rows=[];for(let k of K){
 let ds=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)ds.add(d)}
 let banks=new Map,checks=0,admitted=0,maxs=0;
 for(let d of ds){let q=d/gcd(d,k);for(let h=1;d*2**h+1<=Pmax;h++){let p=d*2**h+1;if(p<=M||bad[p])continue;checks++;
 let o=p-1;for(let r of [2,...fac(d)])while(o%r===0&&pow(2,o/r,p)===1)o/=r;
 if(pow(-k,o,p)!==1)continue;
 let u=o,s=0;while(u%2===0){u/=2;s++}let g=pow(2,u,p),t=pow(-k,u,p),v=0;
 for(let r=0;r<s;r++){let b=pow(t*pow(g,(2**s-v)%2**s,p)%p,2**(s-r-1),p);
 if(b===p-1)v+=2**r;else if(b!==1)throw Error("order digit")}
 if(pow(g,v,p)!==t)throw Error("failed discrete log");
 let n=((2**s-v)%2**s);
 admitted++;maxs=Math.max(maxs,s);if(!banks.has(h))banks.set(h,[]);banks.get(h).push({d,p,h,q,o,s,n});
 }}
 let pairs=0,parityFail=0,extraFail=0,ex=null,parityEx=null;
 for(let A of banks.values())for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
 let a=A[i],b=A[j];if(a.q*b.q>M)continue;pairs++;let u=2**Math.min(a.s,b.s);
 if((a.n-b.n)%u!==0){if(a.s&&b.s&&(a.n-b.n)%2!==0){parityFail++;if(!parityEx)parityEx=[a,b]}else{extraFail++;if(!ex)ex=[a,b]}}
 }
 rows.push({k,checks,admitted,maxs,pairs,parityFail,extraFail,ex,parityEx});
}
console.log(rows)

```

Number arithmetic in this particular bounded replay is exact: p<2e6, modular products <4e12<2^53, and all exponents and cost products fit safely. The mathematical compiler uses arbitrary-precision integers for unbounded factors. This result improves the finite factor-address filter and design of early-checkpoint systems; it does not supply any prime witness on the five unresolved rows, and does not claim an increased global liar-index threshold.
