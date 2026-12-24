# Even-reserve secondary seam: a true smaller-join gate

Second pass index 5431. [Frozen ZRC true-seam audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md); [odd-reserve spill](https://github.com/eliottcassidy2000/each-problem/commit/c7dbd01bf9d28e6189b3b143cf9648fe74375e62). Let S be true positive Syracuse. Write n=2^(m+1)q−1, q odd, a=3^m q; v=v2(a−1)=2k≥2, z=(a−1)/4^k. At the first cooled root S^(m+1)(n)=1+3·2^(2k−1)z. After k−1 exact shifted quarterings the root reaches y=1+2·3^k z, at step m+k. This is the even-reserve exit, unlike the odd-reserve exit with exponent two.

Let p'=3^k z=(y−1)/2, w=v2(p'+1), q'=(p'+1)/2^w. Then y=2^(w+1)q'−1 lies on a new ascending rail. By applying the original *true* good-seam identity to this new rail, if v2(3^w q'−1)=1 then
```
S^(w+1)(y)=S^(w+1)(p').
```
This gives a genuine common future for n and p', without projecting any true edge. It excludes n as a minimal counterexample whenever p'<n, i.e.
(2^(m+1)4^k−3^(m+k))q > 4^k−3^k.
Direct descent at the exit y<n instead needs
(2^(m+1)4^k−2·3^(m+k))q > 2(4^k−3^k).
These follow by substitution, and require actual q rather than average drift. For fixed m,k, exactly half the admissible q class has the secondary good seam: z ranges over the positive odd members of one class mod 3^m; each w has geometric half-density; conditional on w the odd q' runs uniformly mod4 by CRT. The further restriction q≠0 mod3 is independent of these binary classes.

For m=1,2,3,4 sufficient thresholds K for p'<n at every q are respectively 1,1,2,4; sufficient J for direct y<n are 2,3,5,6. At the listed initial k, evaluate the displayed inequality at q=1 (positive coefficient). For larger k the sufficient equivalent bound at q=1 follows by monotonic 4/3 growth: p'<n at q=1 iff (N−1)4^k > 3^k(3^m−1), with N=2^(m+1). The direct y<n at q=1 similarly iff (N−2)4^k >2·3^k(3^m−1). A positive strict inequality at q=1 also makes the slope coefficient positive, so it propagates to all q. No universal threshold below K/J is asserted.

**Density improvement.** Starting from the prior 19/192 bound, additional disjoint profiles with q≠0 mod3 are:
- m=1,k=1 secondary good; m=2,k=1,2 secondary good (mass 13/384).
- m=3,k≥2 secondary good and m=4,k≥4 secondary good (mass 1/576+1/18432).
- m=3,k≥5 and m=4,k≥6 secondary *bad* but directly below n (mass 1/36864+1/294912).
The total uses exact conditional masses P(m)=2^(−m−1), P(v=2k|m)=2^(−2k), P(good|m,k)=1/2, CRT factor 2/3. The remaining local minimality-profile upper bound is 6221/98304 of odd starts (6221/196608 of all positive starts), about 6.328% of odds. This is a density of a specified set of unresolved local induction profiles, not the density of divergent trajectories and not a proof of Collatz. In particular low even reserves with secondary bad seams remain.

Replay all odd q<10000 for m=1..4. There are 2,147 accepted certificates under these K,J rules (including overlap with prior gates): 1,620 actual common-future joins, 527 direct drops.
```javascript
let N=0,joins=0,drops=0;
function v2(x){let n=0;while(x%2n===0n){x/=2n;n++}return n}
function S(x){let y=3n*x+1n;return y/2n**BigInt(v2(y))}
for(let m=1;m<=4;m++)for(let q=1n;q<10000n;q+=2n){
 let a=3n**BigInt(m)*q,v=v2(a-1n);if(v%2||v<2)continue;
 let k=v/2,z=(a-1n)/2n**BigInt(v),y=1n+2n*3n**BigInt(k)*z,n=2n**BigInt(m+1)*q-1n,x=n;
 for(let i=0;i<m+k;i++)x=S(x);if(x!==y)throw Error('spill');
 let K=[0,1,1,2,4][m],J=[0,2,3,5,6][m];
 if(k>=J){if(y>=n)throw Error('drop');drops++;N++;continue}if(k<K)continue;
 let p=(y-1n)/2n,w=v2(p+1n),q1=(p+1n)/2n**BigInt(w);
 if(v2(3n**BigInt(w)*q1-1n)!==1)continue;if(p>=n)throw Error('parent');
 let a1=y,b1=p;for(let i=0;i<w+1;i++){a1=S(a1);b1=S(b1)}if(a1!==b1)throw Error('join');
 joins++;N++;
}
if(N!==2147||joins!==1620||drops!==527)throw Error('counts');
```
Three archive lenses: [affine endpoint-content laws](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [composable descent packets](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). Compare [the peer's exact two-branch trade components](https://github.com/eliottcassidy2000/each-problem/commit/4525a05c39c44c316376df18ac1ae37e3cdb626b): a local-looking move requires the actual endpoint equality, not just equal occupancy.