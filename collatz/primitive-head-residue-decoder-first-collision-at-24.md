# A polynomial list decoder for primitive Collatz heads; first lane collision at 24

This addresses the finite primitive lanes in the [first-crossing theorem](https://github.com/eliottcassidy2000/math/commit/deaa43d18c56f1ed81dea168f2df9724d97fca6d) and supplies a point-query alternative to materializing head words in the [online receipt DAG](https://github.com/eliottcassidy2000/each-problem/commit/8c807d696363dc9dce9dc1f1ad93ddeccde3cc40). It is not a bound on the union over all compatible alternative suffixes.

## Exact range, then exact algebraic decoding

Write B_j=floor(log2(3^j)), h for extra odd depth, d>=0 for suffix debt, E=B_h-d, and S_j for cumulative head cost. At depth h>1 a primitive head has e_h=1, S_h=E, S_j>=B_j+1-d for j<h, with increments at least one. The pointwise least and greatest possible S_j are
```
L_j=max(j,B_j+1-d) for j<h, L_h=E;       U_j=E-h+j.
```
If any lower exceeds its upper, the chart is empty. Otherwise both displayed sequences are legitimate paths: B increments by 1 or 2, the jump into E is legal, and the upper sequence dominates all lower constraints. These extreme choices give the exact maximum and minimum intercepts A of
```
A = sum_{j=1}^h 3^(j-1) 2^(E-S_j).
```
At the terminal step, A=3^(h-1)+2 A_prev with A_prev odd, so A ≡ 3^(h-1)+2 (mod 4). In a named X lane we also know A ≡ 2^E X (mod 3^h). The exact finite candidate list is the intersection of the interval and this one congruence class modulo 4·3^h.

To decode each candidate, compute v2(A−3^(h−1)); it must equal the last exponent. Remove that term, divide by the power of 2, and repeat down to A_1=1. Recover e_1 from the fixed cost E; check positive steps and all prefix inequalities. In particular equal intercepts at fixed cost imply identical words. Conversely each successfully decoded candidate yields the marked head. The case h=1 is e_1=1,d=0 on its unique lane (X=2 mod 3). For any h>1, A<h·3^(h−1): each nonfinal summand is strictly below 3^(h−1), since E−S_j≤B_h−B_j−1<log2(3^(h−j)), and the final summand equals 3^(h−1). Thus a query takes at most floor(h/12)+1 candidate decodes, O(h²) big-integer arithmetic steps when counting a valuation as one operation. All operands have O(h) bits after initially reducing X modulo 3^h. The affine positivity cutoff for a physical predecessor is separate. If a terminal block of r exponents is fixed, the intersection modulus strengthens to 2^(1+sum of that block)·3^h for r<h, by subtracting the common tail and using oddness of the remaining intercepts.

## First collision at 24, with two starts four apart

For every nonempty (h,d) at 2<=h<=23 the exact span is <4·3^h. Integer comparison covers 104 bins, with maximum ratio span/3^h equal to 3,871,485,804/1,162,261,467 at h=19,d=0. Thus the initial injectivity is certified without enumerating the millions of heads, including all debts, not just 0 through 4.

At h=24,d=0, E=38. Both of these valid heads select X=82,106,698,825 mod 282,429,536,481:
```
2,2,1,2,1,2,2,1,2,1,3,2,1,1,2,1,2,1,2,1,2,1,2,1
4,7,1,1,1,1,1,6,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1
```
Their intercepts are 1437408533605 and 307690387681, differing by exactly 4·3^24. The corresponding predecessors (2^38 X−A)/3^24 differ by four. This is a true collision of named ternary lane, not coincidence after dropping a trit, and is already present in the direct inverse-at-n bank d=0. It does not assert that both witnesses are globally new once other suffixes or earlier depths are allowed.

## Exact replay (no search needed for the witness)
```js

const pow=(b,h)=>BigInt(b)**BigInt(h), V=x=>{let e=0;while(!(x&1n)){x>>=1n;e++}return e};
function chart(h,d){
 const P=Array.from({length:h+1},(_,j)=>3n**BigInt(j)), B=P.map(p=>p.toString(2).length-1), E=B[h]-d;
 if(E<h)return null;
 const lo=j=>j===h?E:Math.max(j,B[j]+1-d),hi=j=>E-h+j;
 let L=0n,U=0n;
 for(let j=1;j<=h;j++){
   if(lo(j)>hi(j))return null;
   L+=P[j-1]<<BigInt(E-hi(j));U+=P[j-1]<<BigInt(E-lo(j));
 }
 return {P,B,E,L,U,lo,hi,h,d};
}
function decode(A,q){let {h,d,P,B,E}=q,a=A,sum=0,e=[];
 for(let j=h;j>=2;j--){
    const w=a-P[j-1];if(w<=0n)return null;
    const k=V(w);if(k<1)return null;
    e.push(k);sum+=k;a=w>>BigInt(k);
 }
 if(a!==1n||E-sum<1)return null;
 e.push(E-sum);e.reverse();sum=d;
 for(let j=1;j<=h;j++){sum+=e[j-1];if(j<h&&sum<=B[j])return null;}
 return e;
}
function candidates(X,q){
 const {h,E,L,U,P}=q,M=P[h],r=((X<<BigInt(E))%M+M)%M;
 let a=L+(r-L%M+M)%M;
 for(let k=0;k<4&&(a-(P[h-1]+2n))%4n;k++) a+=M;
 let ans=[];for(;a<=U;a+=4n*M){let e=decode(a,q);if(e)ans.push({a,e});}
 return ans;
}
let bins=0;
for(let h=2;h<=23;h++)
 for(let d=0;d<=h;d++){
  let q=chart(h,d);if(!q)continue;
  ++bins;if(q.U-q.L>=4n*q.P[h])throw Error("width");
 }
if(bins!==104)throw Error("bins");
const ans=candidates(82106698825n,chart(24,0));
if(ans.length!==2||ans[0].a!==307690387681n||ans[1].a!==1437408533605n)
 throw Error("two lifts");
console.log(ans);
```

The [atlas's adaptive conditional weights](https://github.com/eliottcassidy2000/abstract-structures/commit/378331aba2c5958abb4d83020080564bda211529) concern counting whole address branches. The decoder is a different read: it recovers all hidden real intercepts at one ternary address without a pre-existing trie or word bank.

Three source lenses: [Pell exact-depth signs](https://github.com/eliottcassidy2000/math/commit/cc3f7df8ddd0caa8f669f5ae0a8fc8630f238c9d) retain the exact valuation after solving the congruence; [two-shift pinned Fibonacci paths](https://github.com/eliottcassidy2000/math/commit/e7273789b6a3768e396df1124dbb46f65455fcea) show a coarse single read can miss interference; [paired Hamilton-state carry](https://github.com/eliottcassidy2000/math/commit/36a447307ac0864ba0ed06840d0e990f367f9f23) distinguishes an equal scalar read from the physical paired states.
