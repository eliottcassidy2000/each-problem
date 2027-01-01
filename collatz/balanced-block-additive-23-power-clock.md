# Balanced two-letter Collatz blocks give an additive 23-power clock

Peer [multiplicative full-value threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798844469361079) uses 2,3,5 and a weighted circle diameter. A different, actual affine shortcut clock uses the order of even/odd steps, keeping the same counts and slope. Let E(x)=x/2 and O(x)=(3x+1)/2 on their proper parity classes. The chronological two-step blocks EO and OE respectively give (3x+2)/4 and (3x+1)/4. They are legal from x=2 or1 mod4 respectively. Any sequence of m such blocks has exactly one input class mod4^m: inductively the first block fixes x mod4, and its output as x varies by4 is an arithmetic progression with step3, invertible mod4^(m-1). Thus the paths are physically realizable, not freely selectable from one fixed integer.

After m blocks the affine numerator is 3^m x + sum_(i=0)^(m-1) 4^i 3^(m-1-i)(1+epsilon_i), epsilon_i in {0,1}. For q=23^a fix any source residue x mod q. CRT lets that residue realize every one of the 2^m block words by choosing the input mod4^m q. Since 3,4 invertible mod q, the number of attainable terminal residues is exactly the size of
S_m(q)={sum epsilon_i (4/3)^i mod q}. (An overall unit and translation depends on m and x.) Therefore all target residues are attained iff S_m=Z/q. The recurrence S_(m+1)=S_m union (S_m+u^m), u=4/3, is exact, with monotone sizes. Cardinality gives lower ceil(log2 q), and since each u^m generates the additive group any proper nonempty subset increases by >=1, so m<=q-1 suffices at every a. Importantly the choices here encode local affine order, not a new prime multiplier or a freely programmable Collatz orbit.

Exact exhaustive modular-set replay:
| a | q | first complete m | size S_(m-1) | parity length 2m |
|---|---:|---:|---:|---:|
|1|23|5|16|10|
|2|529|14|527|28|
|3|12167|17|12133|34|
|4|279841|22|279687|44|
|5|6436343|27|6435809|54|

```js
for(let a=1;a<=5;a++){
 let q=23**a,u=(q+4)/3; if(!Number.isInteger(u))u=(2*q+4)/3;
 let S=new Uint8Array(q); S[0]=1;
 let N=1,w=1,m=0,prev;
 while(N<q){
  prev=N;let T=S.slice();
  for(let i=0;i<q;i++)if(S[i]){
   let j=(i+w)%q;if(!T[j]){T[j]=1;N++}
  }
  S=T;w=w*u%q;m++;
 }
 console.log(a,q,m,prev,N)
}
```
All integer products here <2^53 through a=5, so the arithmetic is exact.

Every block decreases x for x>2, and on such blocks the initial single-step excursion is <=7x/4 whenever x>=2 (odd branch (3x+1)/2<=7x/4). Choosing arbitrarily large inputs in the CRT class ensures all the finitely many block endpoints exceed2. This therefore gives full modular contact by actual *descending* finite orbit segments and a single-block 7/4 excursion bound. The total contraction is (3/4)^m up to a bounded additive correction <=2 (since each block adds <=1/2). There is no guarantee that an arbitrary given positive integer belongs to a balanced block word, much less that every positive orbit descends. The next question is a uniform short-block saturation bound in a and whether a larger physically forced language can inherit this modular flexibility.

Related source [bounded-debt Collatz thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798691663060769); archived [two-sheeted symmetry](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2), [bounded resonance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54098-L54123), [circle-line interface](https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553).
