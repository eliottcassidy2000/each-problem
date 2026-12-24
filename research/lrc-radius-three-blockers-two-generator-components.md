# Radius-three residue blockers: two generators and an exact odd 3-primary formula

This answers the next-radius question in the [radius-two blocker note](https://github.com/eliottcassidy2000/each-problem/commit/34c73575252ceb67c243efca9ea9e0fcd4bdfc23). At threshold 1/14 and 43≤q≤56, the forbidden folded residues are precisely 0,1,2,3. We cover every nonzero folded numerator by choosing folded, nonzero speed residues, with repetitions never helping.

## Odd structural classification

For odd q coprime to 6, write G=(Z/qZ)^*/{±1} and H=<[2],[3]>≤G. On unit numerators a unit speed r covers exactly r^−1{1,[2],[3]}. These translates each stay in a single coset of H, and every translate occurs. If κ(H) is the minimum number of translates of that template that cover H, the unit contribution to the tariff is [G:H]κ(H). For composite q there is an additional ω(q) term, and for prime q no such term. Indeed, if a numerator is divisible by a prime ℓ|q, it cannot hit ±1,±2,±3 and a witness for numerator ℓ must be a multiple of q/ℓ. Distinct primes need distinct nonzero rows. Choosing q/ℓ for each prime covers all nonunits. This gives an exact two-generator component reduction, not the false assumption that every component always has a perfect three-point tiling.

For odd q divisible by 3, write q=3^e h, gcd(3,h)=1. In the indicated range the exact totals are
```
e=1:  β(q)=φ(h)/2 + (ω(h) if h composite, else 0);
e≥2: β(q)=φ(q/3)/2 + 1 + ω(h).
```
A unit row blocks exactly two folded unit numerators via ±1,±2. A row of gcd 3 blocks the fibers of the reduction modulo q/3 via ±3; each fiber has size two if e=1 and three if e≥2. No other row blocks a unit numerator. All gcd-3 rows, one per folded unit of q/3, cover the unit numerators. When e=1 these rows also cover all numerators of gcd precisely 3 by solving ±3 modulo q (3 is a unit modulo h). If h is prime, row 3 also covers numerator h; if h is composite, the rows q/ℓ for each prime ℓ|h are required beyond the unit budget, since q/ℓ has gcd>3 and distinct ℓ require distinct rows.

When e≥2, equality in the minimal unit-row budget forces all these rows to have gcd 3, since they must each cover three unit numerators. None can block numerator 3: the product of two such multiples is divisible by 9, and cannot be zero since q/3>3. For each prime ℓ|h a distinct row divisible by q/ℓ is required; none of these rows can block numerator 3 either (it would have to be divisible by both q/3 and q/ℓ). Thus one further row is necessary, and q/3 covers all multiples of 3. This proves the formulas. The same statements apply in any odd modulus where the forbidden set is exactly 0,±1,±2,±3 and the above nondegenerate fiber requirements hold.

## Exact finite bank including even moduli

```
q    min  one optimal folded blocker list
43   9    1,3,5,6,7,8,9,10,13
44   7    1,4,9,10,13,21,22
45   6    3,6,9,12,15,21
46   7    1,4,5,7,9,11,23
47   9    1,3,5,6,7,8,9,11,17
48   5    3,9,15,21,24
49   8    1,6,7,8,13,15,20,22
50   7    1,9,10,11,19,21,25
51   8    3,6,9,12,15,18,21,24
52   8    1,4,6,7,10,19,25,26
53   11   1,6,8,9,10,12,13,14,16,19,22
54   5    3,15,18,21,27
55   10   1,2,5,9,11,12,13,21,23,24
56   8    1,5,6,8,11,13,27,28
```
In particular the two-generator regime does not give a modulus in this band where a cardinality of 13 alone forces an admissible numerator. The obstruction counts distinct folded nonzero residues, not physical runner labels.

Replay: set cover over folded numerator masks, dropping a row only if its mask is contained in that of a different retained row (equal masks keep the smallest label). In any remaining state choose an uncovered numerator and branch on all possible rows covering it. This computes the optimum, not merely an upper certificate.
~~~js
const solve=(q)=>{
let m=q>>1,A=[];
for(let r=1;r<=m;r++){let x=0;for(let p=1;p<=m;p++){let v=p*r%q;if(14*Math.min(v,q-v)<q)x|=1<<(p-1)}A.push([r,x])}
A=A.filter(([r,x])=>!A.some(([s,y])=>r!==s&&((x&y)===x)&&(x!==y||s<r)));
let adj=Array.from({length:m},(_,i)=>A.filter(([r,x])=>x&(1<<i)));
let dp=new Map([[0,[0,0]]]);
const f=x=>{if(dp.has(x))return dp.get(x);let b=null;
for(let i=0;i<m;i++)if(x&(1<<i)&&(!b||adj[i].length<b.length))b=adj[i];
let best=[m+1,0];for(let [r,y] of b){let s=1+f(x&~y)[0];if(s<best[0])best=[s,r]}dp.set(x,best);return best}
let x=(1<<m)-1,z=f(x)[0],sol=[];
while(x){let r=dp.get(x)[1];sol.push(r);x&=~A.find(a=>a[0]===r)[1]}
return [q,z,sol.sort((a,b)=>a-b),dp.size];
};
const out=[];
for(let q=43;q<=56;q++)out.push(solve(q)[1]);
if(String(out)!=="9,7,6,7,9,5,8,7,8,8,11,5,10,8")throw Error(out);
~~~

## Archive connections

- [Corrected cubic coset clock](https://github.com/eliottcassidy2000/math/commit/7beb2264ff6066ce4620dd3a4c067e4cb8d9b401): component size comes from a literal generated subgroup, not ambient group size.
- [All-field Fano voltages](https://github.com/eliottcassidy2000/math/commit/17ac25d0d1562cd63bdd05b9688a226f73bfdab0): preserve the actual template translates before counting quotient fibers.
- [Fundamental-cycle holonomy frame](https://github.com/eliottcassidy2000/math/commit/0b02d0f81d6bc5bbfd9f44d9dceeb16be8c9b58e): two generator directions can be coupled inside a component even though different cosets do not communicate.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) emphasizes preserving the named fiber; here reduction modulo q/3 gives an exact two- or three-fold fiber, rather than a heuristic overlap.

No universal Lonely Runner witness or bound on the true runner optimum is claimed.
