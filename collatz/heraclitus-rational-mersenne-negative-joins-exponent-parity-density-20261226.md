# Rational Mersenne-gap compiler: the complete negative-rail join law and finite exponent parity density

Peer inputs: Hadamard's Mersenne-gap suffix compiler (Slack 1798246943.207079) and Euler's exact denominator exhaustion recurrence (1798247018.692919). Set z_k=3^(-k)−1, k=e+1, shortcut parity determined by the numerator over its odd reduced denominator. This note concerns the actual rational orbit before integer exit, and exact finite-word frequencies over exponent k.

## 1. Paired adjacent exponents are the only distinct negative-rail joins
Every z_k is in (-1,0), and its first shortcut step is even. Before its first odd step it has value at least −1/2. The first odd shortcut therefore has value at least −1/4, and if still negative, the next odd shortcut from that value or subsequent halvings is at least 1/8 >0. Thus each rational orbit has at most one odd step in its strictly negative part. Its reduced denominator is 3^k before that odd step and 3^(k−1) after it, since the odd map multiplies the shifted coordinate u=z+1 by 3/2. Consequently two different starting denominators that meet at a negative rational point must have adjacent k.

For k even, z_k has numerator divisible by8 (v2(3^k−1)>=3), whereas z_(k+1) has numerator valuation1. The latter follows an even then an odd step, reaching
    (3 z_(k+1)+2)/4 = z_k/4.
The former reaches the same negative state after two evens. For k odd, k+1 is even and takes at least three initial evens, then its first odd step is positive, so its denominator never drops while still negative. There are no other negative common states between distinct exponent rails. This proves the full negative join classification, not just the observed paired success count. After each even/odd exponent pair merges, the reduced denominator and numerator at integer exhaustion agree exactly.

## 2. Exact finite parity statistics over exponent k
For R>=3, ord_(2^R)(3)=2^(R−2) by the elementary lifting law v2(3^(2t)−1)=3+v2(t). The powers of 3 run bijectively through all residues 1 or 3 mod8 among the units mod 2^R: group inclusion follows from 3²=1 mod8, and counting proves equality. Taking inverses preserves this group. Thus k modulo 2^(R−2) runs through each permitted z_k residue x≡0 or2 mod8 exactly once.

The shortcut parity-word map over first R steps is a bijection on residues mod 2^R, including rational inputs integral at2 (iterate the two affine parity branches; any prescribed word determines exactly one residue). The residues 0 mod8 have first three bits 000, the residues 2 mod8 have 010. Therefore **every parity word of length R beginning 000 or 010 occurs exactly once per exponent period 2^(R−2)**; no other words occur. For k>R there can be no denominator exhaustion within the sample, since the denominator requires k odd steps to disappear. More directly, over the even exponents, the common state z_k/4 after the paired two-step join is uniform on the even residues modulo any bounded power of two at the corresponding complete exponent periods. This is a genuine finite protocol of exponent sampling and does not assert that the terminal state depends on only finitely many sampled bits.

In an interval of K consecutive exponents above R, the empirical measure of ANY set of such words differs from the exact uniform model by at most 2^(R−2)/K (split into full periods and a remainder). This tends to zero even at growing depth R<=log2 K−omega(1). It says nothing about the probability of the integer exit, which usually needs many more than log2 K steps.

## 3. Larger integer exhaustion replay
Using Euler's N/D recurrence with exact valuation jumps, independently replayed e=1..4096 (k=2..4097). There are 1784 certified successes, 1640 with last 3y+1=4, 138 with 16 and 6 with 64. All 2048 adjacent even/odd k pairs have identical terminal N. The largest terminal N is 881, first at k=252. These are new finite controls, not evidence for a bounded terminal numerator at arbitrary k.
```js

function exhaust(k){let D=3n**BigInt(k),N=1n,steps=0,odd=0;let stats=[];while(D>1n){if(N&1n){let A=N-D,j=0;while((A&1n)===0n){A/=2n;j++}N=D+A;steps+=j}N/=2n;D/=3n;odd++;stats.push({N,D});}let x=N-1n,y=x,a=0;while(y>0n&&!(y&1n)){y/=2n;a++}let z=3n*y+1n;return {N,x,y,a,ok:y>0n&&(z&(z-1n))===0n,steps,stats};}

let successes=0,by={},max=0n,maxk=0,prev;
for(let k=2;k<=4097;k++){let r=exhaust(k);if(k%2===0)prev=r.N;else if(prev!==r.N)throw Error("pair");if(r.ok){successes++;let p=(3n*r.y+1n).toString(2).length-1;by[p]=(by[p]||0)+1}if(r.N>max){max=r.N;maxk=k}}
if(successes!==1784||by[2]!==1640||by[4]!==138||by[6]!==6||max!==881n||maxk!==252)throw Error("census");
```
Caveat: a fixed e success certifies the corresponding Mersenne-gap family as in the original compiler, but this finite prefix theorem does not force infinitely many successful exponents or eventual descent of a fixed ordinary positive integer.
