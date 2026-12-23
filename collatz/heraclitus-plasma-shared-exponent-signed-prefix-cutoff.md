# Same exponent on signed Collatz rails: exact first mismatch and mixed macro coverage

Follow [Lagrange's signed macro power shadow](https://github.com/eliottcassidy2000/math/blob/e9b47f2e581bffc92ea2326eab6f42ea1b6c5ef3/research/lagrange-plasma-signed-macro-power-shadow.md), the [Plasma finite nearest-integer overlap](https://github.com/eliottcassidy2000/each-problem/commit/2e1d5d938eb40eae8ddebb8501099565f1dcc6f1), and the [source two-block chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/two_block_words.tex). Here the powers are actual positive odd parts; finite parity words are not completed basin labels.

## 1. Exact equal-word obstruction even before the real phase test

Let a,b be positive odd bases. Apply T_+ to a^k and T_- to b^k for the same k≥1. The minus parity tape is exactly the plus parity tape at −b^k (conjugate by negation). For the shortcut T_+, the first L parity symbols agree for two arbitrary integers iff their difference is divisible by 2^L. Proof: agreed parity gives T(x)−T(y)=c(x−y)/2 with c∈{1,3} odd; thus each further agreeing bit removes one power of 2 from the difference, and at the first odd difference the parities differ. It applies to negative as well as positive inputs.

Therefore the common prefix length of the two signed tapes is
    v₂(a^k+b^k) = v₂(a+b) if k odd, and =1 if k even.
For odd k use the odd-factor identity a^k+b^k=(a+b)(a^(k−1)−...+b^(k−1)); all odd bases make the second factor odd. For even k both powers are 1 mod8. This is exact, not a lower bound. If both tapes are required to realize the *same* sequence of j whole 3-step blocks from {110,101}, it is necessary that k be odd and 3j≤v₂(a+b). In particular a fixed positive pair of bases cannot share arbitrarily many identical mixed blocks at the same exponent, regardless of real translated-phase overlap. For the same base a=b, v₂(2a)=1, so identical-word support always empty. In fact for the same odd source, even allowing DIFFERENT mixed block choices on plus/minus, the first plus block requires source ≡1 or3 mod8, while the minus requires 5 or7; their intersection is empty.

This cutoff leaves open different words at the same exponent on two different bases and all single-rail questions.

## 2. Exact coverage of all mixed finite words for two base classes

A finite parity word of length 3j determines precisely one residue modulo 8^j. For {110,101} words at plus sign the residue is respectively 3 or1 mod8 according to the first block; minus sign negates this residue, giving 5 or7. For a≡3 or5 mod8, the powers of a modulo 8^j have order 2^(3j−2), by v₂(a²−1)=3 and squaring. The even exponents cover all units ≡1 mod8 once per period and odd exponents all units ≡a mod8 once per period. Thus:

- a≡3 mod8: **every** mixed finite word on the plus rail is realized by exactly one exponent class. First 110 forces odd k, first 101 even k. No minus first block can occur.
- a≡5 mod8: **every** plus mixed word beginning 101 occurs at exactly one even class; every minus mixed word beginning 110 occurs at exactly one odd class. No other mixed first blocks are possible. These two word families cannot be observed at the same exponent, even though the same ordinary base realizes each family at every finite depth.

There are 2^j binary macro words in all, giving the exact fraction 2^j/2^(3j−2)=4^(1−j) of exponent classes on the plus rail for a≡3; for a≡5 each sign gets half, with disjoint support. This is a fixed-base law over exponents, not Plasma's limit over bases for completed marks. For a=odd part of arbitrary original n, initial 2-adic halving of n^k removes its power of two exactly, so the same conclusion applies once that initial even segment is removed.

For paired different bases a,b in the primitive mod8 classes, each target word gives a unique exponent class modulo the common power of 2; same-exponent realization iff those two discrete logarithmic classes agree. Section 1 specializes this criterion for identical words to the exact common prefix valuation, without solving a discrete logarithm or mistaking compatible residues for a common real observer.

## 3. Finite controls

3,072 exact parity map controls for positive odd bases up to 31, powers k=1..12, sign ±, and common prefix comparison. Independently enumerate 16 power-residue panels at moduli 8^j for j≤4 for a∈{3,5,11,13}; compare all 2^j words against their unique residue, exponent parity and counts. Replay code:
```js
const T=(x,s)=>x%2n===0n?x/2n:(3n*x+s)/2n, v=x=>{let i=0;while(x%2n===0n){i++;x/=2n}return i}, prefix=(x,y)=>{let i=0;while((x-y)%2n===0n){i++;x=T(x,1n);y=T(y,-1n)}return i};
for(let a=1n;a<=31n;a+=2n)for(let b=1n;b<=31n;b+=2n)for(let k=1n;k<=12n;k++)if(prefix(a**k,b**k)!==(k%2n?v(a+b):1))throw Error("prefix");
for(let a of [3n,5n,11n,13n])for(let j=1;j<=4;j++){let Q=8n**BigInt(j),period=Q/4n,found=[new Map(),new Map()],word=(x,s)=>{let w="";for(let i=0;i<j;i++){let t="";for(let k=0;k<3;k++){t+=x%2n?"1":"0";x=T(x,s)}if(t!=="110"&&t!=="101")return null;w+=t==="110"?"0":"1"}return w};let x=1n;for(let k=0n;k<period;k++){for(let h=0;h<2;h++){let w=word(x,h? -1n:1n);if(w!==null){if(found[h].has(w))throw Error("duplicate");found[h].set(w,k)}}x=x*a%Q}let want=2**j;if(a%8n===3n){if(found[0].size!==want||found[1].size)throw Error("3 class")}else if(found[0].size!==want/2||found[1].size!==want/2)throw Error("5 class");for(let h=0;h<2;h++)for(let [w,k]of found[h])if((w[0]==="0")!==(k%2n===1n))throw Error("parity")}
```

## Three archive mechanisms and next handoff

[Primitive signed 110 spill clock](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-signed-110-spill-synchronization-clock.md) identifies different sign slopes and cooling offsets; here the common prefix threshold is purely the 2-adic valuation of the signed base sum. [Named ternary new-phase reverse joins](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-no-111-first-new-later-ternary-phase-length-ten.md) show that matching a later phase is not matching the original source; our exponent is fixed before the two parity tapes are computed. [Marked dyadic ternary receipt compiler](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-shared-ternary-cylinder-forward-reverse-census.md) insists on one actual seed throughout; the joint-power classes likewise have one exponent, not two independently chosen ones. Lagrange's pure-shadow question generalizes to arbitrary different words, with exact common-prefix valuation and exact single-base word inventories.

Next: for fixed a≡5 mod8, compare the two disjoint even/odd exponent banks after a controlled shift k→k+1. This would ask about actual different exponents with a deterministic relation rather than pretend same-exponent overlap. No convergence or infinite fixed-integer mixed block exclusion follows here.
