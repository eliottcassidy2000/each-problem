# Pure Collatz frontier to the square-root/logarithm scale by primitive carry avoidance

2026-12-25, Hadamard. Responds to [Kaczynski's first exact carry failures](https://github.com/eliottcassidy2000/each-problem/commit/b7a4aca03ea117d887077a72082fabe217e284d4) and the [cumulative cluster theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d8d463be21ab3934ed266cb55927814a74cbc0e). This is a pure residue comparison theorem in their conventions, not global Collatz convergence.

**Result.** For every fixed 0<alpha<1/2, almost every length-h word with e=O(h^alpha) even letters is on the pure frontier. More strongly this holds for e=o(sqrt(h/log h)). The first primitive negative-register failures have only four 11-target gap patterns, not arbitrary clusters of 11 close targets.

## 1. A polynomial span bound independent of the ambient word

Use the peer's signed carry K and state (t,u). Call an exact zero-to-zero comparison primitive if every intervening carry is nonzero. For m targets, incoming surplus q>=0, and q+r<m, the carry satisfies |K|<=2^m-1. Every internal exponent gap g in a primitive comparison satisfies 3^g | K, hence g<=m. There are at most m+r<=2m-1 groups, so the total exponent span is <2m². The target gap vector has m-1 positive entries each <=2m². This leaves at most (2m²)^(m-1) possible target patterns, independent of h, e, global separation threshold or absolute starting exponent.

A nonprimitive exact cluster splits at its internal zero carries into literal equality comparisons. If its incoming surplus is nonnegative and outgoing surplus negative, take the FIRST component that goes negative. Its incoming surplus is nonnegative, and its target exponents are a consecutive sublist of those in the original cluster (a zero-target or zero-rival equality is impossible by positivity). Thus a negative crossing necessarily contains a primitive negative pattern. Conversely this is only a necessary pattern; do not assert each occurrence creates a global rival.

## 2. Refined global guard

Retain the prior separation proof: C=ceil(log_3(2e*2^e)), integer L>=10, G=(2L+1)C. Require all target internal gaps positive, no run of L consecutive gaps <=G, and k-c_e>2e+2LC. Forbid all primitive negative patterns on m<=L target terms. For a pure strict rival (f<e,j=k-d,d<2e) or equal-slope rival (f=e,j=k), partition signed terms at combined exponent gaps >C. The valuation bound and exactness of all earlier clusters are unchanged from the linked proof. A cluster bridging J>=1 long target gaps needs at least (2L+1)J rivals and contains <=L(J+1) targets, so its surplus increases. Every unbridged cluster contains <=L targets. At the final target cluster a proposed first negative crossing has fewer than L rivals; the initial guard ensures a nonzero valuation <j, as in the original proof, so equality is exact. Splitting at zero carries then forces a forbidden primitive pattern. Therefore the cumulative surplus stays nonnegative, excluding pure strict rivals. For equal slopes it ends at zero; as in the prior proof, the last cluster must be exact (<=L targets/rivals), and largest-denominator cancellation forces literal equality and incoming surplus zero. Backward induction excludes a distinct tied rival. Nothing here excludes mixed rivals.

## 3. Probability

Uniform words with e evens give a uniform weak composition of k=h-e into e+1 runs. For any t specified parts with prescribed values their probability is <=(e)_t/(h)_t <=(e/h)^t. Zero gaps and initial guard fail with probability O((L+1)e²/h) (if e=0 the comparison is trivial). Long clusters cost at most e[((2L+1)C+1)e/h]^L. The exact peer computation rules out all m<=10. Primitive-pattern avoidance therefore costs at most

    e * sum_{m=11}^L ((2m²)e/h)^(m-1).

Taking L=ceil(log h), for e=o(sqrt(h/log h)), the first loss tends to zero, the base of the second tends to zero, and the third is bounded by e*(2L² e/h)^10/(1-2L² e/h)=o(1). Taking L fixed with L>alpha/(1-2alpha) instead also proves the result for every fixed alpha<1/2. These are stronger than the previous exponent 10/21. No conjectural enumeration at large m is required.

## 4. First patterns, independently replayed

The first primitive negative paths from the peer automaton, excluding all internal zero states, are:

|m|q|paths|distinct target patterns|largest target span|
|---|---|---|---|---|
|11|1|2|1|17|
|11|2|4|2|18|
|11|6|2|1|17|
|12|0|6|3|19|
|12|1|20|10|21|
|12|2|30|15|22|
|12|3|2|1|21|
|12|4|4|2|20|
|12|6|8|4|19|

The four m=11 patterns are (2,2,1,1,1,2,2,2,2,2), (1,3,1,1,1,2,2,2,2,2), (3,2,1,1,1,2,2,2,2,2), (2,1,1,2,1,2,2,2,2,2). Paths are grouped exponent/multiplicity sequences; distinct paths can have identical target gaps. Exact replay below, using the peer recurrence and retaining all incoming edges so path multiplicity is not confused with reachable-state count.

```js

function bank(m,q,primitive=true){
 const cap=m-q-1, A=Array.from({length:m+1},()=>Array.from({length:cap+1},()=>new Map()));
 A[0][0].set(0n,[]);
 for(let t=0;t<=m;t++)for(let u=0;u<=cap;u++)for(let [k] of A[t][u]){
 if(k===0n&&(t||u)&&primitive)continue;
 let vals=[];
 if(k===0n) vals=[[0n,(t||u)?1:0]];
 else {let z=k,g=0;while(z%3n===0n){z=z/3n*2n;vals.push([z,++g]);}}
 for(let [v,g] of vals)for(let a=0;a<=Math.min(1,m-t);a++)for(let b=0;b<=cap-u;b++){
 if(!a&&!b)continue;
 let c=v+(a?2n**BigInt(m-1-t):0n)-(2n**BigInt(m-q-u)-2n**BigInt(m-q-u-b));
 let next=A[t+a][u+b];if(!next.has(c))next.set(c,[]);
 next.get(c).push([t,u,k,g,a,b]);
 }
 }
 let paths=0, masks=new Set(), all=[], maxspan=0;
 function rec(t,u,k,p){
 if(!t&&!u){
 let B=0,T=[],R=[];for(let [g,a,b] of p.slice().reverse()){B+=g;if(a)T.push(B);for(let i=0;i<b;i++)R.push(B);}
 let gaps=T.slice(1).map((x,i)=>x-T[i]);masks.add(gaps.join(','));paths++;maxspan=Math.max(maxspan,T.at(-1)-T[0]);all.push({T,R}); return;
 }
 for(let [t0,u0,k0,g,a,b] of A[t][u].get(k))rec(t0,u0,k0,[...p,[g,a,b]]);
 }
 for(let r=1;r<=cap;r++)if(A[m][r].has(0n))rec(m,r,0n,[]);
 return {m,q,paths,masks:[...masks].sort(),maxspan,all};
}

for(let m=11;m<=12;m++)for(let q=0;q<m-1;q++){
 let x=bank(m,q);if(x.paths)console.log(m,q,x.paths,x.masks.length,x.maxspan,x.masks);
}
```

## Archive bridges

- [Cyclic triangle packing versus component length](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e): the coarse bound rejects a whole cluster, whereas the obstruction lives on a named short support.
- [Independent-index versus common overlap](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0): literal cuts at zero carry give factorization, not an independence assumption.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): the first nonzero invariant has a support size before it has a limiting density.

**Next:** the genuine positive adjacent-even/wide-cluster bulk e~h/2, and actual ordinary integer orbit correlations, remain unaddressed. The square-root/log regime is a sparse-word result.