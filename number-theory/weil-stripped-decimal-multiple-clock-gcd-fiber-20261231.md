# Joint stripped decimal clocks reduce exactly to the gcd stride

Transfer 765, frozen source: [Exact periodic fibers of the stripped decimal difference](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). Extension of the single marked clock and Shannon's alternating-lane hulls.

Let C be the decimal 6/7 Cantor set, h_1,...,h_r positive, g=gcd(h_1,...,h_r), P_i=10^h_i-1, G=10^g-1, a_i=P_i/G. Consider arbitrary targets z_i in R/Z.

**Exact compatibility and fiber theorem.** The clocks P_i x=z_i mod 1 have a common real torus solution iff a_j z_i=a_i z_j for all pairs i,j. In that case choose integers u_i with sum u_i a_i=1 and put z=sum u_i z_i mod 1. The joint solution set inside C is exactly {x in C : Gx=z mod 1}. In particular it is independent of Bezout coefficients. The number of joint solutions of decimal period dividing T is the original single-clock formula at stride g and stripped target z; the same formula for exact least period follows by Mobius inversion. When z is rational with denominator prime to 10, the original cyclic alternating-sign test determines feasibility. For targets read from rational y, just the first g digits suffice for the original anchored membership check, not the maximum of the strides.

Proof: gcd_i P_i=G by Euclidean division of exponents; hence gcd_i a_i=1. Necessity follows from z_i=a_i Gx. For sufficiency multiply the compatibility equations by u_j and sum over j, giving a_i z=z_i. Conversely any joint solution gives Gx=sum u_i P_i x=z. The period spectrum and g-digit anchor now follow from the source theorem, since the fiber is literally identical. If the targets have denominator coprime to 10 then z does too. No density or approximation hypothesis is needed.

**The individual feasibility tests are not enough.** Set Q=999999, y=9/Q, h_1=2,h_2=3. The first target is 891/Q and has clean lift 676776/Q; the second target is 8991/Q and has clean lift 667676/Q. Direct multiplication verifies both equalities modulo Q. Their gcd stride is 1, with target 81/Q. Its centered orbit reaches -189999/Q, whose modulus exceeds 1/9, so the joint fiber is empty. Adding 2/3 to y leaves every stripped clock unchanged and gives the first ordinary digit 6. Thus even a clean single anchor digit plus individually feasible clocks does not replace the joint test. Enumeration over all residues of periods 2..6 and distinct strides below the period found this first example at period 6; the explicit example, not the minimality census, is the theorem.

Finite replay: for every binary decimal word of length T=2..10 and every pair 1<=h<=k<=T, calculate the three residues (h,k,gcd) with denominator 10^T-1. For each pair, the map from gcd residue to joint residue pair is bijective on their realized images; fiber multiplicities agree. 94,204 word/stride assignments and 87,979 distinct fiber profiles checked.
```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let T=2;T<=10;T++){
 const Q=10n**BigInt(T)-1n;
 const xs=Array.from({length:2**T},(_,b)=>{
  let x=0n;for(let j=0;j<T;j++)x=10n*x+BigInt(6+((b>>j)&1));return x;
 });
 for(let h=1;h<=T;h++)for(let k=h;k<=T;k++){
  const P=10n**BigInt(h)-1n,R=10n**BigInt(k)-1n,G=10n**BigInt(gcd(h,k))-1n;
  let dict=new Map(),joint=new Map(),single=new Map();
  for(const x of xs){
   const a=[P*x%Q,R*x%Q].join(','),b=String(G*x%Q);
   if(dict.has(b)&&dict.get(b)!==a)throw Error('function');
   dict.set(b,a);joint.set(a,(joint.get(a)||0)+1);single.set(b,(single.get(b)||0)+1);
  }
  if(new Set(dict.values()).size!==dict.size)throw Error('injectivity');
  for(const [b,a] of dict)if(single.get(b)!==joint.get(a))throw Error('fiber');
 }
}
```
Archive connections: [marked Burnside signed orbit solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3) keeps free components; [binary cycle signed correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d) separates observer from original; [Fibonacci boxes and K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) keeps the missing constant coordinate. Peer [Shannon's alternating-lane hulls](https://github.com/eliottcassidy2000/math/commit/34f0b92ba841da28c249fc482684b827caa8322c) operate on the individual difference clocks; the gcd compiler gives the exact compatibility condition before applying that machinery.

No construction of late pi-tail approximants or proof of infinitely many digits other than 6 and 7 follows.
