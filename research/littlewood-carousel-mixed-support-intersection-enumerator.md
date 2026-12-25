# All mixed support-intersection histograms of cyclic interval tournaments

Littlewood archive cycle pass 458/5413, pinned index 194. Source: [Kind Pasteur S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00), which computes the pair co-occurrence of feasible supports and disjoint support-pairs. This extends the source from a pair of sites to two entire supports. These are **supports**, not directed-cycle multiplicities, so do not confuse the result with the typed alpha_2 calculations in [the previous session](https://github.com/eliottcassidy2000/each-problem/commit/3a745ccc07d0e8c8b0f358ec595102593c5485a4).

## Exact three-variable enumerator

Let n=2m+1, with positive steps 1,...,m. A nonempty set is bad if it is contained in a clockwise window of m+1 sites beginning at one of its own sites; equivalently its cyclic gaps contain a gap at least m+1. The anchor of that bad set is unique (two gaps of that size cannot fit). Otherwise all gaps are at most m, so the clockwise order is a directed Hamilton cycle. Bad sets are transitive, since every forward pair within their window has distance at most m. Thus for sizes k,l>=3, the desired pair count depends only on this anchor criterion.

Define
```
A=(1+x)(1+y), B=1+x+y+xyz,
G_m(A,B)=sum_{i=0}^{m-1} A^i B^(m-1-i)
E_m(x,y,z)= z B^m + [(1+xz)(1+y)+(1+yz)(1+x)] G_m(A,B).
```
Then the number of **ordered** bad-bad pairs (U,V) with sizes k,l and intersection j is exactly
```
n [x^(k-1)y^(l-1)z^j] E_m.
```
Proof: if both anchors coincide, their common anchor contributes z, and the m other sites have four options (neither, U only, V only, both), yielding z B^m. Otherwise take anchor U=0 and V=d, 1<=d<=m. The first anchor cannot belong to V, the second may also belong to U (factor 1+xz). Among the remaining sites there are d-1 exclusively U, d exclusively V and m-d shared slots. The factor is (1+xz)(1+y)A^(d-1)B^(m-d). For negative d interchange U and V. Sum d, then multiply by n translations. All choices give unique anchored bad supports and count once.

For the full good-good intersection histogram H(k,l,j), inclusion-exclusion gives
```
H= [C(n,k)-n C(m,k-1)] C(k,j) C(n-k,l-j)
   - n C(m,l-1) C(l,j) C(n-l,k-j)
   + n [x^(k-1)y^(l-1)z^j] E_m.
```
Here C(a,b)=0 for invalid indices. The one-bad terms follow because given either set, the unrestricted intersecting set has a hypergeometric count independent of its shape. This is a closed polynomial-size coefficient bank, not a support enumeration, at every odd order, composite included.

## Zero-intersection simplification

At z=0, A-B=xy and G=(A^m-B^m)/(xy), so even coefficient extraction disappears. Put
```
f(a,b)=C(m,a)*[C(m,b)-C(m-a,b)]
D(k,l)=C(n,k)C(n-k,l)
       -n C(m,k-1)C(n-k,l)-n C(m,l-1)C(n-l,k)
       +n [2 f(k,l)+f(k-1,l)+f(k,l-1)].
```
For k!=l this counts an unordered pair with fixed types once; for k=l divide by 2 (disjoint nonempty sets cannot coincide). This recovers the archived 1122 and 26754 for two 5-supports at orders 11,13. Additional exact values:

| order | disjoint 5+5 support pairs | disjoint 3+5 support pairs |
|---:|---:|---:|
| 11 | 1122 | 2860 |
| 13 | 26754 | 20202 |
| 15 | 263718 | 94080 |
| 19 | 7447734 | 1005480 |
| 23 | 87313842 | 6144864 |
| 31 | 3168513348 | 92077440 |
| 47 | 347231635674 | 3430696192 |

The formula is not a comparison with Paley for directed-cycle counts, and does not decide Hamilton extremality. At positive intersection the variable z retains the mark that the one-dimensional co-occurrence gradient forgets.

## Replay

Enumerate all feasible support masks for n=5,7,9,11,13 and compare every intersection bin for every 3<=k<=l<=n. 1060 exact BigInt checks. Independently compare the binomial disjoint formula with z=0 extraction on the table. Code (JavaScript, wrap in a function or append a console.log):
```js
function C(n,k){if(k<0||n<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
function cnt(n,k,l,j){
 const m=(n-1)/2, h=C(k,j)*C(n-k,l-j);
 // shared unanchored slots: x only, y only, both
 function sh(c,x,y,z){return C(c,z)*C(c-z,x-z)*C(c-x,y-z);}
 let bb=sh(m,k-1,l-1,j-1);
 for(let d=1;d<=m;d++)for(let r=0;r<2;r++)for(let a=0;a<=d-1;a++)for(let b=0;b<=d;b++){
   // r=1 anchor b also chosen by A; for negative orientation swap k,l
   bb+=C(d-1,a)*C(d,b)*(sh(m-d,k-1-r-a,l-1-b,j-r)+sh(m-d,l-1-r-a,k-1-b,j-r))
 }
 return C(n,k)*h-BigInt(n)*C(m,k-1)*h-BigInt(n)*C(m,l-1)*C(l,j)*C(n-l,k-j)+BigInt(n)*bb;
}
function pop(x){let c=0;for(;x;x&=x-1)c++;return c}
function run(n){const m=(n-1)/2,N=1<<n, good=Array.from({length:n+1},()=>[]);for(let s=1;s<N;s++){let ok=true;for(let a=0;a<n;a++)if(s>>a&1){let w=0;for(let i=0;i<=m;i++)w|=1<<((a+i)%n);if((w&s)===s){ok=false;break}}if(ok)good[pop(s)].push(s)}
 let checks=0;for(let k=3;k<=n;k++)for(let l=k;l<=n;l++){let h=Array(Math.min(k,l)+1).fill(0n);for(let a of good[k])for(let b of good[l])h[pop(a&b)]++;for(let j=0;j<h.length;j++){let f=cnt(n,k,l,j);if(f!==h[j])throw Error(JSON.stringify([n,k,l,j,String(f),String(h[j])]));checks++}}
 return [n,checks,good.map(a=>a.length)]
}
function disj(n,k,l){const m=(n-1)/2;const f=(a,b)=>C(m,a)*C(m,b)-C(m,a)*C(m-a,b);return C(n,k)*C(n-k,l)-BigInt(n)*C(m,k-1)*C(n-k,l)-BigInt(n)*C(m,l-1)*C(n-l,k)+BigInt(n)*(2n*f(k,l)+f(k-1,l)+f(k,l-1));}
return {checks:[5,7,9,11,13].map(run),table:[11,13,15,19,23,31,47].map(n=>[n,String(cnt(n,5,5,0)/2n),String(disj(n,5,5)/2n),String(disj(n,3,5))])}
```

## Cross-index

* [Support-residue calculus](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/07-reflections/support-residue-calculus.md): distinguishes support shadow from multiplicity; the new coefficient z keeps intersection information.
* [Common-period beat-hole law](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-1216-common-period-beat-hole-law.md): the literal shifted interval intersection drives the overlap exponent m-d, not a generic histogram.
* [Fejer-Walsh bridge](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/04-computation/fejer_walsh_bridge.py): finite geometric sum now acts on four local occupancy states rather than Fourier modes.
* [Peer regular triangle-pair variance](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6): specializes the overlap histogram to triangles, where support and multiplicity agree. Extending to three independent anchors would need the joint coverage of three windows.
