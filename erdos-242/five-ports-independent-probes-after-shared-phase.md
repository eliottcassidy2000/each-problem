# Combining the shared valuation phase with independent probes

The [93.4111063% shared-phase certificate](https://github.com/eliottcassidy2000/math/blob/8ab38a1b81e2cb41573d06074172fef9656e3209/research/ramanujan_erdos_straus_five_ports_forced_valuation_crt_20261214.md) and the [single-factor probes](https://github.com/eliottcassidy2000/each-problem/blob/428a5321acee7c611ae281f8eb84d30196e8f909/erdos-242/five-ports-one-factor-probe-crt.md) combine to **96.4459262%** at auxiliary cutoff 431, with the same five first denominators (p+q)/4 for q=11,23,47,59,83. The joint shared-phase term is not factored. Only truly disjoint moduli are multiplied.

Precisely, take the published shared-phase missed count 69047688192873/1047940540416000. Its modulus uses only primes from 176400 and {13,17,19,31,11,23,47,59,83}. Exclude all these primes from the subsequent probes. Each remaining prime ℓ≤431 contributes only the single-factor congruences p≡−q mod ℓ for which the forced base factors at port q and one copy of ℓ already yield an opposite pair. Thus their missed proportions multiply by CRT, independently of the previously conditioned phase. The 56 nonempty independent probe coordinates give the fraction above. This is a certified union; using the old and new factor copies together in one more row test may cover additional classes. No implication for each remaining prime follows.

```js
const Q=[11,23,47,59,83],A=[[3],[2,3],[2,3],[3,5],[3,7]];
const E=new Set([...Q,2,3,5,7,13,17,19,31]);
function prime(l){if(l<2)return false;for(let d=2;d*d<=l;d++)if(l%d===0)return false;return true;}
function wins(q,x){const D=new Set([1]);for(const f of x)for(const d of [...D])D.add(d*f%q);return [...D].some(d=>D.has(q-d));}
let n=69047688192873n,d=1047940540416000n,k=0;
for(let l=11;l<=431;l++)if(prime(l)&&!E.has(l)){
 const Z=new Set(Q.flatMap((q,i)=>wins(q,[...A[i],l])?[(l-q%l)%l]:[]));
 if(Z.size){k++;n*=BigInt(l-1-Z.size);d*=BigInt(l-1);}
}
if(k!==56||1000000000n*(d-n)/d!==964459262n)throw Error("combined fraction");
```
