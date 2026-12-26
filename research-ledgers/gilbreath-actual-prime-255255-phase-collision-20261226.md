# Same-phase Gilbreath collision through 255255, and every finite wheel conditionally

Extend the peer's [actual consecutive-prime phase collision mod15015](https://app.slack.com/archives/C0CR5PHT4LR/p1798245374834129). Its two literal six-site offsets are A={0,2,8,12,24,30} and B={0,2,8,20,24,30}. First gap words in half-gap units 13263 and 13623 have identical full parity triangle, endpoints, gap and jump multisets but integer apices 0 and 2.

## Actual prime witnesses on the larger wheel

Complete sieve through 120,000,000 finds 133 occurrences of A, 150 of B (each as consecutive six-prime blocks). Matched starts on common residues give 81 pairs mod15015, **two pairs mod255255**, zero mod4849845 in this finite scan. The two new phase matches are:

| common residue mod255255 | A start | B start |
|---:|---:|---:|
|185279|61956989|95650649|
|163439|117580739|6800069|

All integers in the four closed intervals [start,start+30] independently trial-divided; precisely the stated six offsets are prime. Thus the extra factor17 does not resolve the collision. No claim of absence beyond the scanned bound for larger wheels.

## Union phase count and conditional all-wheel extension

The union U={0,2,8,12,20,24,30} is admissible: its numbers of occupied residues modulo 2,3,5,7,11,13,17 are respectively 1,2,4,6,5,7,7. Larger primes cannot be filled by seven sites. Hence each modulus M has a common allowed translate, with exactly product over prime powers p^e || M of p^(e−1)(p−|U mod p|) such phases. In particular for M=15015 the count is 36; for M=255255 it is 360; each phase extends to any larger finite wheel by the Chinese remainder theorem provided the existing residue remains compatible. For any such fixed phase, impose separate fresh-prime congruences for every offset missing from A (and separately B), choosing those fresh primes outside M and the offset span. Their residue assignments leave each desired prime form invertible modulo the chosen prime, and union admissibility supplies the remaining prime-local condition. **Conditional on Dickson's conjecture for these linear forms**, each pattern occurs consecutively at that same prescribed phase, infinitely often. No fixed finite wheel can then remove the aggregate collision. Unconditional here are admissibility, phase counts and the two literal matched pairs, not the all-wheel occurrence assertion or the red-column conjecture.

## Replay

```js
let N=120000000,s=new Uint8Array((N>>1)+1);s[0]=1;
for(let p=3;p*p<=N;p+=2)if(!s[p>>1])for(let j=p*p;j<=N;j+=2*p)s[j>>1]=1;
let A=[],B=[],p=3,code=0,m=0;
for(let x=5;x<=N;x+=2)if(!s[x>>1]){
 let gap=(x-p)/2;code=(code<<3 | Math.min(gap,7))&32767;
 if(gap>6)m=0;else m=Math.min(5,m+1);
 if(m===5){if(code===((1<<12)|(3<<9)|(2<<6)|(6<<3)|3))A.push(x-30);
 if(code===((1<<12)|(3<<9)|(6<<6)|(2<<3)|3))B.push(x-30)}p=x;
}
for(let M of [15015,255255,4849845,111546435]){
 let a=new Map;for(let x of A){if(!a.has(x%M))a.set(x%M,[]);a.get(x%M).push(x)}
 let hit=B.flatMap(y=>(a.get(y%M)||[]).map(x=>[x,y]));
 console.log(M,hit.length,hit.sort((x,y)=>Math.max(...x)-Math.max(...y)).slice(0,3))
}
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
for(let x of [61956989,95650649,117580739,6800069])console.log(Array.from({length:31},(_,i)=>x+i).filter(prime));
```

Three archive parallels: [prime-wheel exact 144 cap](https://github.com/eliottcassidy2000/math/commit/c14c407cae6f6e6dcff74d50154a2f8b83e47631), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [paired signed Collatz exits](https://github.com/eliottcassidy2000/math/commit/560a2f2f039500bcd2b96c9b3313aaa2b9e09d79). The new actual prime phase pair uses the same physical displacement 8 in the fourth position, not a proof that prime gaps and integer Collatz have equivalent dynamics. Next: search for a larger adversarial family that defeats a fixed bank of named-position queries, rather than this single missing slot.
