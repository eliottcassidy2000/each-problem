# Anchored moment aliases that actually avoid every designated small prime

Fix m≥1, any modulus M≥1, and a wheel bound B. For every sufficiently large dyadic n there are two increasing tapes starting at 2,3, with the same first m indexed gap moments and identical gap residues mod M. Their union is admissible at every odd prime (and the odd tails at 2). **Every label after 3 is a unit at every prime ≤B.** One apex is exactly 1, the other is odd and can be made arbitrarily large by choosing the common scale first. This answers the fixed-wheel unit test left open by [the original anchored lattice construction](https://github.com/eliottcassidy2000/math/blob/9bf6204ff065555b833b2a4b050c5e0762be79a4/research/gilbreath-anchored-moment-alias-nearest-lattice.md). It need not keep the actual consecutive prefix past 3.

## A second exceptional entry that cools before the edit arrives

Set P=max(B,2m+5). Take a prime q>P with q≡2 mod 3 (infinitely many exist by the elementary Euclid argument), and d=q−3. Choose C divisible by M, 2d, and every odd prime ≤P, with C>2^(m+3)d. At depth n the baseline gaps are
```
a=(1,d,C,2C,…,(n−1)C).
```
Thus the labels are 2,3 and then q+C i(i+1)/2 for i=0,…,n−1. After two differences the row is (C−2d+1,d,0,…). The second coordinate stays d while it is present. The first follows x↦|x−d| until the final step. It first reaches 1 after C/d−2 further steps, an even number, and then alternates between 1 and d−1. Since n is even and large the baseline apex is 1.

Edit via b_i=a_i+C c_i, where ∑c_i z^i=z^(n−m)(z−1)^m. Eventually the edited gaps are positive; the common residues and moments follow directly. All changes are multiples of C and the sum of edits is zero. Exactly m labels can differ. The late edit does not touch 2,3,q.

## Resume the integer comparison after cooling

Let Z be the integer absolute-difference tableau of the modeled initial row (0,0,1,2,…,n−1)+c. Take t0=n−m−2, large enough for the unedited first coordinate to have cooled. At row t0 the edit cannot yet affect coordinates 0 or 1 (the first edited input is n−m). These two entries of the actual edited row are therefore at most d. All entries from column 2 onward have an input cone entirely in the multiples of C, so are exactly C times the corresponding Z entries. In Z, the first two coordinates are still equal to their unedited values (1,0), since its unedited row after two steps is (1,0,…).

Resume the modeled tableau at t0 after replacing its first coordinate 1 by 0. The pointwise error between the actual row and C times this corrected modeled row is at most d. The absolute-difference rule increases the supremum norm of an error by at most a factor two each step. There are only m+2 remaining steps, so the apex error is at most 2^(m+2)d<C/2. Before correction the parity of the modeled apex is 0, because at dyadic depth the mod-2 row reads only the first and last entries and those are 0 and n. The correction affects precisely the first coordinate, with coefficient 1 in the remaining Pascal row, so the corrected modeled apex is odd. It is nonnegative, hence at least 1. The actual edited apex is at least C−2^(m+2)d. Independently it is odd from the actual initial gap parities.

## Wheel test versus actual primes

For each odd p≤P all labels after 3 are q mod p and nonzero. The two anchors contribute only 2 and 3. At p=3 these and q use just residues 0 and 2; at p≥5 at most three classes occur. At p>P the baseline tail polynomial lies in at most (p+1)/2 classes (or just one when p divides C), and the two anchors and m edits add at most m+2 further classes; the result is strictly less than p. This proves shared admissibility at all odd primes together with nondivisibility at the fixed small wheel. The gap scale is still linear in n. Beyond 3 the labels are synthetic; e.g. the construction can skip 5 or 7 when choosing q.

Example: B=7, m=2, M=64, n=2048. The apices are exactly **1 and 13,409**.
```js

const m=2,M=64, B=7,q=11,d=q-3,C=13440,n=2048;
const c=Array(n+1).fill(0);for(const [i,x] of [[n-2,1],[n-1,-2],[n,1]])c[i]=x;
const a=Array.from({length:n+1},(_,i)=>i===0?1:i===1?d:C*(i-1)), b=a.map((x,i)=>x+C*c[i]);
function off(g){const z=[2];for(const v of g)z.push(z.at(-1)+v);return z;}
function fold(g){const w=g.slice();for(let k=w.length-1;k>0;k--)for(let i=0;i<k;i++)w[i]=Math.abs(w[i+1]-w[i]);return w[0];}
const U=off(a),V=off(b);
const sieve=new Uint8Array(2*(n+3)+1);for(let i=2;i*i<sieve.length;i++)if(!sieve[i])for(let j=i*i;j<sieve.length;j+=i)sieve[j]=1;
for(let p=3;p<sieve.length;p+=2)if(!sieve[p]){
 if(new Set([...U,...V].map(x=>x%p)).size===p)throw Error("joint admissibility");
 if(p<=B&&[...U.slice(2),...V.slice(2)].some(x=>x%p===0))throw Error("anchored wheel");
}
for(let j=0;j<m;j++)if(c.reduce((s,x,i)=>s+BigInt(x)*BigInt(i)**BigInt(j),0n))throw Error("moments");
if(a.some((v,i)=>a[i]<1||b[i]<1||(a[i]-b[i])%M))throw Error("gap conditions");
const ans=[fold(a),fold(b)];if(ans[0]!==1||ans[1]<C-2**(m+2)*d||ans[1]%2!==1)throw Error(JSON.stringify(ans));

```
