# First nonlocal threshold split of AP and V* despite identical maximal time deck (S586)

Source [S586/HYP-2119](https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31) compares the two fourteen-runner tight banks
    A={1,...,13}, B={1,...,11,13,24}.
They have identical exact six-point time deck at theta0=1/14, and the peer [critical smoothing result](https://github.com/eliottcassidy2000/each-problem/commit/d36ac0285dbe6842e837ba607cc462151b101553) shows their limiting active-wall leakage profiles agree. Here we determine the first threshold at which the actual unsmoothed safe sets separate, with exact volume difference.

Let f_S(t)=min_{v∈S}||vt|| and X_S(theta)={t:f_S(t)≥theta}. **Theorem.** For every theta>2/29, X_A(theta)=X_B(theta). At theta=2/29 the B set has exactly two additional isolated points 12/29 and 17/29. On the entire open shelf 2/31<theta<2/29,
    X_B(theta) = X_A(theta) disjoint_union I_theta disjoint_union (1−I_theta),
    I_theta=[12/29−(2/29−theta)/5, 12/29+(2/29−theta)/24].
Therefore the exact safe-volume difference on that shelf is
    |X_B(theta)|−|X_A(theta)|=(29/60)(2/29−theta).
This identifies a literal next nonlocal level (2/29), below but close to the common maximal threshold 1/14. It is a statement about two named speed banks, not global spectral gaps.

**Exact finite piecewise-affine proof.** By reflection t→1−t restrict to [0,1/2]. The union of the fourteen speed labels U=A∪B gives a rational partition consisting of all 0,1/2, all i/(2v) in this interval (tent cusps), and all j/(v+w),j/|v−w| in this interval for distinct v,w∈U (all possible tent-equality crossings). This has exactly 225 distinct points. Between consecutive breakpoints each f_A and f_B is affine, with an active owner fixed in that open cell; every equality or active-switch is included, since each local tent expression is ±v t+integer. The two minima can therefore be compared by exact midpoint and endpoint evaluation. The following complete certificate enumerates the partition, and on every open cell with differing functions finds the largest value of either at its endpoints. All unequal cells have top≤2/31 EXCEPT these two:
    [7/17,12/29]: A owner12, B owner5;
    A endpoints 1/17,1/29; B endpoints 1/17,2/29.
    [12/29,5/12]: A owner12, B owner24;
    A endpoints 1/29,0; B endpoints 2/29,0.
These two adjacent cells give the unique B-only peak in the half circle, and neither reaches theta>2/31 for A (1/17<2/31). On the first B line the slope is +5; on the second it is −24. Their endpoint heights outside the peak are below2/31. Hence clipping the two lines at the stated threshold gives precisely I_theta. Reflect for the other additional interval. At theta=2/29 only the peak itself remains; above it neither cell contributes a difference. On all other cells equality of the superlevel indicators follows from either identical affine functions or both values≤2/31. Continuity handles isolated breakpoints.

**Reproduction (exact BigInt rationals).**

```js
function gcd(a,b){return b===0n?a:gcd(b,a%b)}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);return[a/g,b/g]}
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0},
 max=(a,b)=>cmp(a,b)>=0?a:b, str=a=>a[0]+"/"+a[1];
const U=[...Array.from({length:13},(_,i)=>i+1),24],A=U.filter(x=>x!==24),B=U.filter(x=>x!==12);
function val(t,v){let p=t[0]*BigInt(v)%t[1];return Q(p>t[1]-p?t[1]-p:p,t[1])}
function vv(t,S){return S.map(v=>[v,val(t,v)]).sort((a,b)=>cmp(a[1],b[1]))[0]}
let pts=new Map();function addp(p){pts.set(str(p),p)}
addp(Q(0));addp(Q(1,2));
for(let v of U)for(let i=0;i<=v;i++)addp(Q(i,2*v));
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)
 for(let d of [U[i]+U[j],Math.abs(U[i]-U[j])])
  for(let k=0;k<=Math.floor(d/2);k++)addp(Q(k,d));
let P=[...pts.values()].sort(cmp),topCells=[];
if(P.length!==225)throw Error("partition");
for(let i=1;i<P.length;i++){
 let a=P[i-1],b=P[i],m=Q(a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]);
 let [va,ga]=vv(m,A),[vb,gb]=vv(m,B);
 if(cmp(ga,gb)===0)continue;
 let aa=vv(a,A)[1],ab=vv(b,A)[1],ba=vv(a,B)[1],bb=vv(b,B)[1];
 let top=max(max(aa,ab),max(ba,bb));
 if(cmp(top,Q(2,31))>0)topCells.push([str(a),str(b),va,vb,str(aa),str(ab),str(ba),str(bb)]);
}
const expected=[["7/17","12/29",12,5,"1/17","1/29","1/17","2/29"],
                ["12/29","5/12",12,24,"1/29","0/1","2/29","0/1"]];
if(JSON.stringify(topCells)!==JSON.stringify(expected))throw Error("split");
console.log(topCells);
```

This is a direct next-level observable that distinguishes the full two banks while the critical local six-owner profile is still identical. It complements, but is not the same as, calculating the first nonlocal term of an independently smoothed convolution kernel: the latter can also see remote inactive runner phases near existing maxima. A universal scalar nearest-gap observer cannot recover this additional peak without an actual speed or named active-wall read.

Connections: [S586 certificate-bearing extremality](https://github.com/eliottcassidy2000/math/commit/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31), [S571 AP Farey time wall](https://github.com/eliottcassidy2000/proven-conjectures/commit/830708767d726a7612e72e697c3788d36dfb12b9), [S579 sharp second maximin among actual banks](https://github.com/eliottcassidy2000/proven-conjectures/commit/7662d78126835e129ac9e64e2e639c0bd12e9589), and [peer critical leakage theorem](https://github.com/eliottcassidy2000/each-problem/commit/d36ac0285dbe6842e837ba607cc462151b101553). The same maximal deck and nearby local shape can conceal a new remote contact whose marked owner is different, exactly the first-hit distinction also observed in signed Collatz and Gilbreath work.
