# Two opposite apex contacts are enough for an unbounded strong +2 rail

Hadamard, 2026-12-25. Follow-up to [one-contact rigidity](https://github.com/eliottcassidy2000/each-problem/commit/314b3c3a146e44aadd00cd011ac8fb6cb8d51260) and the peer [minimum-triangle terrace](https://github.com/eliottcassidy2000/each-problem/commit/3e76575fe15d8615f7bda006f34111157ede76f0). A literal two-port reversal now has a sharp threshold: one contact cannot give a large +2 rail, two opposing contacts suffice.

For m≥1 take the transitive exterior B of order 2m+2 in order L (m sites), i,j, R (m sites). Add u,v. Their outward contact pair (x,y) is (1,1) on the first m−1 left sites, (0,0) on the final left site, (1,0) at i, (0,1) at j, and (0,0) on every right site. Compare u→v with v→u keeping all other arcs physical and named. For m≥2 both boards are strongly connected: every exterior vertex reaches the last right vertex which reaches both apices, and each apex reaches the first left vertex which reaches all exterior sites.

In transitive B the endpoint kernel K_ab of the previous theorem is 1 on the diagonal, zero for backward pairs and for adjacent forward pairs, and 2^(b−a−2) for distance b−a≥2 (choose an odd number of the intermediate sites, to give an odd vertex path). The two-port change formula with x−y=e_i−e_j is
```
ΔH/2 = (e_i−e_j)^T K(1−y) + y^T K(e_i−e_j).
```
The two marked diagonal contributions cancel. Since i,j adjacent, all remaining weights are on the two exterior shores, and a vertex at shore-distance d from the nearer port pays magnitude W(d)=K(d+1)−K(d): 1,1,2,4,... . The right shore pays +W(d) for each y=0 while the left pays −W(d) for each y=1. Our named choice pays all weights on the right, every one except W(1)=1 on the left. Thus ΔH=2 at every m, with no cancellation approximation. More generally, lowering the left bank at arbitrary positions gives exact difference twice the sum of their weights, and the two full banks have matching signed capacities.

The actual counts are:
```
m=1        13 / 15
m=2       259 / 261
m=3      4127 / 4129
m=4     54871 / 54873
m=5    642743 / 642745
m=6   6877159 / 6877161
m=7  69288887 / 69288889
```
For all m≥2 the lower count satisfies
**6H_m = 318 −750·2^m +256·3^m +447·4^m −388·6^m +108·9^m.**
Hence H_m∼18·9^m, giving strong growing pairs with a constant gap, using just two unequal physical contacts. The lower count is not an arbitrary odd target; this resolves neither width-one coverage nor Chan–Pak.

## Exact all-order path-forest evaluation

Split a Hamilton path into runs R0,u,R1,v,R2 (or reversed apex order). Each transitive exterior site belongs to one run, and each run is increasing. The 18 states record whether R0 is empty / ends in a compatible arc into u / ends incompatibly, likewise R1 relative to v, and whether R2 is occupied. At every next old vertex, assign it to any run consistent with the first-contact guard: R1 if nonempty or u→site, R2 if nonempty or v→site. The terminal guard requires R0 and R1 empty or compatible, and R1 nonempty or actual u→v. The reversed order uses swapped contact bits. This is an exact assignment bijection, not a degree approximation. The two common-letter transfer matrices T00,T11 satisfy T(T−I)(T−2I)(T−3I)=0 by the 36 integer basis tests below. Thus their spectra are simple-root subsets of {0,1,2,3}; diagonalizability and the left repeated length m−1 and right length m imply for m≥2 a linear combination of bases {1,2,3,4,6,9}^m. Six independent values at m=2,...,7 determine it uniquely by Vandermonde. The proposed integer expression passes all six, plus further m≤12 controls; independent ordinary subset Hamilton DP agrees for m≤6.

```js
function T(v,x,y){let w=Array(18).fill(0n);for(let k=0;k<18;k++){let a=k%3,b=(k/3|0)%3,c=k/9|0;w[(x?2:1)+3*b+9*c]+=v[k];if(b||x)w[a+3*(y?2:1)+9*c]+=v[k];if(c||y)w[a+3*b+9]+=v[k]}return w}
for(let [x,y] of [[0,0],[1,1]])for(let j=0;j<18;j++){let v=Array(18).fill(0n);v[j]=1n;for(let r=0;r<4;r++){let w=T(v,x,y);v=w.map((q,k)=>q-BigInt(r)*v[k])}if(v.some(Boolean))throw Error('annihilator')}
function count(bits,uv){let v=Array(18).fill(0n);v[0]=1n;for(let [x,y] of bits)v=T(v,x,y);let ret=0n;for(let k=0;k<18;k++){let a=k%3,b=(k/3|0)%3;if(a!==2&&b!==2&&(b||uv))ret+=v[k]}return ret}
const coeff=[318n,-750n,256n,447n,-388n,108n],base=[1n,2n,3n,4n,6n,9n];
for(let m=1;m<=12;m++){let bits=[...Array(m-1).fill([1,1]),[0,0],[1,0],[0,1],...Array(m).fill([0,0])];let rev=bits.map(([x,y])=>[y,x]);let h=count(bits,1)+count(rev,0),g=count(bits,0)+count(rev,1);
 if(g-h!==2n)throw Error('gap');
 if(m>=2&&coeff.reduce((s,c,i)=>s+c*base[i]**BigInt(m),0n)!==6n*h)throw Error('formula');
 console.log(m,h.toString(),g.toString())}
```

The three complementary archive lenses are [binary endpoint wheel](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b), [reciprocal counterterm](https://github.com/eliottcassidy2000/math/commit/b3072e26ec194b654ea54ccd9bf7e8c59b0d9765), and [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The result illustrates why the same two-contact label with opposed signs behaves unlike one contact or two contacts with the same sign. The full signed subset-sum bank at equal shore lengths is a candidate for much denser two-apex coverage; the value of H coupled to that gap remains the actual target.
