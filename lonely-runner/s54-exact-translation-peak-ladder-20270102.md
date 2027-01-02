# S54: exact near-1/2 translation law and finite rational-grid obstruction

Actual [S54 close](https://github.com/eliottcassidy2000/math/commit/f42667ca9dc44a44a56eb09e353132b091277cd9), and the existing [prime-atom and cofinite battery classifier](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf) prove that the proposed residue/divisor battery cannot classify tightness. We sharpen its common-translation construction to an exact physical optimum, with the entire peak deck.

## Theorem (primitive cluster)

Let V be a finite set of at least two distinct positive integer speeds, gcd(V)=1, with A=min V, B=max V, D=B-A>0, and g=gcd{v-A:v in V}. Let C=sum|c_v| for any integers c_v with sum c_v(v-A)=g. Translate all speeds by T>=0 with T divisible by g. Write L=2T+A+B.

If g is even, every translated speed is odd and M(V+T)=1/2; exactly one peak modulo 1, at t=1/2. If g is odd and
```
L > max(2 C D^2/g^2, 2D/g),
```
then exactly
```
M(V+T) = 1/2 - D/(2gL).
```
There are precisely two peaks modulo one. To exhibit them, solve (T+A)j mod g = (g±1)/2 for j mod g and move from t0=j/g by ±1/(gL), towards the nearest half-integer common phase. For g=1 the two base labels coincide at 0, and the two offsets are opposite. In all cases both endpoint speeds bind with opposite signs. Thus the exact deficit is a reciprocal affine ladder, not simply a qualitative approach to 1/2.

## Proof

Since gcd(V)=1, gcd(A,g)=1 and the translated tuple stays primitive. If g is even, all speeds are odd. Conversely if all translated phases equal 1/2, Bézout on the speeds forces t to be a half-integer; t=1/2 is the only possibility mod one.

For odd g, at a coalescence time j/g all phases equal z=(T+A)j/g mod one; these z run over the g-grid. Their closest distance to the half-integer is η=1/(2g). For either closest label, shift by δ of magnitude 1/(gL) with the correct sign. On this shift, the outer endpoint phases straddle 1/2 symmetrically, and all intermediate speeds lie between them in the same lifted interval. The deficit is ε*=D/(2gL), which is <1/4 under the stated cutoff.

Now suppose any time t has all phases within ε<=ε* of 1/2. Differences give ||(v-A)t||<=2ε. The marked Bézout relation gives ||gt||<=2Cε; hence write t=j/g+δ with |δ|<=2Cε/g. The cutoff gives |Dδ|<1/2. The two endpoint phases are both within ε of 1/2, so their difference has magnitude <=2ε<1/2. Their difference is Dδ modulo 1, and the two representatives in (-1/2,1/2) must agree. In particular D|δ|<=2ε. The midpoint phase of these two endpoints has distance from 1/2 at most ε-D|δ|/2. This midpoint is z+(T+(A+B)/2)δ modulo one, since at t0 the endpoints have the same phase. Consequently by the circle triangle inequality,
```
1/(2g) <= dist(z,1/2)
         <= ε - D|δ|/2 + (L/2)|δ|
         <= ε + (T+A)*2ε/D
         = ε L/D .
```
Thus ε>=ε*. Equality forces z to be a closest grid label, |δ|=2ε*/D=1/(gL), and the sign toward the midpoint nearest half-integer. There are exactly two such times, also when g=1. This proves optimality and the full peak deck.

## Finite rational observations can be exactly copied

Take any primitive V (including the truly tight AP or GW parent) and any finite bank of rational times, with denominators dividing Q. Choose T arbitrarily large divisible by lcm(Q,g), and also by every divisor whose ownership is to be retained. Each actual labeled phase at every test time is IDENTICAL to the old phase, hence so is the entire value, clearance, ordering, signed binding bank, residue multiset, and any function of those phases. Every pairwise relative phase is unchanged at **all real times**, because common translation cancels. Yet the old global maximum can be arbitrarily far from the new one, whose exact value and peak deck are above. Thus no fixed finite bank of phase-only rational probes can certify global tightness on unbounded height, even if it exactly matches a known extremizer rather than just passing residue tests. The physical slopes and absolute lift heights do change; they are precisely what such a probe must retain. For AP13, g=1,A=1,B=13,D=12; the deficit is 3/(T+7), and the two peaks are ±1/(2T+14) for all sufficiently large T.

This is an exact accumulation mechanism at 1/2, related to Eliott's topology/ladder question. It does not claim a new transcendence relation or an unrestricted LRC result. In the even-g case the endpoint is already attained; in the odd-g case this is a rational reciprocal sequence, not a geometric sequence unless translation heights are chosen geometrically.

## Exact replay
161 primitive base triples, 483 translated tuples (three translates each), 909 peaks, all above the explicit cutoff.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function eg(a,b){if(!b)return [a,1,0];let [g,x,y]=eg(b,a%b);return [g,y,x-Math.floor(a/b)*y]}
let tests=0,peaks=0;
for(let a=1;a<=5;a++)for(let b=a+1;b<=10;b++)for(let c=b+1;c<=12;c++){
 if(gcd(gcd(a,b),c)!==1)continue;
 let D=c-a,[g,x,y]=eg(b-a,c-a),C=Math.abs(x)+Math.abs(y);
 let N0=Math.max(0,Math.floor((Math.max(2*C*D*D/g/g,2*D/g)-a-c)/2)+1),N=Math.ceil(N0/g)*g;
 for(let T of [N,N+g,N+2*g]){
  let V=[T+a,T+b,T+c],L=2*T+a+c,bestN=0,bestD=1,times=new Set();
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let d=V[i]+V[j];for(let k=0;k<d;k++){
   let f=d;for(let v of V){let r=v*k%d;f=Math.min(f,r,d-r)}
   let z=f*bestD-bestN*d;if(z>0){bestN=f;bestD=d;times.clear()}if(z>=0){let h=gcd(k,d);times.add(k/h+"/"+d/h)}
  }}
  let expN=g%2===0?1:g*L-D,expD=g%2===0?2:2*g*L;
  if(bestN*expD!==bestD*expN||times.size!==(g%2===0?1:2))throw Error("peak deck");
  tests++;peaks+=times.size
 }
}
if(tests!==483||peaks!==909)throw Error("census");
```
The finite pair-sum scan is exact because the piecewise-linear minimum of the distance tents has a positive maximum only at an opposite-slope contact (or all phases half-integral, which also occurs at a pair sum).
