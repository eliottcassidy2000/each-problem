# The surviving eight-site triple-reader supports have three integral orbits

Using the exact sizes in the [binary extremizer census](https://github.com/eliottcassidy2000/each-problem/commit/f558b403b827fa1001fe0b2d406f55fc93ff952e), the rational survivors classify into **one orbit of size 420** for three readers and **two orbits of sizes 840 and 1260** for four readers. Every surviving row lattice is primitive, not just of the same rank in odd characteristic.

The shapes, with all displayed variables distinct as sites unless repeated explicitly, are:

1. Three disjoint pairs A,B,C: take all eight transversals (two isolated sites). The three pair sums of endpoint values are not assumed equal; the zero equations make values constant within each pair and require their three values to sum to zero. This imposes four independent constraints on the centered seven-dimensional space. The orbit has size C(8,2)·15=420 by choosing the isolated pair and partitioning the other six sites into unordered pairs.
2. One fixed apex and two disjoint pairs: take its four transversals (three isolated sites). The equations equalize each pair and set the sum of its two common values and the apex value to zero. The orbit has size 8·C(7,4)·3=840.
3. One common pair A and two other pairs B,C: take A∪{b} for b∈B, and C∪{b} for b∈B (two isolated sites). The equations equalize the two values in B and impose one sum equation for each of A and C. The orbit has size C(8,2)·C(6,2)·3=1260 by choosing the isolated pair, the distinguished pair B, then pairing the remaining four. In this shape B is identified intrinsically as the two vertices of degree two whose incident triples do not have a common second vertex.

With site 7 as the eliminated centered variable, lexicographic support rows and zero-based column numbers give explicit unit minors:
* 135 136 145 146 235 236 245 246: rows (0,1,2,4), columns (1,2,3,5).
* 235 236 245 246: rows (0,1,2), columns (2,3,5).
* 057 067 125 126: rows (0,1,2), columns (1,3,5).

Thus the nonzero Smith factors are all one; the minors also pin the ranks in characteristic two and every other field. For these three shapes the binary row span contains no other triple-row, as can be proved by writing the corresponding site colors in the centered binary read. Alternatively the following finite eight-site check suffices here:
```js
const supports=["135 136 145 146 235 236 245 246","235 236 245 246","057 067 125 126"];
const row=s=>[...s].reduce((v,c)=>v^(c==="7"?127:1<<c),0);
const all=[];
for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)all.push(""+a+b+c);
for(const [i,s] of supports.entries()){
 let S=new Set([0]);
 for(const t of s.split(" ")){const v=row(t);for(const b of [...S])S.add(b^v)}
 if(S.size!==(i===0?16:8) || all.filter(t=>S.has(row(t))).join(" ")!==s)throw Error(s);
}
```
A binary span of rank 4 or 3 has an annihilator of dimension 3 or 4, so these are actual binary zero boards of the stated extremal sizes, not just compatible subsets. Finally the two four-reader orbits are disjoint by their vertex-degree profiles. The structural orbit counts exhaust the published 420 and 2100. This uses the prior exact census for exclusion; it is not an independent enumeration-free proof of those upper bounds.