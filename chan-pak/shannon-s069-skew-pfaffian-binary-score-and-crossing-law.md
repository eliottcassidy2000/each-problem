# S69: the first skew determinant bits and the crossing-matching register

Archive [S69](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) proved that Pf(A−A^T) is odd in even order, and proposed a skein/crossing analogy. The following gives exact low binary digits and a literal signed chord expansion, independent of floating-point eigenvalue reconstructions in the archive.

Let T be a tournament on n=2m vertices, S=A−A^T with entries ±1 off diagonal, and O=#vertices having odd outdegree. Then

    det S ≡ 1 + 8*((O−m)/2)  (mod 16).

O−m is even since the sum of all degrees is m(2m−1). Thus the first potentially nonconstant determinant bit is precisely O mod4, independent of the chosen labels. Mod32 this score read fails, even with all NAMED degrees fixed.

## Exact chord-matching expansion

Fix order 0,...,n−1, and let E be the reversed arcs against the transitive order (where i<j normally i→j). For e=(i,j), put σ_e=(−1)^(i+j+1), and draw each edge as a chord. For a matching M⊂E (vertex-disjoint edges), let cross(M) count interleaving pairs. Then exactly

    Pf(S)= Σ_{M matching⊂E} (−2)^|M| (−1)^cross(M) ∏_{e∈M}σ_e.

Proof: expand each signed upper-transitive entry 1−2·1[e reversed] in the Pfaffian matching polynomial. Chosen marked edges must be a matching; the remaining vertices have transitive skew Pfaffian1, by its alternating expansion recurrence. The cofactor sign is the product of single-pair signs times (−1) for each interleaving pair. One can prove this by deleting marked pairs successively: each deleted vertex strictly between a later edge's endpoints changes that edge's sign; the parity of these counts is precisely the interleaving count. Thus all binary digits up to modulus 2^a need only matchings of size<a. These are marked crossing coefficients, not the topology of a knot or arbitrary Jones evaluation.

Write U=Σ_e σ_e, V=Σ_{disjoint pairs}σ_eσ_f(−1)^cross(e,f), W=#disjoint triples (sign irrelevant mod2). Then

    Pf(S) ≡ 1−2U+4V−8W (mod16)
    det S ≡ 1+4U(U−1)+8V+16(−UV+V−W) (mod32).

Mod16 only parity of V matters; it is the number of disjoint reversed-edge pairs. Write b=|E| and t=#reversed edges joining same-parity indices, so U=b−2t. The coefficient at 8 is binom(U,2)+V ≡ #overlapping edge pairs+t ≡ Σ_i binom(d_i,2)+t (mod2), where d_i are degrees in the undirected reversal graph. Also t≡b+Σ_{i odd}d_i (mod2) and Σ_i d_i=2b. Thus the bit equals (Σ_i d_i²)/2+Σ_{i odd} d_i modulo2. If k_even,k_odd count odd d_i on the two index parities, this is (k_even−k_odd)/2 mod2. The transitive baseline outdegrees n−1−i are odd at even i, so O=m−k_even+k_odd; changing sign makes no difference modulo2. This proves the displayed intrinsic formula.

For odd n=2m+1, each singleton deletion has even order; its O_j is exactly the number of odd outdegrees remaining, obtained by toggling the parity for each in-neighbor of deleted j. Therefore the 16-adic deletion determinant bank is a score-parity/neighborhood read. In a regular odd parent every deletion has O_j=m, so ALL these determinants are 1 modulo16, irrespective of the actual orientation. The next bit can retain finer information.

## Sharp failure of the score-only read at the next bit

At n=6 use upper-triangle lexicographic pair masks 12 and 73 (set bits reverse the transitive arc). Both have the same named outdegrees [3,4,3,3,2,0]. Their Pfaffians are 1 and 7, hence determinants 1 and49, residues 1 and17 mod32. No formula using just all named degrees can recover the next bit.

Exact replay: all labeled boards n=2,4,6 and 1000 pseudorandom n=8,10, total 34834 checks. Direct recursive Pfaffian with integer values; both congruences independently computed from score and reversal matching statistics.

```js
let tests=0,collision=null;function pf(S,ids){if(!ids.length)return 1n;let s=0n;for(let j=1;j<ids.length;j++)s+=(j%2?1n:-1n)*BigInt(S[ids[0]][ids[j]])*pf(S,ids.filter((_,k)=>k!==0&&k!==j));return s}let seed=123456789;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}let data=new Map();for(let n of [2,4,6,8,10])for(let trial=0;trial<(n<=6?1<<(n*(n-1)/2):1000);trial++){let S=Array.from({length:n},()=>Array(n).fill(0)),deg=Array(n).fill(0),es=[],u=0,v=0,w=0;for(let i=0,k=0;i<n;i++)for(let j=i+1;j<n;j++,k++){let b=n<=6?(trial>>k)&1:rand()&1;S[i][j]=b?-1:1;S[j][i]=-S[i][j];deg[b?j:i]++;if(b){let s=(i+j+1)%2?-1:1;es.push([i,j,s]);u+=s;}}
let dis=(a,b)=>!a.slice(0,2).some(x=>b.slice(0,2).includes(x));for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++)if(dis(es[i],es[j])){let [a,b,s]=es[i],[c,d,t]=es[j],cross=(a<c&&c<b&&b<d)||(c<a&&a<d&&d<b);v+=s*t*(cross?-1:1);for(let k=j+1;k<es.length;k++)if(dis(es[i],es[k])&&dis(es[j],es[k]))w++}
let p=pf(S,Array.from({length:n},(_,i)=>i)),det=p*p,O=deg.filter(d=>d%2).length,pred=BigInt(1+8*((O-n/2)/2));let d32=BigInt(1+4*u*(u-1)+8*v+16*(-u*v+v-w));if((det-pred)%16n||(det-d32)%32n)throw Error([n,trial,p.toString(),u,v,w,deg]);tests++;if(n===6){let key=deg.join(","),value=Number(det%32n);if(data.has(key)&&data.get(key).value!==value&&!collision)collision={key,old:data.get(key),now:{mask:trial,value,p:p.toString()}};data.set(key,{mask:trial,value,p:p.toString()})}}
console.log(tests,collision);
```

Archive lenses: [S68 signed arc coupling](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [binary cut-cycle nonsplitting](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). This complements [the prime-adic trace correction](https://github.com/eliottcassidy2000/each-problem/commit/07f2c166a7c30d45bd3ffda051a0bf5968f3c2d8), but does not claim determinant controls Hamilton counts, an all-bit A000568 formula, or a knot invariant.
