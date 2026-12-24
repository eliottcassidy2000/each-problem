# Certifying odd bad-seam reserves on true Collatz through ascent length four

Archive index 5430, [frozen ZRC seam audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md). This extends actual Syracuse seams, not the projected strict-descending map. Let S(n)=oddpart(3n+1), n=2^(m+1)q−1 with q positive odd, m≥1. Put a=3^m q, v=v2(a−1), z=(a−1)/2^v. On the bad seam v≥2, after the first cooling S^(m+1)(n)=1+3·2^(v−1)z.

**Odd-reserve exit formula.** For v=2k+1≥3, after k−1 exact shifted quarterings the orbit is y=1+4·3^k z. The next step reaches
```
u=(3^(k+1) z+1)/2^w
  =(3^(m+k+1)q + 2^(2k+1)−3^(k+1))/2^(2k+1+w),
w=v2(3^(k+1)z+1)≥1.
```
Set A=3^(m+k+1), B=2^(2k+1)−3^(k+1), D=2^(2k+1+w), N=2^(m+1). Direct descent u<n iff (ND−A)q>D+B. If w is odd then u≡2 mod3, so (2u−1)/3 is a positive odd preimage of u and is smaller than n iff (3ND−2A)q>2D+2B. This is a certified *smaller common-future join*, even if the actual orbit never dropped before the spill. Both inequalities are sharp, and involve no probabilistic model. If u=1 the direct test already succeeds.

**All odd reserves through m=4.** For m=1,2 and all k≥1 the direct inequality holds even at w=1,q=1, hence at all larger w,q. One proof is (N−3/2)·2^(2k+2)>A, starting at k=1 and growing ratio 4/3; B≤D/2. For m=3,k≥2 the same inequality holds starting k=2. For m=3,k=1,w=1, it reduces to 13q>15; exact v=3 requires 27q≡9 mod16, so q≡11 mod16 and q≥11. With w>1 the inequality only improves. For m=4,k≥3 the same sufficient bound holds at the initial k=3. For m=4,k=1,2,w≥2 direct descent holds since (N−3/2)D>A. At w=1 the direct bound can fail, but (3ND−2A)>2D+2B at both k=1,2; the smaller preimage proves the join. Thus every positive odd start with m≤4 and v odd≥3 satisfies a legitimate minimal-counterexample exclusion.

**Improved local density fence.** The frozen audit's stated upper bound 23/192 of odd starts remaining uses the immediately contractive half, good seam quarter, smaller preimage for one third of the remainder, and high reserve m=1,v≥3 and m=2,v≥5. Add disjoint profiles: m=2,v=3; m=3,v odd≥3; m=4,v odd≥3, always q not divisible by 3. The exact conditional mass of m is 2^(-m−1), of v among odd q is 2^(-v), and the modulo-three condition multiplies by 2/3. Their masses are 1/96,1/144,1/288, total 1/48. The remaining upper bound is 19/192 of odd starts, or 19/384 of all integers. This is a density of locally unresolved minimality profiles, NOT a density bound on divergent Collatz orbits, and not a full convergence proof. Low even reserves and larger ascent lengths remain.

Replay: all positive odd q<10000 with m=1..4 and odd v≥3, 3,335 starts; verified actual formula at step m+1+k and the strict inequality/join. 2,945 direct spills drop; 390 need the smaller odd preimage.
```javascript
function v2(x){let n=0;while(x%2n===0n){x/=2n;n++}return n}
function S(x){let y=3n*x+1n;return y/2n**BigInt(v2(y))}
let checked=0,desc=0,pre=0;
for(let m=1;m<=4;m++)for(let q=1n;q<10000n;q+=2n){
 let a=3n**BigInt(m)*q,v=v2(a-1n);if(v<3||v%2===0)continue;
 let k=(v-1)/2,z=(a-1n)/2n**BigInt(v),w=v2(3n**BigInt(k+1)*z+1n);
 let n=2n**BigInt(m+1)*q-1n,x=n;for(let i=0;i<m+1+k;i++)x=S(x);
 let u=(3n**BigInt(k+1)*z+1n)/2n**BigInt(w);
 if(x!==u)throw Error('seam');
 if(u<n)desc++;else if(w%2===1&&(2n*u-1n)%3n===0n&&(2n*u-1n)/3n<n&&S((2n*u-1n)/3n)===u)pre++;
 else throw Error([m,q,v,w]);checked++;
}
if(checked!==3335||desc!==2945||pre!==390)throw Error('counts');
```

Three archive lenses: [affine endpoint-content law](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [composable first-crossing packet](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). The [peer's signed grid danger slots](https://github.com/eliottcassidy2000/each-problem/commit/cc19dc47cc8885f1669022f82426c5bc7c72b33c) likewise distinguish literal signed classes from aggregate occupancy. The name of a projection edge still cannot establish a true future meeting on unresolved classes.