# An odd first failure needs a late odd toll before its terminal step

This strengthens the [reverse-Lucas exclusion of the odd two-unit route](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-two-unit-mersenne-reverse-word.md) and the [first-failure terminal collar](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-first-failure-terminal-collar.md). The point is not a larger wheel for the previously closed route. This excludes a whole class of mixed terminal words and applies regardless of the total geometric toll or the size of the top half-gaps.

Take the normalized absolute-difference wall starting with the half-gaps of consecutive odd primes. Suppose a first failure at depth d has **odd** height h≥3 and s is the last earlier depth where the wall is one. The larger-parent route must pass through the marked height h+1 in row s. A toll is the height of the other (subtracted) parent, and we name its row by the depth of the *child*. The final step immediately after s already pays one; it is **not** the step counted here.

**Result.** Every such route has an odd toll in some child row **strictly after 1,048,576 and at or before s**. In particular no such first failure can have a terminal band with 1,048,576-periodic parity, irrespective of the values or the pattern within a period. This statement is unconditional for the actual odd-prime input; it does not exclude even failures or arbitrarily late odd tolls.

## General marked parity certificate

Let Q≥2 be a power of two and b_i be the top half-gap parity bits. For a finite candidate depth d, define x_i=b_i XOR b_(i+Q) on the available prefix. The following are audited using a cutoff D<d, with all reads at indices at most D:

1. For each binary digit a<log₂Q, x has two ones exactly 2^a positions apart.
2. The x word has a one with a zero immediately before and after it.

These witnesses imply first that s≥Q. Otherwise φ^Q, where φ is the XOR difference operator, applied to the row-s terminal strip is zero except at its marked last entry, a one. Thus x's first one has index d−Q. Since at least one observed x_i is one with i+Q≤D<d, this is impossible.

Suppose now that the last s+1 top parity bits are Q-periodic. Read from the right, as r_j=b_(d−j), and let B_j be the Q-periodic extension of those bits to the full reversed prefix. Its s-th XOR differences vanish since (1+shift)^Q=1+shift^Q and s≥Q. Let u_j=r_j+B_j in F₂ and U(z) be its truncated generating series. The first s+1 entries vanish, and the reversed row-s strip is zero followed by ones. Consequently
```
(1+z)^s U(z) = z^(s+1)/(1+z)   modulo z^(d+1),
u_j = [s is a binary submask of j−1]  for 1≤j≤d.
```
This is the reverse-Lucas impulse on top of the *arbitrary* periodic baseline, rather than a constant baseline. Put W(m)=[s is a submask of m]. On the tested indices, Q-periodicity cancels B, leaving x_i=W(d−i−1)+W(d−i−1−Q). Both arguments are nonnegative and their low log₂Q bits agree.

If x_i=1, every low bit set in s must be set in d−i−1. A second one at i+2^a flips bit a in that integer, so it forces bit a of s to be zero. The first family of witnesses forces Q|s. But now W depends only on the quotient by Q. The x word is constant in each aligned block of length Q, with a common alignment determined by d. An interior isolated one is impossible for *any* alignment, by the second witness. Thus the terminal parity band is not Q-periodic.

To turn this into an arithmetic route obstruction, suppose all tolls from child row Q+1 through s are even. The marked value at row s is even, so every value on the chosen route down to its row-Q ancestor is even. Inside the terminal cone, if an entire row has even entries then its parental row has constant parity, because neighboring parents have an even difference. The chosen even ancestor pins that constant to zero. Descending by rows from s to Q proves that the whole terminal row Q is even. Equivalently its top band is Q-periodic, since Q is dyadic. This contradicts the certificate.

## Actual prime replay

For Q=2^20 the witnesses fit through index D=1,572,868 (using consecutive odd primes through 25,117,343). The isolated one of x is at index 4. The paired witnesses for successive distances 1,2,...,2^19 start at
```
18,4,4,10,4,4,6,6,6,4,6,4,4,4,6,6,4,4,6,4
```
There is no earlier failure at d≤D: integer folding of the same actual prefix shows a binary wall until the whole remaining row is binary at depth 161, after which binary values remain binary under absolute difference. The 32,768 certificate gives the smaller independent fixture D=49,158, with binary absorption by depth 94.

```js
function fixture(max){
const B=new Uint8Array(max+1),p=[];for(let i=2;i<=max;i++)if(!B[i]){if(i>2)p.push(i);if(i*i<=max)for(let j=i*i;j<=max;j+=i)B[j]=1;}
const gap=p.slice(1).map((q,i)=>(q-p[i])/2),b=gap.map(x=>x&1);

return {gap,p,b};}
function witness(b,Q){
 const xor=i=>b[i]^b[i+Q];
 const pair=[];for(let u=1;u<Q;u*=2){let j=0;while(!(xor(j)&&xor(j+u))){if(++j+Q+u>=b.length)throw Error("missing");}pair.push([u,j]);}
 let i0=1;while(!(xor(i0)&&!xor(i0-1)&&!xor(i0+1))){if(++i0+Q+1>=b.length)throw Error("missing isolated");}
 const D=Q+Math.max(i0+1,...pair.map(([u,j])=>j+u));
 return {Q,pair,i0,D};
}
function fast(gap,D){
 let w=Int32Array.from(gap.slice(0,D+1));
 for(let end=w.length;end;--end){
   if(w[0]>1)throw Error("wall "+(D+1-end));
   let mask=0;
   for(let j=1;j<end;j++){const d=w[j]-w[j-1],v=(d^(d>>31))-(d>>31);w[j-1]=v;mask|=v;}
   if(mask<=1)return D+2-end;
 }return D+1;
}
const {gap,p,b}=fixture(30000000);
for(const [Q,D,depth] of [[32768,49158,94],[1048576,1572868,161]]){
  const got=witness(b,Q);
  if(got.D!==D||fast(gap,D)!==depth)throw Error("bad certificate");
  console.log({...got,lastPrime:p[D+1],binaryRow:depth});
}
```

The finite anchor certifies an all-future necessary condition, not that the final odd toll can never occur. No probabilistic prime model or wheel-admissible substitute is used.
