# Independent S605 audit and minimum-height n14 residue+gcd collision

Source reviewed: [No finite residue-and-gcd ledger determines coverage](https://github.com/eliottcassidy2000/each-problem/commit/ea322377a9354d8e2a22d003fafc6378e54de919).

## 1. Mathematical review

The main assertion passes. Old safety patterns partition the circle into at most 1+2Σ v_j intervals up to null boundary sets. For a new speed v, the discrepancy between its good mass on each interval and α times its length is ≤2/v by splitting into complete periods and at most two partial periods. Within each old Boolean pattern, the two new outcomes have discrepancies of opposite sign and equal magnitude, so the total-variation half-sum is bounded by the sum of the interval discrepancy bounds. Thus dTV≤2K/v. Tensoring a common independent bit preserves TV; induction and the triangle inequality give convergence to the product law.

The arithmetic preservation is exact: when v_i=i+t_i L_i with L_i divisible by M and all earlier v_j, gcd(v_i,v_j)=gcd(i,v_j)=gcd(i,j), since i|M and v_j≡j mod M. All named residues are preserved, and v1=1 ensures primitivity. Every larger subset gcd follows from pair gcds against a common member. The product all-good event has probability α^m>0, and choosing TV below that makes actual p0 positive, whereas the AP has p0=0. At n5, α^m−1/20=199/2500 is correct. The single-lift argument is also valid because the truncated AP has a genuine strict-safe interval at time1/(n−1), and sufficiently high v introduces a whole period inside it.

An optional sharpened discrepancy constant uses the centered periodic primitive of the new good indicator: its oscillation is α(1−α)/v, so the same proof gives dTV≤K α(1−α)/v. This is still an arbitrarily high-frequency construction with exact arithmetic, not a numerical CRT assumption.

One source wording correction: arbitrarily large entropy separation at a fixed n is impossible (depth entropy≤log(m+1)). What follows from TV convergence is that the new depth entropy tends to the fixed binomial depth entropy, so any actual difference from AP entropy can be approached. Positivity of the independent all-good event is the decisive nonconservativity result and does not require an entropy inequality.

## 2. Sharp modest n14 collision for the floor and shell moduli

The floor modulus n=14 and C-shell modulus 27 have lcm378. The primitive increasing bank

    V=(1,2,...,12,391),   391=13+378=17·23

has exactly the same **named** residues modulo14 and27 and every named pairwise gcd as the AP A=(1,...,13). The only changed number is coprime to all1,...,12, just like13. Yet exact interval intersection at θ=1/14 gives

    p0(V)=249143/8429960 > 0,
    maximum positive safe gap = 6/2737,
    26 closed safe components (including isolated points).

Meanwhile p0(A)=0. So the literal n14 floor/shell observers plus exact pair gcds already fail at this modest height, without invoking the much larger all-moduli lcm construction.

**Sharpness.** This is the unique minimum-height non-AP increasing bank with those named residues and pair gcds. Indeed write v_i=i+378t_i with t_i≥0. Strict increasing order forces t_i nondecreasing, and any non-AP bank must have v_13≥391. If the maximum is391, all t_i are zero or one, so exactly a suffix beginning at index k is lifted. For each k<13 one of the following pairs violates its original gcd:

| lift start k | pair (i,j) | old gcd | lifted gcd |
|---|---|---:|---:|
|1,2|(2,6)|2|4|
|3,4|(4,8)|4|2|
|5,6|(4,6)|2|4|
|7,8|(4,8)|4|2|
|9,10|(4,10)|2|4|
|11,12|(4,12)|4|2|

Only k=13 survives. The claim is about these two named moduli and pair gcds, not arbitrary additional fixed moduli; those can still be addressed by the original high-frequency theorem.

## 3. Exact rational replay of the n14 collision

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],
      add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
      sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
      max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>cmp(a,b)<0n?a:b,str=a=>a.join('/');
function safe(V,th){
 let A=[[R(0),R(1)]];
 for(let v of V){
  let B=[];
  for(let j=0;j<v;j++){
   let l=R(BigInt(j)*th[1]+th[0],BigInt(v)*th[1]),
       r=R(BigInt(j+1)*th[1]-th[0],BigInt(v)*th[1]);
   for(let [a,b] of A){let x=max(a,l),y=min(b,r);if(cmp(x,y)<=0n)B.push([x,y]);}
  }
  A=B;
 }
 return A;
}
let base=Array.from({length:12},(_,i)=>i+1),A=safe([...base,13],R(1,14)),
    B=safe([...base,391],R(1,14));
if(A.some(([a,b])=>cmp(a,b)!==0n))throw Error("AP positive");
let mass=B.reduce((s,[a,b])=>add(s,sub(b,a)),R(0)),
    gap=B.reduce((s,[a,b])=>max(s,sub(b,a)),R(0));
if(str(mass)!=="249143/8429960"||str(gap)!=="6/2737"||B.length!==26)
 throw Error("lift tariff");
let admissible=[];
for(let k=1;k<=13;k++){
 let V=Array.from({length:13},(_,i)=>i+1+(i+1>=k?378:0));
 let ok=true;
 for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)
  if(gcd(BigInt(V[i]),BigInt(V[j]))!==gcd(BigInt(i+1),BigInt(j+1)))ok=false;
 if(ok)admissible.push(k);
}
if(admissible.join(",")!=="13")throw Error("minimal bank");
```

All comparisons pass. This is an exact collision in the observers proposed in S605, not an LRC counterexample. Both banks satisfy the Lonely Runner bound, with one floor-tight and the other strictly above it.
