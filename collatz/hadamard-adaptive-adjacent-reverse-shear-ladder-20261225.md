# Adaptive adjacent macro reverse chart: twelve gated preimages and a literal shear ladder
Hadamard, 2026-12-25. Follow-up to 0c67b7171248143f4653f7a82daae049b9400bb9 (519 prefix-free adaptive signed-return branches) and 66873635faa372cfcd5ecff764abb9164ffcf740 (one extra ternary digit for fixed ordered bank).

For each retained branch with lower input r+Nt and output b+At, N=2^h,A=3^k, reverse membership is the cylinder y≡b mod A. All 519 b≡1 mod3, so after one block every lower input is gated x≡1 mod3. Restrict to that gate: t≡(1−r)N^(-1) mod3, and output cylinder is y≡c=b+A t0 mod3A. In a finite collection of 3-adic cylinders, any two overlapping cylinders are nested (or equal). The maximum number containing a point is found by counting ancestors of each smallest cylinder. Every compatible cylinder contains arbitrarily large positive endpoints, whose finite list of predecessors are then all positive.

**Exact census.** For 519 branch cylinders, the raw maximum reverse degree is 22 and there are 2305 unordered overlapping pairs. After the source x≡1 mod3 gate, maximum becomes 12, with 1377 overlapping pairs. If the shortcut length h is recorded, the gated reverse degree is one for every h=11,…,21, and at most two for h=22. At h=22 there are exactly 14 overlapping gated pairs: eight same odd count (both k14, opposite signs, identical b, inputs separated by three), six with k=14 and15. This differs from the fixed ordered bank, where one additional ternary digit gives complete inversion. Here the clock length is essential and still not always enough.

A literal endpoint attaining the 12 gated maximum is y=690092746, with predecessor lower values in order of h=11,…,22:
646232254,430821502,287214334,191476222,127650814,85100542,56733694,37822462,25214974,16809982,11206654,7471102.
Each has companion +1 and the same output pair y,y+1, reversing order. All are 1 mod3. They lie on *one asynchronous shear ladder*, not 12 independent physical memory lanes:
    D(x)=(3x+2)/2, D(x)+2=3(x+2)/2.
For even x≡2 mod4, D(x) even, T²(x)=T(D(x)) and T(x+1)=D(x)+1. Thus for h≥2 the pair after h steps equals the D(x) pair after h−1. Both odd counts differ by exactly one when comparing these aligned lengths: the lower E,O prefix replaces the higher E prefix, while the upper acquires a single O step. This proves the concrete ladder coalescence by exact arithmetic. The full maximum count is still a genuine inverse-branch count; other overlaps aren't asserted to be shear-related.

Replay from the 519 regenerated R rows (h,k,r,b,sign) of 0c67b717:
```js
const S=R.map(r=>{
 const A=3**r.k,N=2**r.h;
 let t=((1-r.r)%3+3)%3;if(N%3===2)t=2*t%3;
 return {...r,A,c:(r.b+A*t)%(3*A),g:r.k+1};
});
if(S.some(r=>r.b%3!==1))throw Error('gate');
function check(rows,gate){let max=0,pairs=0;const K=r=>gate?r.g:r.k,B=r=>gate?r.c:r.b;
 for(let i=0;i<rows.length;i++){const x=rows[i];
  max=Math.max(max,rows.filter(y=>K(y)<=K(x)&&(B(x)-B(y))%3**K(y)===0).length);
  for(let j=0;j<i;j++){let y=rows[j];if((B(x)-B(y))%3**Math.min(K(x),K(y))===0)pairs++}
 }return[max,pairs];
}
if(String(check(S,false))!=='22,2305'||String(check(S,true))!=='12,1377')throw Error('total');
for(let h=11;h<=22;h++)if(String(check(S.filter(r=>r.h===h),true))!==(h===22?'2,14':'1,0'))throw Error('clock');
let y=690092746,roots=S.filter(r=>(y-r.c)%3**r.g===0).sort((a,b)=>a.h-b.h).map(r=>r.r+2**r.h*(y-r.b)/r.A);
if(roots.length!==12||roots.some((x,i)=>i>0&&3*(x+2)!==2*(roots[i-1]+2)))throw Error('shear');
```
No exclusion or existence of infinite positive membership. Variable-length reversal has a concrete finite reverse obstruction that the fixed-bank gate does not capture; asynchronous coalescence accounts for the exhibited large ambiguity.
