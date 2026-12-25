# S96: exact joint Gaussian/Eisenstein congruence ceiling, with a physical cyclotomic difference

**Proved.** [KPS March 14 S96](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49), chronological index 264, pass 528. The source's actual computation uses the labelled forward-edge polynomial F_T(z)=sum over directed Hamilton paths P of z^(number of increasing label steps). Thus H=F_T(1), not F_T(2); the latter evaluation belongs to a different polynomial (odd-cycle packing). Let i²=-1, ω²+ω+1=0 and put S=F_T(-1), G=F_T(i), E=F_T(ω).

For every fixed n>=10, the maximal universal modulus of H determined by each indicated exact observer is:

| observer | sharp modulus |
|---|---:|
| S | 2 |
| G | 2 |
| E | 6 |
| S,G | 4 |
| S,E | 6 |
| G,E | 6 |
| S,G,E | 12 |
| norms of both G,E | 2 |

The last row additionally determines H² mod24, and no stronger universal modulus of H². The proof of the bounds applies at every n; the stated size is a common threshold where the sharp witnesses are available, not a claim of minimum threshold for each row. For G,E,S jointly we exhibit an actual *polynomial difference* exactly z²Φ_2(z)Φ_3(z)Φ_4(z), not just matching complex numbers.

## Why the congruences hold

Write G=a+bi, E=u+vω. If two integer polynomials have equal evaluations at the chosen primitive roots, their difference is divisible by the product of the corresponding distinct monic cyclotomic factors, since each is irreducible over Q and Gauss's lemma gives an integral quotient. At 1 the values Φ_2(1),Φ_3(1),Φ_4(1) are 2,3,2. All H are odd by Rédei, supplying the factor 2 even when only E is observed. This gives the table's lower bounds.

For explicit decoding, H mod3 equals u+v mod3, by reducing ω->1 in Z[ω]/(1-ω). For the dyadic pair S,G, let r_j count paths with increasing-label count j mod4. Then (H+S)/2=r_0+r_2≡a mod2, so H≡2a-S mod4. The triple gives the unique CRT solution mod12.

The Gaussian norm is a²+b² and Eisenstein norm is u²-uv+v². The latter is congruent to (u+v)² modulo 3, hence fixes H² mod3. Since H is odd, H²≡1 mod8. Together the norms determine H² mod24 but not H mod3 as the witness below shows.

## Sharp physical witnesses

Use lexicographic masks: for i<j the corresponding bit is 1 iff i→j. List F coefficients in increasing degree. A zero-free monomial is not assumed: all low coefficients are actual Hamilton ascents.

| observer | masks and sizes | H | equal read / difference |
|---|---|---|---|
| S | n=3 masks 1,2 | 1,3 | S=-1 |
| G | n=4 masks 9,18 | 3,5 | G=-1+2i |
| E, also E and S | n=5 masks 147,290 | 5,11 | E=-3-4ω, S=3 |
| S and G | n=5 masks 206,298 | 11,15 | G=-5+4i, S=-1 |
| G and E | n=6 masks 6498,9282 | 23,29 | G=-9-10i, E=1-8ω |

These examples prove sharpness on their respective rows by the size of the H gap (2,2,6,4,6). Every pair can be padded by a source with the largest label so the new compulsory path step is descending and F unchanged.

For the joint triple, form two ordered sums of blocks, assigning the first block larger labels than the second; then every Hamilton path goes through them in that order, and the connecting step is descending. Thus F on the joined board is the product of its block polynomials. Take
```
A = (n=3, mask 5) followed by (n=6, mask 21041)
    F_A = (2z+z²)(z+9z²+16z³+2z⁴+z⁵)
B = (n=4, mask 23) followed by (n=6, mask 4665)
    F_B = (z+2z²)(z+15z²+8z³+z⁴)
```
A has 9 sites and H=87, B has 10 sites and H=75. Pad A with a largest-labelled source. The exact polynomial difference is
```
F_A-F_B = z²(1+2z+3z²+3z³+2z⁴+z⁵)
        = z²(z+1)(z²+z+1)(z²+1).
```
Both boards read S=7, G=35, E=1+20ω. The gap at 1 is exactly 12. This establishes the universal congruence ceiling without presuming every abstract polynomial difference is physically realizable. For arbitrary n>=10 pad both by largest-labelled sources. The sharpness witnesses need not be strong; a strong-wrapper theorem remains separate.

For the joint norms at n=6 masks 83 and 262 have respective H=17,19 and identical norms (157,91); their H gap 2 proves the parity-only ceiling. They have H² gap 72. Masks 60 and 569 have H=23,25 and identical norms (289,169), with square gap 96. Together gcd(72,96)=24 proves the H² ceiling. Padding preserves norms. The norm statistic itself depends on the vertex labels in general; it is not an unlabelled tournament invariant without specifying a label convention or averaging.

## An independent modular obstruction to the archived Paley/Eulerian equality

Write A_m(z) for the Eulerian ascent polynomial, with A_m(z)/(1-z)^(m+1)=sum_(k>=0) (k+1)^m z^k. For any odd prime p, reduce the m=p-1 identity over F_p. The coefficient (k+1)^(p-1) is 1 unless k≡p-1 mod p and 0 there. Hence
```
A_(p-1)(z) ≡ (1-z)^(p-1) - z^(p-1)
            ≡ 1+z+...+z^(p-2) (mod p).
```
The first equality follows after multiplying by (1-z)^p=1-z^p; the second by the binomial coefficients modulo p. Evaluate at ω in Z[ω]/p: for p≠3, the result is 0 if p≡1 mod3, and 1 if p≡2 mod3. Eulerian reciprocity A_m(z)=z^(m-1)A_m(z^-1) implies that multiplying A_m(ω) by a suitable power of ω makes it real, hence an ordinary integer (because it is an Eisenstein integer). Thus |A_(p-1)(ω)| is an integer, not divisible by p for p≡2 mod3.

A Paley tournament over F_p, p≡3 mod4, has Hamilton count divisible by p: translations act freely on the ordered Hamilton paths. Therefore **for every prime p≡11 mod12 the archived proposed equality |A_(p-1)(ω)|=H(Paley_p) is impossible**, independently of any extremality theorem. At p=11 the exact Eulerian value is -448821 while the known Paley H is 95095. This obstructs the Paley equality, not equality with an unknown global H maximizer by a new theorem. The finite coincidences at p=3,7 do not imply an infinite family. The p=3 source uses A_3, not A_(p-1), so the indexing is already inconsistent there.

For completeness, the valid expectation identity is Σ_T F_T(z)=2^(binom(n,2)-n+1) A_n(z), since each prescribed path fixes n-1 independent edges. At n=5, A_5(i)=-64, total -4096. Rédei gives odd S and F_T(1)=H for the actual forward-edge polynomial. These are exact identities, unlike the claimed generic continuous rotation encoding all tournament information.

## Reproducibility

The base scan evaluates the coefficient groups mod4 using subset/last/path DP (33,864 labelled boards at n=3..6). The combined root product search used 3,926 distinct coefficient vectors through n=6, and found the sharp triple by the 75,761st nondecreasing product pair. The displayed witness formulas are verified by polynomial multiplication, so sharpness does not rely on exhausted absence of other collisions.

```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
function inv(n,m){let A=new Int8Array(n*n),bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i*n+j]=(m>>bit++)&1;A[j*n+i]=1-A[i*n+j]}let N=1<<n,D=new Int32Array(N*n*4);for(let v=0;v<n;v++)D[((1<<v)*n+v)*4]=1;for(let s=1;s<N;s++)for(let v=0;v<n;v++)if(s>>v&1){let u0=(s*n+v)*4;for(let w=0;w<n;w++)if(!(s>>w&1)&&A[v*n+w]){let u1=(((s|1<<w)*n+w)*4),b=Number(v<w);for(let r=0;r<4;r++)D[u1+((r+b)&3)]+=D[u0+r]}}let c=[0,0,0,0];for(let v=0;v<n;v++)for(let j=0;j<4;j++)c[j]+=D[((N-1)*n+v)*4+j];return {H:c.reduce((a,b)=>a+b,0),a:c[0]-c[2],b:c[1]-c[3],S:c[0]-c[1]+c[2]-c[3],c}}
let out=[];for(let n=3;n<=6;n++){let maps=[new Map(),new Map(),new Map(),new Map()],g=[0,0,0,0],wit=[[],[],[],[]];for(let m=0;m<2**(n*(n-1)/2);m++){let {H,a,b,S,c}=inv(n,m),keys=[a+','+b,String(a*a+b*b),a+','+b+','+S,a+','+b+','+Math.abs(S)];for(let j=0;j<4;j++){let x=maps[j].get(keys[j]);if(x){let d=H-x.H,gg=gcd(g[j],d);if(gg!==g[j]){g[j]=gg;wit[j].push({key:keys[j],x,y:{H,m,a,b,S,c}})}}else maps[j].set(keys[j],{H,m,a,b,S,c});}}out.push({n,g,wit})}console.log(out);
```

For the triple search, the following records the exact coefficients and evaluates their grouped residues. 
```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
function poly(n,m){let A=new Int8Array(n*n),bit=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i*n+j]=Math.floor(m/2**bit++)%2;A[j*n+i]=1-A[i*n+j]}let N=1<<n,D=new Int32Array(N*n*n);for(let v=0;v<n;v++)D[((1<<v)*n+v)*n]=1;for(let s=1;s<N;s++)for(let v=0;v<n;v++)if(s>>v&1){let u0=(s*n+v)*n;for(let w=0;w<n;w++)if(!(s>>w&1)&&A[v*n+w]){let u1=(((s|1<<w)*n+w)*n),b=Number(v<w);for(let r=0;r<n-b;r++)D[u1+r+b]+=D[u0+r]}}let c=Array(n).fill(0);for(let v=0;v<n;v++)for(let j=0;j<n;j++)c[j]+=D[((N-1)*n+v)*n+j];return c}
function keys(c){let c4=[0,0,0,0],c3=[0,0,0],c8=Array(8).fill(0);for(let i=0;i<c.length;i++){c4[i%4]+=c[i];c3[i%3]+=c[i];c8[i%8]+=c[i]}let a=c4[0]-c4[2],b=c4[1]-c4[3],S=c4[0]-c4[1]+c4[2]-c4[3],u=c3[0]-c3[2],v=c3[1]-c3[2],f=c8.slice(0,4).map((x,i)=>x-c8[i+4]);return [[a,b,S,u,v].join(','),[a,b,u,v].join(','),[S,u,v].join(','),[a,b,S,u,v,...f].join(','),f.join(','),[a,b,...f].join(','),[S,a,b,...f].join(',')]}
let bank=new Map();for(let n=1;n<=6;n++)for(let m=0;m<2**(n*(n-1)/2);m++){let c=poly(n,m),key=c.join(',');if(!bank.has(key))bank.set(key,{n,m,c,H:c.reduce((a,b)=>a+b,0)})}
let B=[...bank.values()],map=new Map(),g=0,wit=[],tries=0;
function mul(a,b){let h=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)h[i+j]+=a[i]*b[j];return h}
outer:for(let i=0;i<B.length;i++){for(let j=i;j<B.length;j++){let x=B[i],y=B[j],c=mul(x.c,y.c),n=x.n+y.n,H=x.H*y.H,key=keys(c)[0],old=map.get(key);tries++;if(old){let gg=gcd(g,H-old.H);if(gg!==g){g=gg;wit.push({old,new:{x,y,H,n,c},key});if(g===12)break outer}}else map.set(key,{x,y,H,n,c})}}
console.log({bank:B.length,tries,g,wit});
```

## Fresh archive lenses

- [Paley endpoint observer and CM order](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/session54_reframed_numerology_20261025/paley-endpoint-observer/RESULT.md): retaining actual named endpoint coefficients distinguishes an integral order from a scalar norm.
- [Paley ternary minority cube](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/research/cauchy-paley27-minority-cube-critical-group.md): reducing modulo the Eisenstein coordinate preserves a two-dimensional block, not the same integer as a complex absolute value.
- [Gaussian and Eisenstein norm-divisor alternatives](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/research/fermat-second-orientation-escapes-every-fixed-algebraic-curve.md): a scalar norm can hide branch information; here the explicit pair of norm collisions gives the congruence ceiling.
- [Gauss's full Eisenstein read](https://github.com/eliottcassidy2000/each-problem/commit/9bd69495de026e5ddade04ff853efd1b077c479a) establishes its modulus 6 and norm-only loss; the joint Gaussian/signed/Eisenstein witness shows exactly how much the combination repairs. [Fermat's strong E=1 wrapper obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9d3eed9ee4222a4d479d41b248122d2c06e6e344) shows why our cheap ordinal joins do not automatically extend to a strong-board theorem.

Next: realize the full nontrivial dyadic root bank including order eight with a comparably small physical difference, or find a strong pair attaining the sharp joint modulus. No general Hamilton-spectrum proof is claimed.
