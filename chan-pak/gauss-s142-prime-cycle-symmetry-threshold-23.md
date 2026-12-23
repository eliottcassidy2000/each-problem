# S142 extension — the prime-cycle threshold at q=23

**Proved by complete affine mask orbit census and normalized endpoint DP.** This continues the [q=7..19 threshold proof](https://github.com/eliottcassidy2000/each-problem/commit/ae4217691785ff7235f4c935c80dc3b3c518094a). For q=23 the first prime p for which H=23p has an automorphism of order23 is
```
p = 681915821758967,
H = 15684063900456241.
```
The unique strong core at threshold is a self-converse 23-circulant of step mask 3928098 (bit d means x→x+d). Arbitrary singleton SCC padding remains allowed. The full group is C23 since p is prime and much larger than the strong core. This is a first q-symmetric prime quotient, not a claim about all qp availability.

The 2^11=2048 raw step masks divide into exactly 94 multiplier classes, by the proved Burnside formula (93 full-size22 orbits and one orbit of size2, the Paley class with odd multiplier stabilizer11). The complete DP gives pure minimum H/23=681326467352249 at mask6221956. The first prime quotient is the sixteenth smallest class count; exact trial division excludes the preceding fifteen. It is attained by exactly one multiplier class.

An automorphism of order23 forces a circulant orbit of size23. Its Hamilton count is at least 23*681326467352249; two such orbits force the square of this count by disjoint path merging, well above the target. Other SCCs cannot contribute nontrivial prime factors while the 23-orbit fits, since H of the orbit exceeds 23². With a single orbit and fixed exterior names, any nontrivial strong quotient has at least three vertices, so the run kernel gives H≥3 times this pure minimum, again strictly above target. Hence no other chart or omitted nonhomogeneous tournament can realize a smaller prime quotient under the specified symmetry. This is an all-size reduction paired with the finite cyclic table.

The computation uses only 2^22 endpoint states per mask, processes states by cardinality, and checks every intermediate sum with Number.isSafeInteger. H itself exceeds the safe integer limit but the final fixed-endpoint count H/23 does not; multiply by 23 in BigInt. The program counts all 94 classes (about 4.2 million states each), checks exact prime quotient by integer trial division, and reproduces the two-sided comparison. No path-cover count is needed at q23 because 3m_q already excludes any active quotient.

```js

function mulmask(m,a,q){let r=0;for(let j=1;j<q;j++)if(m>>j&1)r|=1<<((j*a)%q);return r}
function circH(q){let seen=new Set(),out=[],N=1<<q,F=N-1,R=1<<(q-1),K=(q-1)/2;let pop=new Uint8Array(R),counts=new Int32Array(q+1);
for(let m=0;m<R;m++){if(m)pop[m]=pop[m&(m-1)]+1;counts[pop[m]+1]++}
let offsets=new Int32Array(q+2);for(let k=1;k<=q;k++)offsets[k+1]=offsets[k]+counts[k];let ix=offsets.slice(),order=new Int32Array(R);for(let m=0;m<R;m++)order[ix[pop[m]+1]++]=m*2;
let dp=new Float64Array(R);
for(let code=0;code<1<<K;code++){let step=0;for(let d=1;d<=K;d++)step|=1<<((code>>(d-1)&1)?d:q-d);if(seen.has(step))continue;let orbit=new Set;for(let a=1;a<q;a++)orbit.add(mulmask(step,a,q));for(let v of orbit)seen.add(v);let pred=0;for(let j=1;j<q;j++)if(step>>(q-j)&1)pred|=1<<j;dp[0]=1;
for(let i=1;i<R;i++){let m=order[i],t=0,a=m&pred;while(a){let z=a&-a,j=31-Math.clz32(z);a-=z;t+=dp[(((m>>>j)|(m<<(q-j)))&F)>>1]}if(!Number.isSafeInteger(t))throw Error("unsafe");dp[m>>1]=t}
let h=BigInt(dp[R-1]);out.push({code,step,orbit:orbit.size,Hq:String(h)});}
return {q,seen:seen.size,out}}

const a=circH(23);a.out.sort((x,y)=>Number(BigInt(x.Hq)-BigInt(y.Hq)));
function isprime(n){if(!Number.isSafeInteger(n)||n<2||n%2===0)return n===2;for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;return true}
const k=a.out.findIndex(v=>isprime(Number(v.Hq))),best=a.out[k],m=BigInt(a.out[0].Hq)*23n,H=BigInt(best.Hq)*23n;
if(a.out.length!==94||a.seen!==2048||k!==15||best.Hq!=="681915821758967"||m*3n<=H||m*m<=H||a.out.filter(v=>v.Hq===best.Hq).length!==1)throw Error("certificate");
console.log({classes:a.out.length,raw:a.seen,min:a.out[0],best,k,H:String(H)});
```

Complete output:
```json
{
  "classes": 94,
  "seen": 2048,
  "min": {
    "code": 66,
    "step": 6221956,
    "orbit": 22,
    "Hq": "681326467352249"
  },
  "firstPrime": {
    "code": 17,
    "step": 3928098,
    "orbit": 22,
    "Hq": "681915821758967"
  },
  "k": 16,
  "H": "15684063900456241",
  "same": 1
}
```

The Paley orbit here has multiplier order11 (its quotient H/23=685226390277363 is divisible by 11). It does not enter the prime lane. The contrast between the exact 94 affine mask classes and the historically discussed 89 Golay syndrome-address count is numerically close but no bijection has been shown; the orbit-stabilizer mechanism and code centroid are separate. The Fermat stabilizer criterion from the preceding proof distinguishes q23 from q17 for a precise structural reason, not an accidental number echo.
