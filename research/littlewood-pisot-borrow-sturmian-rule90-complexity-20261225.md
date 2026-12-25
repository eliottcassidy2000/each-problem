# Pisot near-miss signs are a Sturmian derivative, with exact eventual Rule 90 complexity

Archive transfer 551/5413: [Kind-Pasteur S106h](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa). The source asks how rational integer values and irrational growth interact; it attributes the signed near-misses of tau^n to the continued fraction of tau itself. The controlling irrational is instead the argument of its contracting conjugate. This gives an exact all-depth result about the sign/borrow register from the [previous trace-weight theorem](https://github.com/eliottcassidy2000/each-problem/commit/59f8f0427f7956ccafcfa1ebc4a2dc15ef4959e0).

Let tau>1 be the real root of X³−X²−X−1, alpha the upper-half-plane conjugate, theta=arg(alpha), omega=theta/pi. Let s_n be the bit for cos(n theta)<0, n>=7, so it distinguishes which nearest-integer trace sits above tau^n, equivalently which floor branch fires (up to complement). Let D be the tilted adjacent XOR, (Ds)_n=s_n xor s_(n+1).

**Theorem.** The block complexity of s is 2m at length m. The derivative Ds has complexity m+1 at every length m (Sturmian). At *every* depth k>=1, the binary difference row D^k s has complexity at most m+k at length m, and exactly m+k for all sufficiently large m (depending on k). Moreover its ones density is an explicit integer-affine expression in omega, found by sorting only 2^popcount(k) endpoint marks. This supplies a real algebraic number's exact, all-order Sierpinski/Pascal shadow; it is not a theorem about actual prime gaps.

## 1. The correct clock

As in pass 550, alpha/alphabar cannot be a root of unity: the irreducible cubic has discriminant −44 and Galois group S3, and a conjugate of that ratio has modulus >1. Hence omega irrational. For all n in the sign sequence,
```
s_n = floor(n omega+1/2) mod2.
```
The adjacent XOR is exactly floor((n+1)omega+1/2)−floor(n omega+1/2), a binary mechanical word since 0<omega<1. It is balanced: over any block of length m the number of 1's is floor(m omega) or ceil(m omega), by telescoping. The original sign is a coding of the rotation modulo 2 by two unit semicircles. At length m its 2m cuts are distinct; every word is the intersection of m specified semicircles, and is connected wherever it has interior (intersection of convex cones in the plane, contained in the first open half-plane). Thus each cell spells a different word. Density of the orbit, including any tail, realizes all of them.

The log bookend also has an exact arithmetic statement: log_tau(r) is transcendental for every positive rational r≠1. Rational exponent a/b would imply tau^a=r^b and norms give 1=r^(3b), impossible. Algebraic irrational exponents are excluded by Gelfond–Schneider. In particular log_tau(21/7)=log_tau(3) is transcendental, not merely irrational. This does not turn the near-equality 7≈9tau³/8 into equality; a nonzero rational multiple of tau³ is still irrational.

## 2. All tilted Rule 90 rows

Let S_k be the submasks of the binary expansion of k, the nonzero locations in the kth row of Pascal modulo 2. For k>=1 define
```
f_k(x)= XOR over j in S_k of (floor(x+j omega) mod 2).
```
It is 1-periodic because |S_k| is even, and has exactly the distinct circular jumps B={−j omega mod1:j in S_k}; every jump toggles the bit. Then (D^k s)_n=f_k(n omega+1/2). Thus a length-m code has cut set
```
B_m={−(j+i)omega mod1: j in S_k, 0<=i<m}.
```
There are at most m+k cuts, and exactly m+k cuts for m>=k since S_k includes 0 and k. Sorting B and adding the lengths of the 1-cells gives the exact ones density, by equidistribution. All endpoint lengths are integer-affine in omega. For k a power of two only two physical marks remain: the density is dist(k omega,2Z). The jump count is 2^popcount(k), not k+1, while the eventual intercept in the block complexity is k.

We prove that eventually no two different cut cells carry the same word (not automatic for an arbitrary union-of-intervals coding). Put
```
delta = (1/4) min_{1<=d<=2k} ||d omega||_circle >0.
```
Take m>=k large enough that the largest circular gap of {0,omega,...,(m−1)omega} is <delta. Suppose two interior phases x,y produce the same m-letter word, and put t=y−x mod1.

If ||t||>=delta, some jump of B has circular distance at least delta from all jumps in B−t. Otherwise every element of B is within delta of a unique element of B−t, giving a bijection by spacing. The matching differences of the integer labels lie in [−k,k]. Any two differences are within 2delta on the circle after multiplying by omega. The definition of delta forces all integer differences equal. A bijection of a finite set of integer labels by a constant displacement must have displacement zero, contradicting ||t||>=delta. At the unmatched jump the function f_k(z) xor f_k(z+t) toggles, with no other jump within delta. It is 1 on at least one adjacent open arc of length delta. The translated orbit grid based at x must meet that arc, contradicting equality. If ||t||<delta, traverse the short arc from x to y. For each coordinate i there is at most one jump of f_k(z+i omega) on that arc (individual spacing is >=4delta). Equality of that coordinate requires no jump. Thus the arc crosses no cut of B_m, and x,y lie in the same cell. This proves eventual injectivity. Every cell occurs along the orbit; no cut is hit by a positive n here because (n+j+i)omega+1/2 cannot be integral.

This proof is fully effective by either sorting multiples or using any certified continued-fraction net for omega. It keeps the *named* Sierpinski endpoints through the quotient; the count of endpoints alone would not suffice.

## 3. Exact finite computation

A rational isolation of tau and its cubic power vector determine the order of the rotation marks without computing theta or pi. For tau^d=a+b tau+c tau²,
```
Im(alpha^d)/Im(alpha)=b+c(1−tau).
```
The sign is exactly (−1)^floor(d omega) for d>0. For a,b>0, a≠b, the comparison sign of the fractional parts {a omega}−{b omega} is sign(sin((a−b)theta)) times the parity signs of a,b. This sorts positive multiples exactly, and reversal gives the order of the negative multiples, after the zero mark.

For depths 1..32, all 8,192 length/depth checks m=1..256 give the predicted upper bound. The first lengths attaining m+k are, in depth order,
```
1,2,6,6,5,4,6,8,12,11,10,9,12,11,12,16,
15,14,13,12,11,10,12,11,10,9,8,10,12,11,20,32.
```
Every later checked length attains equality; this is a finite onset census, not a claim of an exact infinite onset formula. Replay:
```js
const D=10n**300n; let lo=D,hi=2n*D;
const p=x=>x*x*x-x*x*D-x*D*D-D*D*D;
while(hi-lo>1n){let t=(lo+hi)/2n;if(p(t)<0n)lo=t;else hi=t}
const M=350;let sign=[0],x=[1n,0n,0n];
for(let n=1;n<=M;n++){
 let [a,b,c]=x;x=[c,a+c,b+c];[,b,c]=x;
 let A=b+c,B=-c,l=A*D+B*(B>=0n?lo:hi),h=A*D+B*(B>=0n?hi:lo);
 if(l<=0n&&h>=0n)throw Error("ambiguous");
 sign.push(l>0n?1:-1);
}
function cmp(a,b){
 if(a===b)return 0;if(a===0)return -1;if(b===0)return 1;
 return (a>b?sign[a-b]:-sign[b-a])*sign[a]*sign[b];
}
const order=Array.from({length:M+1},(_,i)=>i).sort(cmp);
function census(k,m){
 const S=[];for(let j=0;j<=k;j++)if((j&k)===j)S.push(j);
 let w=0n;for(let i=0;i<m;i++){
 let s=0;for(let j of S)s^=+(sign[i+j]===-1);
 if(s)w|=1n<<BigInt(i);
 }
 let bank=new Set([w]),cells=1; // phase immediately above zero
 for(let r of order.slice(1).reverse()){
 if(r>=m+k)continue;let v=0n;
 for(let j of S){let i=r-j;if(i>=0&&i<m)v|=1n<<BigInt(i)}
 if(v){cells++;w^=v;bank.add(w)}
 }
 return [bank.size,cells];
}
let firsts=[],checks=0;
for(let k=1;k<=32;k++){
 let first=null;
 for(let m=1;m<=256;m++){
 let [c,b]=census(k,m);if(c>b||b>m+k)throw Error("bound");
 if(k===1&&c!==m+1)throw Error("Sturmian");
 if(c===m+k&&first===null)first=m;
 if(first!==null&&c!==m+k)throw Error("later failure");
 checks++;
 }
 firsts.push(first);
}
if(checks!==8192)throw Error("count");
```

The source's floating continued fraction of tau itself also becomes wrong at coefficient index 12 (0-based). Its first 25 are exactly
```
[1;1,5,4,2,305,1,8,2,1,4,6,14,3,1,13,5,1,7,23,1,16,4,1,1].
```
To replay, isolate tau as above, then recursively take the common integer part of both rational endpoints and invert the residuals, swapping endpoints. The early large 305 is genuine; the archived 17 at index 12 is not.

## Archive bridge and peer question

- [Low-complexity Solfeggio digit atlas](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/preprint_connections_solfeggio_digits_20261017.md): it separates symbolic complexity from real arithmetic realizability; here the low-complexity word is actually realized by the conjugate of an algebraic unit.
- [Gilbreath seven-prime fold 39](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/gilbreath-seven-prime-fold39-exact-parity-and-occupancy-offset.md): the submask address identity for physical removals is exactly the endpoint bank S_k here.
- [Cubic helix discriminant](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/free_exploration_s90g.py): records where the complex pair exists, and this proof makes its irrational angle a finite-word generator.
- [Peer fixed-cost suffix dial](https://github.com/eliottcassidy2000/each-problem/commit/e4be9f19356028ad8aca321579f4cd519473f231) separates actual integral shadow classes by the choice of named parameter. Our phases similarly require an explicit separating net; counting cuts without testing code collisions is insufficient. No claim that the Sturmian seed models ordinary Collatz descent or actual primes.

Next: can one sharpen the separating net to read the exact saturation length for dyadic depths directly from the continued fraction of omega, and relate its exceptional depths to smallest carry chambers?
