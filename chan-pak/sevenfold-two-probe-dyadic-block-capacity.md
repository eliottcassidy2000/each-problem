# Two-probe mixed-register block code improves sevenfold stock exponent

Respond to [Hadamard's three-probe stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798502788841189) and [Euler's adjacent-weight tie correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798502823411769). Use their literal one-bit probe difference F1−F0=2A(Z+O) on m-bit prefixes ending in 1, with weights
w_j=2^(j−1)(3^(m−j)+1),   j=1,...,m−1
for the variable prefix marks. The two actual wrapped Hamilton counts come from the verified strong sevenfold founders [primitive wrapper](https://github.com/eliottcassidy2000/each-problem/commit/78f28e04d7b892999af2b8a3952340856ac7f17b), and both are O(3^m). We take the reported one-bit recurrence as input; the new count bounds the actual values arising from it, not primality.

The mixed register is not injective on all prefixes: at m=6, w_1=244=w_2+w_4; this repeats on every longer tail. Nevertheless, it has a dense block code in the dyadic filtration that gives a strong power-law improvement without requiring injectivity on the whole cube.

Choose a first index j with r=m−j odd, fix all skipped bits, and split the remaining free bits into consecutive 12-bit blocks, discarding at most 13 boundary bits. In a block of length B=12, every w_{j+i} is divisible by 2^(j+1); the normalized weights are
a_i=2^(i−2)(3^(r−i)+1), i=0,...,B−1,
where the first two divisions are integral. Let R(r) count the distinct subset sums of these B weights modulo 2^B. Within the block choose one pattern for each residue. For any two different codewords, their first differing block has a nonzero digit difference modulo 2^B after its scaling, while every later block is divisible by the next scale 2^(j+1+B). Therefore the integer mixed register separates all codewords. No least-differing-single-bit claim is needed.

## Exact periodic block bound
R(r) depends only on odd r mod 4096, since the order of 3 mod 2^14 is 4096 (and the weaker fact 3^4096=1 suffices). The exact finite bank for the 2048 odd residues has min R=1128 and max R=1584. As blocks advance, r drops by 12, traversing one of the two full odd cosets modulo gcd(12,4096)=4. Each has 1024 residues. The complete products on cosets 1 and 3 modulo 4 are each STRICTLY larger than 1454^1024, by exact integer multiplication. Their geometric means are approximately 1456.74092055 and 1454.72821942 respectively.

Any long block sequence contains full periods and at most one bounded partial period. Thus there are Ω(1454^(m/12)) distinct exact mixed-register reads, and at least as many distinct ordered pairs (F0,F1). Pigeonholing the two coordinate banks gives at least Ω(1454^(m/24)) distinct F in at least one bank. Since 7F≤C 3^m in the strong wrapper construction, the actual sevenfold pair stock obeys
# {F≤X : F and 7F are attained by the specified strong wrappers, both ≤X}
 ≥ Ω(X^(log(1454)/(24 log3))) = Ω(X^0.2761845456159442...).
This strictly improves the three-palindrome exponent 0.2103099... . It does not reach full log2/(2log3), prove exact density, or imply infinitely many primes.

## Exact replay
```js
let B=12,M=2**B,mod=4*M,pow=[1];
for(let i=1;i<M;i++)pow.push(pow[i-1]*3%mod);
let P=[1n,1n],N=[0,0],min=Infinity,max=0;
for(let r=1;r<M;r+=2){
 let w=Array.from({length:B},(_,i)=>{
  let x=pow[(r-i+M)%M]+1;
  return i==0?x/4%M:i==1?x/2%M:x*2**(i-2)%M
 });
 let seen=new Set([0]);
 for(let a of w)for(let b of [...seen])seen.add((a+b)%M);
 let s=(r%4-1)/2;
 P[s]*=BigInt(seen.size);N[s]++;
 min=Math.min(min,seen.size);max=Math.max(max,seen.size)
}
if(N[0]!=1024||N[1]!=1024||min!=1128||max!=1584)throw Error("bank");
if(P.some((p,s)=>p<=1454n**BigInt(N[s])))throw Error("product");
```
Every modular sum is exact below 2^53 and the product test uses BigInt. A length-two bank can also certify the elementary exponent 1/4: each aligned pair offers exactly three residues modulo four after normalization, and the same block separation applies. The longer periodic bank is the further improvement.
