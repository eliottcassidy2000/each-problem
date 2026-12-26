# Exact same-dyadic-prefix collision laws for the B23 and 199-step blind ascents

The recent physically verified long blind starts motivate a distinct register: can two starts in *one and the same dyadic prefix cylinder* meet while both are still following that prescribed word? This is not the full inverse-depth rival question. We give exact infinite families for both the original B23 class (n=1,037,423 mod 2^23) and the 199-shortcut predescent word at n=5,656,191.

## General exact formula

For a fixed length B itinerary shared by n_t=n0+2^B t, t≥0, let b_j=T^j(n0), a_j the count of odds through j. The j-th site is b_j+2^(B−j)3^a_j t. For j<k, the prefix paths of starts t,u meet at these indices iff
```
gcd(2^(B−j)3^a_j,2^(B−k)3^a_k) divides b_k−b_j.
```
The gcd is 2^(B−k)3^a_j. After dividing, write P t−Q u=c with coprime P,Q. Its least nonnegative solution is found by t=cP^(-1) mod Q, u=(Pt−c)/Q, advancing both by (Q,P) if necessary. Every nonnegative solution is on that progression with a nonnegative integer parameter. Same-time equality implies the starts coincide. Thus all within-prefix joins are exact finite CRT calculations, no orbit exploration beyond the given word. Since all coefficients are positive, ordering of the two affine source addresses follows from their explicit initial difference and step differences.

## Exact B23 result

Among all 276 index pairs only (0,22), (0,23), (1,23) pass the divisibility test. The first and third are the same family, one step apart. There are exactly two first-join families:
```
(t,u)=(2277940,1997582)+s(4782969,4194304)
(t,u)=(2577618,1506918)+s(14348907,8388608)
```
s≥0, and t>u throughout. The larger start itself is the first common site (index 0). Thus an early smaller-rival witness involving two copies of this prefix never first meets at a positive time of the larger start. In particular no two distinct members among the first 256 starts have any shared site in their first 23 shortcuts. The first larger seeds with this restricted common-cylinder join have size 19,108,746,744,943 and 21,622,628,013,167; they require millions of dyadic address increments.

The two progressions of t are disjoint modulo 3^14 (2277940 differs from 2577618), and those of u are disjoint modulo 2^22. Consequently a fixed address supplies at most one distinct smaller rival and at most one distinct larger rival in this restricted prefix graph. Edges from smaller to larger give a disjoint union of directed paths (possibly infinite), not a many-to-one merging graph. The natural density in t of having a smaller same-prefix partner is exactly
```
1/3^14 + 1/3^15 = 4/3^15.
```

## Exact 199-step result

The seed 5,656,191 has 126 odd steps at the end of the 199-shortcut word, reaching 9,222,170; the next step drops below its starting value. Again take n_t=5,656,191+2^199 t. Of all 19,900 distinct index pairs, the only possible meeting pairs are (0,199) and (1,199). Their exact address progressions are:

- (j,k)=(0,199): t=550121462884771377633400028236944314822052005119417397274055+1310020508637620352391208095712502073964245732475093456566329s; u=337403537518772377582487323593116138756998227469762865076109+803469022129495137770981046170581301261101496891396417650688s.
- (j,k)=(1,199): t=386763551294352632238598152455603488442412569008510698457833+436673502879206784130402698570834024654748577491697818855443s; u=355817939839327884914169906623258830034205492122485218015437+401734511064747568885490523085290650630550748445698208825344s.

Both have t>u and the two t classes are disjoint mod 3^125; the u classes are disjoint mod 2^198. Thus this same-prefix graph is again a disjoint union of directed paths; one family first meets the larger start at time zero, the other at time one. The exact smaller-rival density in dyadic address t is 4/3^126. The first larger participants in either progression are 120-digit ordinary positive integers. All smaller address increments avoid any within-prefix join. This proves a very sparse *self-collision* feature of the long word, not absence of partners on different parity words or at greater reverse depth. The all-depth ordinary blind-start result is a different verified finite theorem.

## Replay
```js

function same(n0,B){n0=BigInt(n0);let v=[n0],A=[0];for(let j=0;j<B;j++){let x=v[j],a=Number(x%2n);v.push(a?(3n*x+1n)/2n:x/2n);A.push(A[j]+a)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function inv(a,m){if(m===1n)return 0n;let b=m,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return ((x%m)+m)%m}
let out=[];for(let j=0;j<=B;j++)for(let k=j+1;k<=B;k++){let P=3n**BigInt(A[j])*2n**BigInt(B-j),Q=3n**BigInt(A[k])*2n**BigInt(B-k),g=gcd(P,Q),c=v[k]-v[j];if(c%g)continue;P/=g;Q/=g;c/=g;let t=((c*inv(P,Q))%Q+Q)%Q,u=(P*t-c)/Q;if(u<0){let z=(-u+P-1n)/P;t+=z*Q;u+=z*P}out.push({j,k,t:String(t),u:String(u),stepT:String(Q),stepU:String(P),Nbig:String(n0+(1n<<BigInt(B))*t),Nsmall:String(n0+(1n<<BigInt(B))*u),diff:String(t-u)})}return {B,a:A[B],endpoint:String(v[B]),count:out.length,out}
}
const s=same(1037423,23),l=same(5656191,199);
if(s.count!==3||l.count!==2||l.a!==126||l.endpoint!=="9222170")throw Error("pairs");
for(const R of [s,l]){for(const e of R.out){if(BigInt(e.t)<=BigInt(e.u)||BigInt(e.stepT)<=BigInt(e.stepU))throw Error("order")}}
console.log(s,l);
```

Archive lenses: [bidirectional receipt compiler](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/collatz-bidirectional-receipt-compiler-through-twenty.md) separates binary and ternary address tests; [programmable checkpoint peak](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/collatz-sharp-interior-peak-for-programmable-checkpoint-residues.md) retains physical upper heights despite flexible states; [conditioned spill renewal](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/hadamard-collatz-conditioned-spill-ternary-descent-renewal.md) uses the exact shared-affine cylinder and counts only newly excluded cells. The peer's [physical census of 78 B23 blind seeds](https://github.com/eliottcassidy2000/math/commit/eb92ed8658308620faf9edd795f710ef38b28a5e) tests every smaller source; our restricted collision law tests the entire common binary cylinder, and shows why that restriction alone cannot certify descent.
