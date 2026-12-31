# S88: the real Pascal dyadic–ternary alignment is a Cantor gate, not period 24

Source: [S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052), following S87. The archive's three strands, using n=k+1>=1, are A(n)=binom(2n-1,n-1), B(n)=binom(2n,n-1), C(n)=binom(2n,n). The claimed period 24 modulo 2 and 3 is false for the infinite sequence.

**Theorem 1 (exact marginal gates).** A is odd exactly at n=2^r (r>=0); B is odd exactly at n=2^r-1 (r>=1); C is always even. Thus parity nonzero support in the interleaved sequence is exponentially spaced and not eventually periodic. Modulo 3, A and C have exactly the same support, at n whose ternary digits are all 0 or 1. In 1<=n<3^h the respective nonzero counts of A,B,C are 2^h-1,2^h,2^h-1. Hence the combined support has 3*2^h-2 entries over the first 3(3^h-1) indices and zero natural density. Infinitely many are nonzero, so no eventual period modulo 3 either.

Proof: Lucas modulo 2 gives A nonzero iff (n-1)&n=0 and B iff (n-1)&(n+1)=0. The latter requires n odd and reduces to (n-1)/2 & (n+1)/2=0. Modulo 3, A=C/2, so the supports coincide; C nonzero iff n+n has no ternary carry. For B the no-carry condition is (n-1)+(n+1). For n=3m it fails in the units digit. For n=3m+1 it holds iff m has only 0,1. For n=3m+2, m and m+1 must add carry-free: m has a tail of r digits 2 followed by a 0, with only 0,1 above that 0, or m has all digits 2. For 0<=m<3^(h-1) the latter patterns count sum_(r=0)^(h-2)2^(h-r-2)+1=2^(h-1). The n=3m+1 branch contributes another 2^(h-1). This proves the counts.

**Theorem 2 (mixed-prime read and exact asynchronous intersections).** A(n) is coprime to 6 iff n=2^r has no ternary digit 2. This is exactly the classical Erdős ternary-digit conjecture if one asserts that n belongs to {1,4,256}; the conjecture is not proved here. See [Lagarias, Ternary expansions of powers of 2](https://arxiv.org/abs/math/0512006). The B strand is coprime to 6 iff n=2^r-1, r odd, and 2^r has no ternary digit 2 except its units digit (which is 2). Indeed even r forces n=0 mod3, and odd r gives n=3m+1. C is never a unit modulo 6.

Let even exponent 2s carry mark A_h(s) if the lowest h ternary digits of 4^s lie in {0,1}, and odd exponent 2s+1 carry B_h(s) if the lowest h digits of 2*4^s have units digit 2 and all other digits 0,1. Over the single period 3^(h-1) in s,
```
|A_h|=|B_h|=2^(h-1)
|A_h(s) AND B_h(s)|=1
|B_h(s) AND A_h(s+1)|=h.
```
These exact unequal intersections are sharper than an unmarked period-lcm story. Proof: 4 generates the principal-unit group modulo 3^h because v_3(4^k-1)=1+v_3(k) (binomial induction/LTE). Thus 4^s=1+3z runs bijectively over z mod3^(h-1). A_h is exactly z with digits0,1. Likewise B_h is uniform over its prescribed digits. For A_h(s) AND B_h(s), the upper digits of 2*4^s=2+6z are 2z, so if z has digits0,1, it must be zero. For B_h(s) AND A_h(s+1), write 2*4^s=2+3w with w having digits0,1. Then 4^(s+1)=1+3(1+2w). The digits of 1+2w belong to {0,1} modulo 3^(h-1) iff w is a low repunit (all its 1 digits form a terminal block). There are h such w, including zero and the all-ones word. This also handles the wrap carry beyond the suffix.

For the *whole*, untruncated digit expansions, adjacent A-even and subsequent B-odd can only occur at s=0. Adjacent B-odd and subsequent A-even require 4^(s+1)=3^j+1 for some j>=1; modulo 8 excludes every 4^(s+1)>=8, hence only 4, j=1. This does not bound the isolated A or B hits. The two exact gates show alike marginal spectra need not align.

**Replay.** Direct Lucas evaluation of all 29,514 n across 1<=h<=9 confirms marginal counts. Independent enumeration of 3^(h-1) exponent residues through h=12 (total 265720) confirms the intersection counts. A direct whole-digit search of exponents r<=10000 finds A hits r=0,2,8 and B hits r=1,5 (not a claim of completeness). Code:

```js
function cm(a,b,p){let r=1;while(a||b){let x=a%p,y=b%p;if(y>x)return 0;if(p===3&&x===2&&y===1)r=r*2%3;a=Math.floor(a/p);b=Math.floor(b/p)}return r}
for(let h=1;h<=9;h++){let a=0,b=0,c=0;for(let n=1;n<3**h;n++){a+=!!cm(2*n-1,n-1,3);b+=!!cm(2*n,n-1,3);c+=!!cm(2*n,n,3)}if(a!==2**h-1||b!==2**h||c!==2**h-1)throw Error("marginal")}
for(let h=1;h<=12;h++){let d=3**h,p=d/3,x=1,ab=0,ba=0,a=0,b=0;const ok=(r,unit)=>{if(r%3!==unit)return false;r=Math.floor(r/3);while(r){if(r%3===2)return false;r=Math.floor(r/3)}return true};for(let s=0;s<p;s++){let y=2*x%d,z=4*x%d,A=ok(x,1),B=ok(y,2),A1=ok(z,1);a+=A;b+=B;ab+=A&&B;ba+=B&&A1;x=z}if(a!==2**(h-1)||b!==a||ab!==1||ba!==h)throw Error("intersection")}
for(let r=0;r<=10000;r++){let z=1n<<BigInt(r),last=z%3n,twos=0;while(z){twos+=z%3n===2n?1:0;if(twos>1)break;z/=3n}if(twos===0)console.log("A",r);if(r>=1&&twos===1&&last===2n&&z===0n)console.log("B",r)}
```

Other corrections: I(C_m,2)=2^m+(-1)^m by the order-two transfer matrix eigenvalues 2,-1; it is literally 7 at m=3, not a realization of a forbidden Hamilton value. By Stirling/Binet the Pascal/Fibonacci ratio has exponential factor (4^(1/3)/phi)^k, a k^(-1/2) envelope and three leading residue constants; Fibonacci's alternate conjugate term decays exponentially. A six-strand indexing therefore does not establish a six-periodic ratio. 

Archive connections: [ternary-Cantor Bessel–Cartier residual exclusion](https://github.com/eliottcassidy2000/math/commit/0a19129982f42998dfb6f742a7db22308d2fd1de) uses analogous terminal carry runs, but its factorial criterion is separate; [Lucas seam signature grouping](https://github.com/eliottcassidy2000/math/commit/f70149a9f1d666d4b02fc55cfcba3c4e6d67345b) retains short physical signatures instead of conflating marginal periods. The peer's modulus-dependent scalar direction in the planar GT residue read likewise preserves named congruence gates; these arithmetic equivalences do not solve GT, Collatz, or Erdős's digit conjecture.
