# S204 — Exact all-height two-tail AP-core first-component classification

[Source S204](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70659) proves the one-tail AP12 puncture; this extends its next target to two tails. Fix N≥10, Q=N−2, ρ=1/N, row V={1,…,Q−1,m,n} with Q≤m<n. Its first core-safe open interval is
I=(ρ,(Q+1)/((Q+2)(Q−1))).
Throughout I all core distances exceed ρ.

**Theorem.** There is a strict witness in I except precisely
* (m,n)=(Q,Q+1) (ordinary AP);
* m=Q+1, n=kQ with 2≤k≤floor((Q−1)/2).

This is an infinite all-order reduction of two-tail rows to a known single-hole AP chart, not a global LRC proof.

### 1. Large-tail cutoff

Length L=2/[N(Q−1)]. On any interval of length L, speed v has bad measure ≤2L/N+2/(Nv), by splitting into full periods and one leftover. Hence m≥Q(Q+1) is certainly rescued, as is any m>2(Q−1)N/(N−4): union of the two bad measures is at most 4L/N+4/(Nm)<L. Since Q≥8, residual m≤2Q+6+8/(Q−2)≤2Q+7<3(Q+1) and m<Q(Q+1).

### 2. Two punctures

Both t=1/Q and t=1/(Q+1) belong to I. Unless one tail is divisible by each denominator, a puncture is already strict. Suppose both are blocked.

Use this steering rule: if the larger tail n is a multiple of q and m is not, then at t0=1/q the second tail can be made strictly safe by moving slightly farther than ρ/n, while the first tail moves by at most ρ+o(1). Choose the direction toward the center of its fractional part. Its initial distance is ≥1/q>ρ, and crossing 1/2 by ≤ρ leaves it >ρ (N≥10). If both directions are available, rescue is automatic.

* A tail divisible by both Q and Q+1 is at least Q(Q+1), so cannot be m by the cutoff. If n is such a tail, choose q∈{Q,Q+1} not dividing m. Both directions fit: left/right radii at 1/(Q+1) are 1/[N(Q+1)] and (Q+3)/[N(Q−1)(Q+1)], and at 1/Q are 2/(NQ) and 2/[NQ(Q−1)]. Every one is strictly greater than ρ/n.
* Otherwise one tail is a multiple of Q and the other Q+1. If larger n is a multiple of Q+1 and n≥2(Q+1), both directions fit by the same radii. If n=Q+1 then m=Q: ordinary AP.
* Remaining n=kQ with m a multiple of Q+1, necessarily m=Q+1 or 2(Q+1) by cutoff. If k>(Q−1)/2, the right radius at 1/Q is strictly bigger than ρ/n, and left radius always fits, so steering works. If m=2(Q+1), k≥3, steer left at 1/Q even though the other distance initially decreases: m's initial fractional part is 2/Q, and the loss is 2(Q+1)/(kQN), leaving >ρ since 2(Q+1)/k<Q+4.
* Only m=Q+1,k≤floor((Q−1)/2) remains.

### 3. Genuine local obstruction

For m=Q+1 its strict portion of I starts at t_A=(Q+3)/[N(Q+1)]; there is no strict portion to the left of this inside I because the left endpoint is (1−ρ)/m. Relative to 1/Q, the two radii of (t_A,R) are 2/[NQ(Q+1)] and 2/[NQ(Q−1)]. For n=kQ, all phases on that interval remain within ρ of the integer k iff 2k≤Q−1. Thus no strict witness exactly on the residual family. The AP obstruction is immediate by the N-point circle pigeonhole (including the stationary runner).

### 4. N14 exact global closure and computational controls

At N14 local exceptions are (12,13), (13,24),(13,36),(13,48),(13,60). Of these, (12,13) and (13,24) are actual globally tight rows: exact interval sweep over [0,1/2] yields no strict cell, and 1/14 attains ρ. The other three have strict actual witnesses respectively t=17/41,22/53,27/65 (min distances 3/41,4/53,5/65). Thus every AP11+two-tail row has strict maximum except these two boundary rows, all unbounded integer heights covered. This is consistent with the prior one-hole AP rigidity S51/S55, and no claim about other cores follows.

Replay verifies 397156 exact pairs across N10..30 within the finite cutoffs m≤floor(2(Q−1)N/(N−4)), n≤2(Q−1)Q. The latter follows in this finite baseline: mL≤4/(N−4)<1−2/N for N≥10, so at most one bad m interval intersects I. At least one good piece has length ≥(L−2/(Nm))/2≥1/[N(Q−1)Q]. For n>2(Q−1)Q a single bad n interval is shorter, hence cannot cover that piece. The analytic theorem above does not need this secondary cutoff.

```js
function safe(V,N,L,R){let [l,ld]=L,[r,rd]=R,pts=[L,R];for(let v of V)for(let j=Math.max(0,Math.floor(v*l/ld)-1);j<=Math.min(v,Math.ceil(v*r/rd)+1);j++)for(let e of [-1,1]){let a=N*j+e,b=N*v;if(a*ld>l*b&&a*rd<r*b)pts.push([a,b])}pts.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);for(let i=1;i<pts.length;i++){let [a,b]=pts[i-1],[c,d]=pts[i];if(a*d===c*b)continue;let x=a*d+c*b,y=2*b*d;if(V.every(v=>{let u=v*x%y;return N*Math.min(u,y-u)>y}))return [x,y]}return null}
let count=0;
for(let N=10;N<=30;N++){let Q=N-2;
 for(let m=Q;m<=Math.floor(2*(Q-1)*N/(N-4));m++)for(let n=m+1;n<=2*(Q-1)*Q;n++){
 count++;let fail=!safe([m,n],N,[1,N],[Q+1,N*(Q-1)]);
 let pred=(m===Q&&n===Q+1)||(m===Q+1&&n%Q===0&&n/Q<=Math.floor((Q-1)/2));
 if(fail!==pred)throw Error(JSON.stringify({N,m,n}));
 }}
for(let [m,n] of [[12,13],[13,24],[13,36],[13,48],[13,60]])console.log({m,n,w:safe([...Array.from({length:11},(_,i)=>i+1),m,n],14,[0,1],[1,2])});
console.log(count);
```

### Transfer

S34 common safe interval plus outsiders, S42 one-replacement arithmetic rigidity, S55 exact AP swap extrema, and S204's puncture atlas inform the proof. Riemann S255's named local component radii replace the naive phase scalar: here the two directional radii are explicit and jointly priced. Euclid S30's common-phase fragmentation law likewise supplies a uniform two-tail measure cutoff but not the exact residual family. The exact puncture-and-steer rule is the stronger local repair. Next extend AP(N−4) and three outsiders; a single puncture may require synchronized recovery of two divisible tails.
