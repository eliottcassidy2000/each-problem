# Erdős #142 digit parent: all three roles yield a positive-proportion robust packing of size (24/13)^l

Extend [Euclid's adaptive ternary two-block example](https://github.com/eliottcassidy2000/each-problem/commit/b1e0bc78fb8e7006a91871f392d6700f5ab098bf). His selected perfect middle matching has only 2^z distinct centers when the seam word has z zero digits; the robust cost allowing center deletion is then 2^z, typically about 2^(l/3). We now use *all* equality edges, including additional carry patterns not used by that selected involution. The result is an exponential improvement in robust disjoint triple packing on a positive proportion of seams, not a linear-in-parent-size result or a theorem for extremizers.

Use his construction unchanged: D={sum x_i 3^i:x_i∈{0,1}}, B=2^l, M=(3^l−1)/2, H=floor((M+1)/6), t_j=−1−6j (0≤j<H), R=2B. Parent comprises the two translated D blocks. In their local coordinates, legal equality triples are distinct middle endpoints x,x'∈D with x+x'−2y=t_j, outer center y∈D. All such triples are valid edges on the lower same lift lane of the actual parent. A robust deletion must meet each triple, so a collection with disjoint middle endpoints and distinct physical centers is a certificate independent of whether the centers may be removed.

## Full color bank and its fractional load

For any odd t∈[−M,−1] and center y, let S=t+2y. The color is active iff 0≤S≤2M. Indeed every integer in this range has l ternary digits; any digit 0 forces x_i=x'_i=0, digit 2 forces both 1, digit 1 permits either order of (0,1). The odd S has at least one digit 1, so the two endpoints differ. The color's endpoints form a subcube Q_y of size 2^k, k the number of 1 digits of S; opposite choices in the k free bits give a perfect matching on Q_y. At least B/2 colors are active because y≥M/2 suffices, and D is symmetric about M/2.

Define the endpoint load
L_t(x)=Σ_(y active:x∈Q_y) 1/|Q_y|,
and V_t=Σ_(x∈D)L_t(x)^2. This is the endpoint marginal of a uniform one-per-color fractional selection. Equivalently for all integer t (even t included harmlessly for the moment calculation),
L_t(x)=Σ_(x',y∈D:x+x'−2y=t) 2^(−d_H(x,x')),
where d_H uses the 0/1 digit words.

A maximal rainbow matching of m triples uses 2m middle endpoints U and m centers. For every remaining active center, at least half of its cube Q_y lies in U, or an entirely unused opposite pair would augment the matching. Thus (B/2−m)/2 ≤ Σ_(x∈U)L_t(x) ≤ √(2m V_t). If m<B/4 this gives m≥B²/(128 V_t). If m≥B/4 the same bound holds since V_t≥B/4 by Cauchy–Schwarz and at least B/2 active colors. This exact certificate requires actual endpoints, not a scalar edge count.

## Exact all-target second moment

Summing over all t both signs, two terms in V_t collide exactly if
x'−x''−2(y−y')=0,
with shared x. Factor weighted digit contributions. For x'_i=x''_i, summing the two choices of shared x_i contributes 1+1/4=5/4. For unequal bits it contributes 1/2+1/2=1. Thus the difference x'_i−x''_i has weighted counts (1,5/2,1) on −1,0,1. The independent y difference has counts (1,2,1). Convolving after multiplying the latter by −2 gives total digit difference u_i∈[−3,3] with weights
```
u: −3 −2 −1  0  1  2  3
w:  1 5/2 3  5  3 5/2 1.
```
To sum Σ_i3^i u_i=0, start carry c=0, require c+u divisible by3, update c'=(c+u)/3, finish c=0. Carries lie in {−1,0,1}. Lumping the two nonzero carries by symmetry gives the row transfer on zero/nonzero states
```
M = [[5,2],[3,5/2]].
```
Its eigenvalues are 13/2 and 1; the zero-to-zero entry of M^l is
Σ_t V_t = (8/11)(13/2)^l+3/11.
This is exact even with the diagonal x=x' in the all-target controls (those diagonals never enter odd seam t).

There are H≥3^l/24 distinct scanned targets for l≥3. Hence their average V_t is at most 24 B (13/12)^l. For every fixed ε∈(0,1), on at least (1−ε) of seams V_t≤(24/ε)B(13/12)^l. Combining with maximal matching yields the robust pack
```
m >= (ε/3072) (24/13)^l
```
on at least that fraction of seams. Equivalently size Ω_ε(R^0.88452278258...). The exponent is rigorous, not inferred from sample greedy behavior. Compared with the canonical 2^(l/3) center bank it demonstrates why keeping the full carry alphabet matters. The moment method is only a lower bound; greedy samples through l12 often reach 0.2B or more and do not establish a linear asymptotic. A better weighting of each color's opposite pairs might improve the exponent; the critical target is a uniform O(B) load second moment on a positive fraction of seams.

## Replay

Exact literal tensor collision replay through l7 verifies the closed moment before using it: scaling L_t by 2^l, the total square sum is (8·26^l+3·4^l)/11. All scanned seams through those sizes test ≥B/2 active colors and exact lower bound from greedy maximal matching, 277 checks. These controls use all colors, not Euclid's selected digit involution.

```js
let checks=0,out=[];for(let l=1;l<=7;l++){let B=1<<l,D=Array.from({length:B},(_,i)=>{let z=0,p=1;for(let k=0;k<l;k++,p*=3)if(i>>k&1)z+=p;return z}),M=D.at(-1),L=Array.from({length:4*M+1},()=>new Uint32Array(B));const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
for(let x=0;x<B;x++)for(let z=0;z<B;z++){let w=2**(l-pop(x^z));for(let y=0;y<B;y++){let t=D[x]+D[z]-2*D[y];L[t+2*M][x]+=w}}
let v=0n;for(let row of L)for(let w of row)v+=BigInt(w)**2n;
let exp=(8n*26n**BigInt(l)+3n*4n**BigInt(l))/11n;if(v!==exp)throw Error("collision "+l);checks++;
if(l>=3){let H=Math.floor((M+1)/6);let nheavy=0;for(let j=0;j<H;j++){let t=-1-6*j,row=L[t+2*M],S=row.reduce((s,x)=>s+x*x,0)/B**2;if(S>2*Number(v)/B**2/H)nheavy++;let centers=[];for(let y=0;y<B;y++){let s=t+2*D[y];if(s<0||s>2*M)continue;let a=0,ones=0;for(let k=0;k<l;k++,s=Math.floor(s/3)){if(s%3===2)a|=1<<k;if(s%3===1)ones|=1<<k}centers.push([a,ones])}if(centers.length<B/2)throw Error("centers");let used=new Uint8Array(B),m=0;for(let [a,ones] of centers){let rest=ones^(ones&-ones);for(let s=rest;;s=(s-1)&rest){let x=a|s,z=a|(ones^s);if(!used[x]&&!used[z]){used[x]=used[z]=1;m++;break}if(s===0)break}}if(128*m*S<B*B-1e-7)throw Error("packing");checks++;}if(nheavy>H/2)throw Error("Markov");out.push({l,H,nheavy,scaledMoment:String(v)})}}
return {checks,out};
```

Three fresh archive bridges:
* [Rainbow menu matching cuts](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/rainbow-menu-matching-cut-lower-bound-and-quinary-bracket.md): opposite choices form a physical perfect matching per color, and simultaneous coverage depends on their overlap, not cardinality sums.
* [All-even Cantor detuning moments](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/erdos367-cantor-all-even-grid-detuning-moments.md): positive finite ternary transfer controls a moment via a Perron eigenvalue. The two-state 13/2 clock here is a different exact digit convolution, coupled to matching.
* [Binary-tail all-moment tensor energy](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/cauchy-pi-two-digit-tail-tensor-energy-all-moments.md): actual correlations and a common coordinate cannot be replaced by independent digit means. The shared endpoint x is precisely the surviving register in this moment.

Together with [our popular-single-center ceiling](https://github.com/eliottcassidy2000/each-problem/commit/f0c7d8d7fa6b472d327890a70ee1b6ca3138a7fe), this isolates the collective bank of many relatively light centers. It neither shows that r₃ extremizers contain these sparse ternary blocks nor settles a signed mean.
