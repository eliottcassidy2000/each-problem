# A literal Collatz inverse freezing interval through 17/200

This checks the low-tilt six-row comparison and the injective segment proof, then improves the segment constant using the actual mod-9 guard. For the uniform inverse pressure Λ(z)=lim_r ||P_z^r 1||∞^(1/r), on 3-adic units,
```
Λ(z)=z      for 0<z≤17/200.
```
Uniformly in the named positive odd unit root, the number of r-step inverse words with excess at most εr (at most (1+ε)r halvings) is at most (8/3)(200/17)^(εr). The pressure lower bound also uses the 3-adic root −1 or, at each finite r, a positive lift supporting the default corridor. It is not a fixed-positive-root lower bound, a result at the critical clock radius 3/4, or Collatz convergence.

## Six rows and the stronger segment injection

Here e≥1 records the actual inverse unit step y↦(2^e y−1)/3 and its weight in P_z is z^e. The mod-9 guard is 2^e y≡4 or 7. As a baseline, take v(1 mod 3)=z and v(2 mod 3)=1. For y=1,2,4,5,7,8 mod 9 the exact normalized rows (1−z^6)P_zv/v are z²+z³,z²+z³,z+z⁶,z⁴+z⁵,z⁴+z⁵,z+z⁶, by the period-six power-of-two cycle. This gives z≤Λ(z)≤(z+z⁶)/(1−z⁶) for z≤(sqrt(5)−1)/2. We now use physical words rather than that finite register.

At a current root and remaining horizon r', let M be the longest legal initial default string e=1, capped at r'. If the given word has no more defects, finish. If the first defect is at i=M<r' (after i default letters), encode it alone as a mandatory segment. Otherwise i<M and we encode the full segment of length d=M−i beginning at the first defect and ending at the default boundary. Carry one flag to distinguish the two types. The decoder computes M from the actual root and current horizon, inserts exactly i=M or i=M−d default letters, and replays the segment. This is injective for fixed y and r.

Let s be the segment's surplus Σ(e−1). For an early segment, the root at the defect still allows d defaults, so it equals −1 mod 3^d. If d≥2, the first d−1 letters at that root agree with a literal negative integral unit path from −1, losing one trit per inverse step. The guard uses two trits, so every needed negative step is legal. After the first defect the negative magnitude m is at least 2 and cannot return to 1. Its first value is ≤2^(e−1), and afterward m'≤2^(e−1)(5/6)m for m≥2. Consequently at step d−1,
```
2 ≤ 2^s (5/6)^(d−2),   hence   (6/5)^(d−2)≤2^(s−1).
```
The largest allowed length is D_s=2+floor((s−1)log(2)/log(6/5)). The case d=1 is allowed by that same bound without using the shadow.

## Exact weighted count with the first-defect guard

A mandatory segment has at most one choice for given s. An early segment of length one has even s≥2, since its root still admits the odd exponent 1 and the defect must be odd. For d≥2, there are two live default trits, so the defect root is −1 mod 9. The guard then demands e≡1 or 5 mod 6. The first excess t is therefore positive and t≡0 or 4 mod 6; in particular t≥4. The remaining d−1 letters distribute s−t nonnegative excess units. Summing the resulting stars-and-bars count over d=2,…,D_s gives the bound
```
a_s = 1 + 1_(s even) + Σ_(4≤t≤s; t≡0,4 mod6) binom(s−t+D_s−1,s−t+1).
```
This bound counts flagged segments, not independent steps. Put A(z)=Σ a_s z^s. If A(z)<1, the total weight of all concatenations of encoded segments (including empty) is bounded by 1/(1−A(z)), uniformly in the actual root and horizon. By injectivity this bounds ||(P_z/z)^r 1||∞.

Use z=17/200. The exact finite sum through s=256 is <1/8. For a tail estimate, (6/5)^381>2^100 gives log(2)/log(6/5)<3.81. Bound the binomial by its generating polynomial at x=1/4:
```
binom(s−t+D_s−1,s−t+1) ≤ 4 ((5/4)^4.81 ·4)^s · 5^(−t).
```
The base here is <1171/100 by raising to the hundredth power. Also 4Σ_(t≥4; t≡0,4 mod6)5^(−t)=104/15624<7/1000. Thus a_s≤2+(7/1000)(1171/100)^s. At z=17/200 the remaining geometric tail is <1/2. Therefore A(z)<5/8, and by monotonicity this holds for every smaller positive tilt. The default corridor gives Λ(z)≥z, yielding equality, and the bound for εr follows by dividing by the smallest included normalized word weight.

This strictly extends the interval-certified segment method. It does not locate the phase endpoint or license extrapolation to z=3/4.

Archive connections: [reverse-orbit selector leaves](https://github.com/eliottcassidy2000/math/commit/159c771947c5cb81d827ae651e39f91991d30a45) show why one extra flag changes what the code counts; [the reusable binary-tail verifier](https://github.com/eliottcassidy2000/math/commit/773d8755b8364aaf4ea30e3bdfc0b5893c354820) retains literal marked inputs after compression; [finite diamond tails](https://github.com/eliottcassidy2000/math/commit/501195a242f4f7a2ea74f996a8c05866fbb53ba4) distinguish a checked finite part from the rest of the bank.

## Integer replay

```js
function check(x){if(!x)throw Error('certificate failed');}
function C(n,k){
  if(k<0||k>n)return 0n;
  k=Math.min(k,n-k);let v=1n;
  for(let j=1;j<=k;j++)v=v*BigInt(n-k+j)/BigInt(j);
  return v;
}
const M=256,P=17n,Q=200n;
let A=0n;
for(let s=1;s<=M;s++){
  let d=2,x=1n,y=2n**BigInt(s-1);
  while(6n*x<=5n*y){x*=6n;y*=5n;d++;}
  let a=1n+BigInt(s%2===0);
  for(let t=4;t<=s;t++)if(t%6===0||t%6===4)a+=C(s-t+d-1,s-t+1);
  A+=a*P**BigInt(s)*Q**BigInt(M-s);
}
check(8n*A<Q**BigInt(M));
check(6n**381n>2n**100n*5n**381n);
check(5n**481n*100n**100n<4n**381n*1171n**100n);
check(104n*1000n<7n*15624n);
const R=1171n*P,T=100n*Q;
const d0=Q**BigInt(M)*(Q-P),d1=1000n*T**BigInt(M)*(T-R);
const n0=2n*P**BigInt(M+1),n1=7n*R**BigInt(M+1);
check(2n*(n0*d1+n1*d0)<d0*d1);
```
