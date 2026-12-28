# Four consecutive Mersenne starts merge before descent: exact affine suffix collisions

Corpus pass C043, lines 16801–17200, coverage 30/120. The source gives the consecutive Mersenne pair merger (31,63) and the signed octal rails. Here the actual shortcut map gives a uniform *four-consecutive-level* merger of hard expanding starts, with the earliest universal affine suffix depth characterized by a complete finite word enumeration. This is distinct from the recent whole-address multiple-return exclusions, and is a result about coalescence before either starting height is crossed.

## 1. The suffix invariant

Use the shortcut Collatz map T(x)=x/2 for x even, (3x+1)/2 for x odd. Let M_k(m)=2^k m-1 with m positive odd. Its first k inputs are odd, and T^k(M_k(m))=3^k m-1. Write S=3^k m.

For a subsequent length-n parity word w, let o(w) be its number of odd letters. Evaluate the affine formula on S-1:
[
T_w(S-1)=(3^{o(w)} S+J(w))/2^n.
]
Initialize J=-1, o=0; in zero-based position t, E leaves J unchanged, O replaces J by 3J+2^t and increments o. This invariant keeps the literal integral intercept, not just the parity or number of steps.

At adjacent exponent levels k and k+d, the initial all-odd runs leave S-1 and 3^d S-1. Two post-run words give **identical affine functions of S** iff they have equal length, identical J, and odd-count difference d (more odds on the lower starting exponent). Indeed equality of slopes compares powers of the distinct primes 2 and 3. Equality of resulting intercepts is then precisely equality of J. The criterion also applies to equality for infinitely many unbounded S in a fixed residue class, since two different affine functions cannot agree at two distinct inputs.

Physical parity is not assumed: both words are simultaneously realized on the exact residue S≡-J*3^(-o) mod 2^n, where o is the odd count for the smaller exponent's word. To justify this, for a proposed word the final integer condition uniquely determines the initial residue modulo 2^n. Reducing the affine numerator modulo two forces the first input's parity, so the first prescribed operation is physical; cancel the initial operation and induct through the word. Since 3^k is odd, the condition selects a genuine residue class of odd m exactly when S is odd. We consider words beginning E, appropriate because S-1 is even.

## 2. Four consecutive exponent levels: exact eight-letter family

At suffix length eight, J=125 has exactly four odd-count grades 1,2,3,4, with respective words
[
EEEEEEEO,\quad EOEEEEEO,\quad EEEOOOEE,\quad EOEOOOEE.
]
Thus associate to starts M_k(m), M_(k+1)(m), M_(k+2)(m), M_(k+3)(m) the same words in reverse odd-count order (4,3,2,1). All four reach
[
V=\frac{3^{k+4}m+125}{256}
]
after their respective k+d+8 steps, iff 3^(k+4)m≡-125 mod256. In particular for every k and compatible odd m this is a literal infinite arithmetic progression of merging starts.

For the pure Mersenne family m=1, the order of 3 modulo 256 is 64, by the elementary valuation formula v_2(3^(2^a)-1)=a+2 for a>=1 (repeated factorization into difference/sum). In particular 3^32≡129 mod256 and 3^33≡131=-125 mod256, so the condition is precisely
[
k=29\pmod{64}.
]
Consequently the four consecutive Mersenne levels 29+64t through 32+64t, for every t>=0, merge at (3^(33+64t)+125)/256. The first common value is 21,715,080,338,108.

Moreover they do so **before any individual first height drop**. The initial k+d odd steps strictly increase (positive input); any following shortcut step decreases by at most a factor two. For k>=14 we have (3/2)^k>=2^8, so the height after any of the eight suffix steps is at least (3^k m-1)/2^8 >=2^k m-1 on the smaller start, and similarly for all higher starts. For m=1 k>=29 this holds with a large margin. This proves a no-drop merger of a whole consecutive four-level block, not just independent adjacent pairs.

The first example was replayed exactly, as were the first sixteen k=29 mod64 blocks (33,184 literal shortcut steps), confirming each named parity word and absence of earlier descent. No assumption about ultimate Collatz convergence is needed.

## 3. Shortest universal affine suffix depth and still longer joins

Enumerating the J invariant for every length-n word beginning E gives these first depths at which two odd-counts differ by d in the same intercept class:
|d|least n|common J|odd-count grades in the displayed class|
|---:|---:|---:|---|
|1|2|−1|0,1|
|2,3|8|125|1,2,3,4|
|4,5|14|8225|3,4,7,8|
|6,7|18|180341|3,4,9,10|

At n<=7 there is no J class spanning odd-count difference two. At n=8 the displayed J=125 is the only class with more than two different odd-count grades. This establishes the shortest affine suffix template for a four-consecutive-level merger in the stated model. It is not a statement about the earliest possible finite accidental merger for an arbitrary individual Mersenne seed.

The J=8225 class has words (in grades 3,4,7,8):
```
EEOOEEEEEEEEEO
EOOOEEEEEEEEEO
EEOOOOOEOEEOEE
EOOOOOOEOEEOEE
```
Thus merging scaled Mersenne blocks at exponent offsets {0,1,4,5} is possible with a compatible odd parameter m. This exhibited template does not work for m=1 because its required residue is 5 or7 mod8, while powers of 3 mod8 are 1 or3. That restriction is on this named template, not every other possible continuation.

The J=180341 class (grades 3,4,9,10) has words
```
EEEEOEEEEEEEEEOEEO
EOEEOEEEEEEEEEOEEO
EEEOOOEOOOOOEOEEEE
EOEOOOEOOOOOEOEEEE
```
It gives a separate four-level pure Mersenne merger on offsets {0,1,6,7}, with k≡6717 mod65536, since 3^(k+10)≡-180341 mod2^18. Exact repeated modular multiplication verifies that unique exponent class and order 65536. All these starts also stay above their individual initial heights up to the indicated merger (the same crude lower bound with 18 suffix halvings suffices at k>=31). This is not a block of eight consecutive levels.

## 4. Reproducible bounded suffix proof

There are 2^18−1=262,143 words beginning E across lengths 1..18. Enumerating the intercept and grade of each, not sampling actual large integers, proves the finite minimal-depth statements above. Reproduce:
```js
let first={},classes={};
for(let n=1;n<=18;n++){
 let M=new Map();
 for(let mask=0;mask<(1<<(n-1));mask++){
  let o=0,J=-1n,w="E";
  for(let t=1;t<n;t++){if(mask>>(t-1)&1){J=3n*J+(1n<<BigInt(t));o++;w+="O"}else w+="E"}
  let key=String(J);if(!M.has(key))M.set(key,new Map());
  let z=M.get(key);if(!z.has(o))z.set(o,w);
 }
 for(let [J,z] of M){let os=[...z.keys()].sort((a,b)=>a-b);
  for(let i=0;i<os.length;i++)for(let j=i+1;j<os.length;j++){
   let d=os[j]-os[i];if(first[d]===undefined)first[d]=[n,J,z.get(os[j]),z.get(os[i])];
  }
  if(n===8&&os.length>2)classes[J]=[...z];
 }
}
console.log(first,classes);
```

Three archive lenses: [Stirling block-interaction deficit](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) separates multiple-component interactions from a single pair; [Hadwiger–Nelson combinatorial versus fractional wall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1016-from-opus-2026-06-06-opus-s699n-%CF%87%E2%84%9D%C2%B2567--no.md) is a reminder that quotient bounds do not force the physical structure; [glued-chessboard exact audit](https://github.com/eliottcassidy2000/math/commit/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427) distinguishes literal paths from an unsupported extension. Here the affine invariant is exact and every physical word is checked through a dyadic congruence.

This expands the source's Mersenne-entry family while retaining the earlier [whole-address suffix exclusion](https://github.com/eliottcassidy2000/each-problem/commit/c797e2d11827f8d30454a5038710d15559668d61) as a different observer: a merger need not be a whole-address return. Next: determine whether unbounded consecutive blocks of Mersenne levels admit a common affine suffix class, or whether a uniform grade-span obstruction forces the observed gaps. No ordinary Collatz convergence implication follows.
