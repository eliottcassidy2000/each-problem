# Independent audit and all-odd extension of the Ostrowski ladder

**PROVED.** Read [Gauss's prime uniform ladder proof](https://github.com/eliottcassidy2000/each-problem/commit/a004b43a138b7ff802b241a220a9f7c6f033adac) in full. All three cases are valid: unit points when q+1 does not divide k; strict perturbation and arc-count when (q+1)|k and a gate is not a q-multiple; then the exact centered-band measure when both are multiples. Here remove primality altogether.

For every **odd integer q≥7**, k≥1, and any positive odd integers a,b, the speeds

    {2,4,...,2(q−1),2qk,a,b}

admit a simultaneous witness at h=1/(q+1). Signs/repeats harmless. This is a complete assertion for the named family, not the general LRC or a classification of all tight cores.

## Nonexceptional k and two full multiples

If (q+1) does not divide k, take t=j/[2(q+1)] with j a unit modulo 2(q+1). Exactly as in Gauss's proof, the even core and tail are good, and each odd gate kills at most two unit points. There are more than four because 2(q+1)≥16 is divisible by4, and φ(m)>4 for m≥13. This uses no primality.

For (q+1)|k and both odd gates multiples of q, write them qA,qB, A≤B odd. On t=1/(2q)−z/q, 0≤z≤L=h/2, the even core is good and the tail is ||2kz||. Adding 1/2 changes neither even speed and swaps high/low for each odd gate. If B≤2k the point z=h/(2k) pays both at the unshifted time, since ||Az||,||Bz||≤h<1/4. Otherwise B's moderate-band complement occupies fraction 4h of period 1/(2B). The integral on the centered initial interval of width L is at most 4hL+h/B. Tail-good measure equals (1−2h)L because 2kL=k/(q+1) is integral. The intersection is positive by (1−6h)L−h/B>0, using h≤1/8, k≥q+1. One of the two half-turns then wins independently of A. Again no primality.

## Composite quotient on the perturbed grid

For exceptional k put δ=1/[2qk(q+1)] and keep only t_j=j/(2q)+δ with 0≤j<2q and gcd(j,q)=1 (both parities). This is a 2φ(q)-point grid. Every core speed 2i has initial distance ≥1/q, and perturbation by ≤2(q−1)δ retains ≥h. The tail has distance h.

For an odd gate w put g=gcd(w,q), Q=q/g. Reduction j mod 2Q has equal fibers φ(q)/φ(Q) over j coprime to Q. Multiplication by w/g is a permutation of those labels. Thus the gate's bad fraction is at most

    ceil(4Q/(q+1)) / [2φ(Q)].

For Q=1 use the sharper exact antipodal half-bound. For Q=q (g=1), the numerator ≤4 and φ(q)>4, giving strictly less than half. For 1<Q<q, Q≤q/3 (odd q), hence the numerator≤2. If Q≥5, φ(Q)≥4, giving at most one quarter. If Q=3 and q≥11, the numerator≤1 (open interval even when the length equals 1), also at most one quarter. Consequently for every odd q≥11, any nonmultiple gate kills strictly fewer than half the grid. Combining it with any other gate (which kills at most half) leaves a common point. q=7 is Gauss's original prime case. Only q=9 with a gate of gcd 3 remains.

## The exceptional q=9 partial gate

Suppose q=9, 10|k, and one of the gates is 3A with A odd and 3∤A. On the same marked interval t=1/(2q)−z/q, 0≤z≤L=1/20, the gate phase is A/6−Az/3. At z=0 its norm is 1/6, strictly between h=1/10 and 1/2−h=2/5. If A≤4k, choose z=h/(2k): the displacement Az/3≤1/15, so the gate remains moderate (including equality), while the tail attains h.

If A>4k≥40, the strict extreme-band complement of this gate is centered at translated centers, has period T=3/(2A) and fraction 4h=2/5. For any translated phase its mass in [0,L] is at most (2/5)L+(2/5)(3/5)T, since the excess over uniform for a fractional period rT is bounded by min((1−f)r,f(1−r))T≤f(1−f)T. Thus tail-good and gate-moderate intersection has mass at least

    (1−6h)L−9/(25A) = 1/50−9/(25A)>0.

At a moderate gate, both half-turn choices are good for it, and at least one is good for the other arbitrary odd gate (since h<1/4). All even speeds stay good. This handles any partial q=9 gate, regardless of the other gate's gcd, completing the all-odd theorem.

## Exact finite audit of the two new interfaces

19,200 exceptional-grid tests through odd q=71 except q=9, including 2,877 proper partial-gcd examples. 404 q=9 collar tests. The latter uses integer grid spacing fine enough to include the threshold boundaries of both literal phases.

```js
let checks=0,partial=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q=7;q<=71;q+=2)if(q!==9)for(let k of [q+1,2*(q+1),3*(q+1)]){
 let D=2*q*k*(q+1),J=[];
 for(let j=1;j<2*q;j++)if(gcd(j,q)===1)J.push(j);
 for(let w=1;w<=399;w+=2){
  let hits=0;
  for(let j of J){let r=w*(j*k*(q+1)+1)%D;if((q+1)*Math.min(r,D-r)<D)hits++}
  if(w%q===0){if(hits>J.length/2)throw Error("multiple")}
  else if(2*hits>=J.length)throw Error("nonmultiple");
  if(gcd(w,q)>1&&gcd(w,q)<q)partial++;checks++;
 }
}
if(checks!==19200||partial!==2877)throw Error("count");
let collar=0;
for(let k of [10,20,30,100])for(let A=1;A<=301;A+=2)if(A%3){
 let D=60*k*A,R=18*D,ok=false;
 const test=z=>{
  let N=D-2*z,p=3*A*N%R,r=Math.min(p,R-p),s=18*k*N%R,rt=Math.min(s,R-s);
  return 10*rt>=R&&10*r>=R&&5*r<=2*R;
 };
 if(A<=4*k)ok=test(3*A);
 else for(let z=0;z<=D/20;z++)if(test(z)){ok=true;break}
 if(!ok)throw Error([k,A]);collar++;
}
if(collar!==404)throw Error("collar");
```

Archive connections: [S410 composite radial capacities](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) provide the quotient-unit fiber, [S420 two-extra grid reduction](https://github.com/eliottcassidy2000/each-problem/commit/d41f125f41bda27715428c0fa058c38e4c200a2f) keeps both half-turn phases, and the [Gauss gcd component deck](https://github.com/eliottcassidy2000/each-problem/commit/0eebf8b8a595d69d432c993cc0cc557f4a822672) motivates paying the partial gate using a physical moderate interval, not a total density assumption.
