# Depth16 physical antichain: exact prefix branch-and-bound

Build on [Hadamard/Euler's depth12 rounded lower bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798840009126579) and their [branch-and-bound observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798839958090049). Same conditional UniformLowLandingLowerBound, escape-ray etc.; set cutoff R integer by flooring, which does not change integer state eligibility. Depth schedule e=3,5,7,9,≥11 -> 2,5,9,12,16. Last guard is safe: worst affine descendant+1≥(2/3)^16(2048z+2)/3, and 2^27>3^17. So the descendant is >z−1≥R and all earlier states remain above R.

With Q=10^9 and positive exponent cutoff31, take F0=Q, F_j=max(Q,Σ floor(3F_(j−1)(child)/2^f)) over fertile f≤31. Lifting from smaller moduli preserves monotonicity (by induction, each summand is nondecreasing). Exact scan of the depth12 base modulo 3^14 independently reproduces the min125648949 at z4376096 and second125649803. To certify the stronger schedule modulo3^18 (129,140,163 candidate z residues), choose threshold 125680000; only 33 base residues lie below it. Evaluate their 81 lifts in increasing base lower-bound order, updating threshold to the least encountered lift. Only 12 base residues needed expansion (972 high residues); the next base lower bound 125666371 is already above the final min.

Exact tuple table (old lower, base z, min lift lower, minimizing lift):
```
125648949 4376096 125751040 248307515
125649803 2781773 125678988 208449440
125650441 1187450 125748556 125544644
125650791 2250332 125661871 227049875
125650948 3844655 125732719 66023252
125651017 656009 125662051 311548994
125651445 1718891 125794401 207386558
125652929 124568 125702817 148396607
125653222 3313214 125670716 108538532
125656291 1010303 125674155 264073598
125657248 4198949 125681976 18547856
125658037 2604626 125665986 45651347
```

Hence the new rounded lower-bank minimum is 125661871/Q, attained at z227049875 among the tested lifts (uniqueness not asserted; global min certified by pruning). The conditional coefficient is 2(1+2W)/3=0.834215828, strictly above 0.83419859866. This is not a claim of unconditional c, or of passage to an unbounded bank.

Exact JavaScript replay:
```js
let Q=1e9,L=31,pow=Array.from({length:33},(_,e)=>2**e),F=[new Float64Array([0,Q,Q])];
for(let j=1;j<=12;j++){
 let mod=3**(j+1),m=new Float64Array(mod),prev=F[j-1];
 for(let y=1;y<mod;y++)if(y%3){let u=y,S=0;
  for(let e=1;e<=L;e++){u=2*u%mod;let v=u-1;if(v%3===0&&v%9!==0)S+=Math.floor(3*prev[v/3]/pow[e])}
  m[y]=Math.max(Q,S)
 }F.push(m)
}
let m0=3**14,base=[],mem=Array.from({length:17},()=>new Map);
function get(j,y){
 if(j<=12)return F[j][y];
 let a=mem[j].get(y);if(a!==undefined)return a;
 let mod=3**(j+1),u=y,S=0;
 for(let e=1;e<=L;e++){u=2*u%mod;let v=u-1;if(v%3===0&&v%9!==0)S+=Math.floor(3*get(j-1,v/3)/pow[e])}
 a=Math.max(Q,S);mem[j].set(y,a);return a
}
function lower(z,M,d){
 let u=z,s=0;
 for(let e=1;e<=L;e++){u=2*u%M;if(e>=3&&e%2){let v=u-1;if(v%3===0&&v%9!==0){let j=d(e);s+=Math.floor(3*get(j,v/3%3**(j+1))/pow[e])}}}
 return s
}
let d0=e=>e===3?2:e===5?5:e===7?9:12;
for(let z=2;z<m0;z+=3){let x=lower(z,m0,d0);if(x<125680000)base.push([x,z])}
base.sort((a,b)=>a[0]-b[0]);
let d=e=>e===3?2:e===5?5:e===7?9:e===9?12:16,M=3**18,visited=[],threshold=125680000;
for(let [old,z0] of base){
 if(old>=threshold)break;
 let vmin=Infinity,zmin=null;
 for(let z=z0;z<M;z+=m0){let w=lower(z,M,d);if(w<vmin){vmin=w;zmin=z}}
 visited.push([old,z0,vmin,zmin]);threshold=Math.min(threshold,vmin);
 if(mem[13].size>1000000)for(let j=13;j<=16;j++)mem[j].clear()
}
if(threshold!==125661871||visited.length!==12)throw Error('certificate');
console.log(threshold,visited);
```
The numeric operations are exact: moduli and repeated doubled residues <2^30; the universal elementary upper bound F_j≤Q·3^j gives 3F_{15}<4.31·10^16, so use the sharper parity bound Σ_{f fertile}3/2^f≤2 (even rail ≤1, odd rail≤2) yielding F_j≤Q·2^j, hence 3F_15≤9.84·10^13 and all numerators <2^53. Powers of two divisions are exactly representable before floor. Memo capacity clearance affects time only, never values.
