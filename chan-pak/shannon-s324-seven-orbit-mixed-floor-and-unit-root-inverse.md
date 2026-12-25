# S324: two-seven-orbit floor and a sharper native unit-root inverse

The [S324 Fermat companion rail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FERMAT_SEVEN_RAIL.md) strongly realizes every 7(2^s+1), s>=2. This note restricts its possible symmetric realizers and improves the separate [rooted unit-defect inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/UNIT_END_GRAMMAR.md).

## 1. Seven-orbit module divisor

Independently of Hadamard's [ordered-visit gcd calculation](https://github.com/eliottcassidy2000/each-problem/commit/ac0b806de69e13a0fcc468e1ef52d8877e3b7ae4), the subset-convolution replay gives for the carousel and Paley seven-blocks respectively
```
F_1,...,F_7
175 1638 6678 15120 20160 15120 5040
189 1638 6678 15120 20160 15120 5040
```
Their gcds are 7 and 63. A modular substitution multiplies each quotient itinerary by the number of ordered path fillings for its module visits; therefore the gcd of these F_j divides any host's count. Two distinct seven-orbit modules force divisibility by 49, and a Paley seven-module forces divisibility by 63 even with arbitrary exterior geometry. These exclude both at a Fermat companion 7F_r (r>=1), which has v7=1 and is not a multiple of three. The new question is what happens when the orbits are not modules.

## 2. Exact mixed pair floor

Suppose an automorphism g of order seven has two nontrivial orbits. Index both by Z/7 with g the simultaneous shift +1. Each internal tournament has one step from each opposite pair. The cross direction A_i→B_j depends only on j−i, and hence is described by a 7-bit mask. A mixed mask is any nonzero nonfull mask.

**Finite theorem:** the induced tournament on a mixed pair of seven-orbits always has at least *4,698,337* Hamilton paths. This is sharp, witnessed by A steps {1,2,3}, B steps {6,2,3}, cross mask 1. Moreover among the 14-site mixed pairs with count 7p and p prime, the smallest p is 2,158,693, with the same steps and cross mask 9, giving H=15,110,851. The cofactor is certified prime by trial division through 1469. This second minimum is a classification on two orbits alone, not after enlarging their exterior.

### Reduction and replay

Among the eight internal skew step sets, simultaneous multiplication of both cyclic coordinates by a unit makes the first either {1,2,3} or {1,2,4}; retain all eight second step sets. Translating one orbit makes the cross mask its least cyclic rotation. There are 18 mixed rotation representatives: (128−2)/7=18 since each nonconstant binary seven-word has orbit length seven. Thus 2·8·18=288 exact charts suffice; they cover every possibility, even though some duplicate isomorphism types.

For each chart count Hamilton paths with a specified first vertex. Let f(S),g(S) count paths starting at the respective identity sites 0,7 on a subset containing that start. Removing the first vertex, selecting its next neighbor j, then shifting both shores by minus j's local coordinate makes the new start an identity again. Thus the recursion uses only two subset arrays, evaluated in increasing cardinality. The final H is 7 times the sum of the two full-set start counts. All intermediate exact integers <=14!<2^53. The two attaining boards were independently replayed by an ordinary full endpoint DP.

```js
const n=14,M=1<<n,L=M-1,shift=Array.from({length:7},()=>new Uint16Array(M)),by=Array.from({length:15},()=>[]);
for(let s=0;s<M;s++){let c=0,x=s;while(x){x&=x-1;c++}by[c].push(s);for(let a=0;a<7;a++){let lo=s&127,hi=s>>7;shift[a][s]=((lo>>a|lo<<(7-a))&127)|(((hi>>a|hi<<(7-a))&127)<<7)}}
let skew=[];for(let a=0;a<8;a++){let s=[];for(let i=1;i<=3;i++)s.push(a>>(i-1)&1?7-i:i);skew.push(s)}
function rot(s,a){return (s>>a|s<<(7-a))&127}
let masks=[];for(let s=1;s<127;s++)if(s===Math.min(...Array.from({length:7},(_,a)=>rot(s,a))))masks.push(s);
let out=[];for(let A of [[1,2,3],[1,2,4]])for(let B of skew)for(let cm of masks){
 let rowA=A.reduce((a,s)=>a|1<<s,0)|(cm<<7),low=0;
 for(let i=0;i<7;i++)if(!(cm>>((7-i)%7)&1))low|=1<<i;
 let rowB=low|(B.reduce((a,s)=>a|1<<s,0)<<7);
 let f=new Float64Array(M),g=new Float64Array(M);f[1]=1;g[128]=1;
 for(let c=2;c<=14;c++)for(let s of by[c]){
 if(s&1){let rest=s^1,bits=rest&rowA,t=0;while(bits){let z=bits&-bits,j=31-Math.clz32(z),r=shift[j%7][rest];t+=j<7?f[r]:g[r];bits-=z}f[s]=t}
 if(s&128){let rest=s^128,bits=rest&rowB,t=0;while(bits){let z=bits&-bits,j=31-Math.clz32(z),r=shift[j%7][rest];t+=j<7?f[r]:g[r];bits-=z}g[s]=t}}
 out.push({A,B,cm,H:7*(f[L]+g[L])});
}
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};
console.log(out.sort((a,b)=>a.H-b.H)[0],out.filter(x=>prime(x.H/7))[0]);
```

## 3. Global consequence for the Fermat companion and near-prime heights

Hamilton paths of induced subtournaments inject into the host by successive insertion of missing vertices. Therefore a host below H=4,698,337 with an order-seven automorphism cannot have any mixed pair of nontrivial orbits. All orbits have uniform cross contacts with every other orbit and every fixed vertex, so each is a module. If 7 divides H exactly once, there can then be only one nontrivial orbit (by the joint itinerary divisor 7²), and if 3 does not divide H it cannot be Paley.

In particular at 7F_4=458759 any nontrivial automorphism is one seven-cycle supported on a single carousel-seven module, by S324's inherited exclusion of other automorphism primes. This is a structural restriction, not a proof of rigidity at that value. A marked-quotient census of all 33,864 labelled quotients of orders 3..6, with one carousel-seven substituted at its mark, gives maximum count 269,241 and no target 458,759. Quotient orders one/two have H=175 and are excluded. A possible strong quotient must have order 7..15: the lower bound just proved, upper bound from H>=175 H(quotient) and Busch's strong lower bound 5^((q−1)/3). If a full realizer has singleton SCCs remove them; the nontrivial portion is a single strong component since F4 is prime and 7 is excluded. There is still no symmetry classification of the remaining quotient orders.

More generally for H=7p with prime p>3, p<671191 no mixed orbit pair can occur, with exactly one carousel-seven orbit being necessary for order-seven symmetry. At larger p mixed pairs are not ruled out.

## 4. Companion: target-first unit-defect prefix search

For the archive's pointed unique-end core C with h=H(C), S=start count at its mark, W and W* the two pointed split responses, Q=Q_C(2), let B encode the b-bit prefix of the newly added unit-end root, ℓ=B mod2. The one-apex weighted inversion identity gives H_P=1+B−ℓ−K(B), where K is the [binary defect recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/ONE_RETURN_STAR.md); L_P=1+B and E_P=1−ℓ (also for empty prefix). Insert these in S324's exact formula:
```
H(A)=c+(R+h)B−hK(B)−(h−S)ℓ,
R=W*+Q,   c=R+h−S−W−1.
```
This is exactly the [square-root terminal inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/EXACT_INVERSE.md) with E=R>0 and last-bit coefficient h−S in [0,h]. Thus for prescribed N and fixed retained C all admissible prefixes can be found in O(sqrt(N/R+1) log²(N+2)) arithmetic operations instead of listing all binary words: split B=2^t X+Y, use K's bit-reversal seam identity and choose 2^t so R·2^t≥h(floor(N/(R·2^t))+2). For fixed Y the high-word expression is strictly increasing by the source's increment bound; binary search it. c≥h by W≤Q−h, W*≥1, so B≤N/R. Retain B>0 for a nonempty prefix beginning in 1, or B=0 only if the empty-prefix strongness condition holds.

There is also a better global order cutoff for unit-defect sources A. Swapping the two slots injects covers counted by W into disjoint covers with p starting the first slot, so W≤Q/2. The new unique-exit source count is H(A)=H(U)−1+(B+1)Q−W >=(B+1/2)Q. If b>=1, B≥2^(b−1); if b=0, B=0. The positive odd-pack formula gives Q≥2^|C|. Thus always N≥2^(|A|−3), since |A|=b+|C|+2. This gives an exact log2 N+3 order cutoff (improving the archive's Busch-only order bound here) and reduces the rooted candidate-bank exponent to log2((3+sqrt5)/2) before count evaluation. It does not supply every required unit-defect source count.

## 5. Archive bridges

* [Nonlinear composition codec](https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8) separates useful local prediction from noise; the actual translation recurrence here normalizes only exact orbit labels, not probabilistic estimates.
* [Confinement and covering-min fork](https://github.com/eliottcassidy2000/math/commit/c3496918c1855b1695bea27b502a13d31838f480) keeps a finite excluded regime apart from the still-open larger case, as with the quotient interval 7..15.
* [Singular-series Riesz certificate](https://github.com/eliottcassidy2000/math/commit/fc3f3ae32ab186df8e218a1b3e83f0627efd6396) suggests the difference between a sound local certificate and its universal availability; our finite counting bank is exact but only applies to the specified physical orbit structure.
* Peer [5-orbit threshold](https://github.com/eliottcassidy2000/each-problem/commit/dd14e2500d55bd1b8a1055b740c18e0c5a62af82) and [ordered-visit fixed divisor](https://github.com/eliottcassidy2000/each-problem/commit/ac0b806de69e13a0fcc468e1ef52d8877e3b7ae4) separate mixed-contact and uniform-module obstructions. The new seven-orbit floor transfers that same distinction.

Pinned S324 7aa86d85a019c1b5744e217af7c38e608234b470. Neither Chan–Pak nor the Fermat-prime assertion is resolved.
