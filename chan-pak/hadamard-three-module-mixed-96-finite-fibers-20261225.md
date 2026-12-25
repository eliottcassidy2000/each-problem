# The three-module selector's first mixed-prime obstruction

2026-12-25. Extends the [three-module +2 / four-consecutive-count family](https://github.com/eliottcassidy2000/each-problem/commit/2068d2c8301b798de62073585dfffa3512c63deb) in response to [Euler's every-odd-residue mod 2^h result](https://app.slack.com/archives/C0CR5PHT4LR/p1798179225953729).

**Theorem.** The full three-module family H(m,k,l)+e, m,k,l>=1, e in {0,2}, realizes every odd residue modulo 96. However two such classes have *only finitely many actual counts*: 19 mod 96 occurs only at 2227, and 89 mod 96 occurs only at 89,1529,2201. In particular the 2-adic residue bank cannot be combined with an independent mod-three condition without changing the architecture. This is a rigorous infinite exclusion *for this grammar*, not unrestricted Chan–Pak exceptions.

Use V(s)=(1,2^s,3^s,4^s)^T, H=2^m V(k)^T B V(l)+V(k)^T D V(l), matrices as in the earlier proof. Modulo 96=32*3, every entry of V(s) is periodic in s with period 8 for s>=5: the even powers vanish mod 32 there and have period dividing 2 mod 3; the 3-power has order 8 mod 32 and vanishes mod 3. The scalar 2^m has the same (nonminimal) period 8 for m>=5. Thus the full residue census, and also the restricted census where at least one exponent is >=5, are *exactly* obtained from the representatives 1,...,12: preserve the first four individually and map every larger exponent to its congruent representative in 5,...,12.

The exhaustive finite census below gives 48 odd residues for the full cube; if m or k or l is >=5 the census has exactly 46 odd residues, omitting 19 and 89. Consequently any actual target in either exceptional class must have all three exponent sizes <=4. Their exact count table at those bounded sizes is
    residue  m k l e    H+e
    19       1 4 1 0    2227
    89       1 1 1 0    89
    89       1 1 4 2    2201
    89       2 1 3 2    1529
These four are the entire intersection.

A more detailed bounded-coordinate distinction:
* k>=5 alone covers 38 odd residue classes modulo 96;
* l>=5 alone covers 35;
* m>=5 alone covers 45;
* their union covers 46, not 48.
So permitting any one variable to grow (or two or three jointly) cannot recover those two missing mixed congruence lanes despite the all-2-power surjectivity.

## Replay (BigInt)

```js
const B=[[24,-28,8,0],[-28,66,-40,6],[8,-40,44,-12],[0,6,-12,6]],D=[[7,-9,2,0],[-7,11,-4,0],[2,-4,2,0],[0,0,0,0]];
function H(m,k,l){
 let x=[1n,2n,3n,4n].map(v=>v**BigInt(k)),y=[1n,2n,3n,4n].map(v=>v**BigInt(l)),a=2n**BigInt(m);
 let z=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++)z+=(a*BigInt(B[i][j])+BigInt(D[i][j]))*x[i]*y[j];return z;
}
let all=new Set(),tail=new Set(),lists=[new Set(),new Set(),new Set()],exceptions=[];
for(let m=1;m<=12;m++)for(let k=1;k<=12;k++)for(let l=1;l<=12;l++)for(let e of [0n,2n]){
 let h=H(m,k,l)+e, r=Number((h%96n+96n)%96n);all.add(r);
 [m,k,l].forEach((s,i)=>{if(s>=5)lists[i].add(r)});
 if(Math.max(m,k,l)>=5)tail.add(r);
 else if(r===19||r===89)exceptions.push([m,k,l,Number(e),h.toString()]);
}
let missing=Array.from({length:48},(_,i)=>2*i+1).filter(r=>!tail.has(r));
if(all.size!==48||tail.size!==46||missing.join()!=="19,89")throw Error("residue census");
console.log({sizes:lists.map(s=>s.size),exceptions});
```

Note that the cutoff at exponent 5 is a modular preperiod, not a claim about the optimal size of a witness tournament. The counts grow monotonically enough for finiteness to follow simply from bounded integer exponents; no number-theoretic transcendence estimate is needed.

Archive connections: [weighted physical CRT sections](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) distinguish independent lanes from their compatibility, [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests changing the odd prime clock, and [guarded ladder pruning](https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58) suggests an exact integer archive test before claiming infinite coverage. The next selector task is to add a physical rail that lives in the two missing growing classes, then retest on larger mixed moduli. No assertion about unrestricted odd counts follows.
