# Negative Pell lower rivals: long asynchronous separation and exact rise clock

Direct Collatz lane, 2026-12-26. Motivated by the ongoing static algebraic carrier discussion. We keep the two actual positive integer tracks, rather than a formal symbolic path. This does not prove divergence, convergence, or Turing completeness.

Let T(x)=x/2 if x even and (3x+1)/2 if x odd. Let x_k+y_k sqrt(2)=(1+sqrt(2))^(2k+1), k>=0. Then x_k^2−2y_k^2=−1; for k>=1, 1<y_k<x_k.

## 1. A height-linear no-meeting deadline

More generally, for positive x,y with x²−2y²=−1, if y>3·9^R then T^r(x)≠T^s(y) for every 0<=r,s<=R, with no synchronization assumption.

Proof: Write 2^r T^r(x)=3^a x+c_r for the actual parity word, and similarly 2^s T^s(y)=3^b y+c_s. The nonnegative carries satisfy c_r<=3^r−2^r: inductively an even step leaves the numerator's constant unchanged, and an odd step replaces it by 3c_r+2^r. If there were a meeting, multiply by the larger dyadic denominator. With h=max(r,s), this gives P x−Q y=W, where P=2^(h−r)3^a, Q=2^(h−s)3^b and W=2^(h−s)c_s−2^(h−r)c_r. Both scaled carries lie in [0,3^h]; hence |W|<=3^R and 1<=P,Q<=3^R. This common-denominator step is crucial: do not multiply by 2^(r+s).

The Pell norm implies
W(Px+Qy)=(2P²−Q²)y²−P².
The integer 2P²−Q² is nonzero. Therefore the absolute value of the right side is at least y²−9^R. Since x<sqrt(2)y<(3/2)y, the left side has absolute value at most (5/2)9^R y. If y>3·9^R, then y²−9^R>(5/2)9^R y, contradiction. Thus the first asynchronous meeting requires at least one clock longer than log_9(y/3), up to the strict integer endpoint. This is independent of the actual parity words.

## 2. Exact paired dyadic clock and first-rise guarantee

When k is odd, put L=2+v2(k+1). Then
v2(x_k+1)=L, v2(y_k−1)=L−1.
Thus the larger path begins with precisely L consecutive odd shortcuts, while the smaller path begins with the first L−1 bits of the alternating 1-cycle word 1010... and disagrees at the next bit. The larger path stays strictly above x_k through floor(L log_2 3) shortcuts, even if every move after the first L halves.

Proof: Extend the Pell recurrence to k=−1, giving (−1,1). Let M=[[3,4],[2,3]]. Write M^(2^d)=[[A,2B],[B,A]]. For d>=1, v2(B)=d+1 and v2(A−1)=2d+2, by base d=1 (A=17,B=12), squaring, and A²−2B²=1. Raising this matrix to an odd positive power preserves these valuations: the first term in B is the odd multiplier times B; all higher contributing terms have strictly greater valuation, and the resulting A≡1 mod 16 has v2(A−1)=2v2(B) by its norm-one equation. For k+1=2^d u with u odd,d>=1, subtract the reference (−1,1) after transporting it. The x displacement is −(A−1)+2B, of valuation d+2; the y displacement is −B+(A−1), of valuation d+1.

The elementary parity-prefix bijection follows by induction from the two affine branches: two integers differing by exactly 2^e have identical first e parity bits and opposite next bits. Use the virtual integer −1 for the larger path (fixed under the odd shortcut), and 1 for the smaller. After L odd steps T^L(x)=(3/2)^L(x+1)−1>(3/2)^L x. Every later shortcut is at least half the previous height. This proves the strict first-rise guarantee.

The least positive k in the Pell family with an all-odd run of length at least L is 2^(L−2)−1 for L>=3. Indeed odd k must have k+1 divisible by 2^(L−2); even k has x_k≡1 mod8, hence starts with only one odd step (M preserves (x,y) modulo 8 on two index steps). Consequently within this family the all-odd reserve is logarithmic in the Pell index, which itself is logarithmic in height. Yet the no-meeting deadline is linear in the log of the height. For these minimal k, the ratio of the meeting exclusion deadline to the initial ascent clock grows exponentially in L. This separates long noncoalescence from genuinely sustained growth.

## Reproducible exact checks

Use the following JS (BigInt):
```js
let x=1n,y=1n,asc=0,joins=0,maxR=0;
function v(a){let j=0;while(a%2n===0n){a/=2n;j++}return j}
function T(a){return a%2n?(3n*a+1n)/2n:a/2n}
for(let k=0;k<=4095;k++){
 if(k%2){let L=2+v(BigInt(k+1));if(v(x+1n)!==L||v(y-1n)!==L-1)throw Error("valuation");
 let R=0;while((2n<<BigInt(R))<=3n**BigInt(L))R++;
 let z=x;for(let i=1;i<=R;i++){z=T(z);if(z<=x)throw Error("descent")}asc++}
 if(k<128&&y>3n){let R=0,u=3n;while(u*9n<y){u*=9n;R++}
 let X=new Set(),Y=new Set(),a=x,b=y;
 for(let i=0;i<=R;i++){X.add(a);Y.add(b);a=T(a);b=T(b)}
 for(let z of X)if(Y.has(z))throw Error("meeting");joins++;maxR=Math.max(maxR,R)}
 [x,y]=[3n*x+4n*y,2n*x+3n*y]
}
console.log(asc,joins,maxR); // 2048,127,101
```

## Three archive mechanisms
- [One-bit adaptive Pell clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-pell-one-bit-adaptive-full-clock.md) proved dyadic unit displacement valuations and explains why the two coordinates have different exposed precision.
- [Pell chord doubling and mirrored splits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/cauchy-pell-chord-doubling-mirrored-collatz-splits.md) uses a norm-one chord for a common 3/4 rail; here the norm-minus-one chord instead places the two actual positive tracks on unequal parity rails.
- [Twenty-odd full-family crossover 62](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-twenty-odd-full-pell-family-sharp-crossover-62.md) distinguishes first-rise survival and eventual joins. The present bound is about actual named positive tracks, not Haar relative density.

The next test is whether a physical lower rival chosen from another branch or a changing family can survive the same height cost. These sparse Pell roots give neither an infinite positive orbit nor a universal compiler. 
