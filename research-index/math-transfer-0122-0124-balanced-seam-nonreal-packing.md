# Transfer 122–124: nonreal packing roots at the most balanced named seams

- [122, opus S42](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9): sparse triangle matchings can coexist with increased long-cycle counts. Its sampled order-nine dichotomy is historical evidence, not a standalone all-order proof.
- [123, opus S43](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550): the bad deletion bottleneck has its own named structure; the session subsequently imports the completed H=21 exclusion. Finite height coverage is not full Chan–Pak.
- [124, opus S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3): order reversal proves forward-edge palindrome, whereas congruences of individual marked position sets require additional structure.

## Most-balanced witness

[Cauchy's disturbed seam example](https://github.com/eliottcassidy2000/each-problem/commit/1b7c15463a82a84e77eae189109f0fee8c2985cc) rules out a requirement of one fully dominant seam. The same conclusion persists when all three **named** seams are as close to balanced as possible.

Take three cyclic triples in order, internal cycle i→i+1 mod 3. Between each earlier and later block orient earlier slot i to later slot j precisely if 3i+j is in {0,1,5,6}; otherwise reverse the arc. Thus the common 3×3 seam has four forward and five backward edges. This is the repeated ordinal seam with binary mask 99 in least-significant-bit row-major order. Every named seam is 5:4, the best possible since there are nine cross edges. Even if the partition is forgotten and one searches *all* triangle partitions, no seam is worse than 6:3: 36 partitions exist, and their respective maximum seam counts take just 5 and 6.

The actual odd directed cycle counts at lengths 3,5,7,9 are 27,108,360,181. Pair counts are 108 triangle–triangle and 162 triangle–pentagon. The triangle-only and full odd-packing polynomials are therefore

    I₃(x) = 1+27x+108x²+36x³, discriminant 2484432;
    I(x)  = 1+676x+270x²+36x³, discriminant −11130815376.

The full polynomial has nonreal roots while the triangle-only polynomial does not. So even the existence of a perfectly near-balanced partition, or a uniform bound of 6:3 across *every* partition, cannot impose full real-rootedness.

## Complete replay within two repeated-mask families

In the ordinal template use the same mask for earlier-to-later directions at all three seams. In the circular template use it for 0→1, 1→2, 2→0. There are 512 masks per template. At degree three both families always retain the named partition. The ordinal/circular templates have respectively 14/26 masks with negative full discriminant, of which 6/18 use a maximally balanced mask of weight 4 or 5. Neither template has a triangle-only negative discriminant. Among the failing full polynomials, the smallest worst-over-all-partitions seam count is 6 in the union of the two templates. This is a finite statement about these particular templates, not the best possible bound among all order-nine tournaments.

The archive operations of matching vs long-cycle supply, named deletion, and palindromic versus marked coordinates point to separate observers rather than one seam scalar. The next test is whether a board with *every* possible triangle partition exactly 5:4 on every seam can still fail.

### Exact replay (Node.js)

```js

const n=9,all=(1<<n)-1,bt=x=>31-Math.clz32(x),pop=new Uint8Array(1<<n);for(let i=1;i<=all;i++)pop[i]=pop[i>>1]+(i&1);
function build(mode,mask){const A=new Uint16Array(n);
for(let z=0;z<3;z++)for(let i=0;i<3;i++)A[z*3+i]|=1<<(z*3+(i+1)%3);
for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){let a=u*3+i,b=v*3+j;if(mode&&u===0&&v===2){a=v*3+i;b=u*3+j;}if(mask>>(3*i+j)&1)A[a]|=1<<b;else A[b]|=1<<a;}return A;}
function cycles(A){const C=new Uint16Array(1<<n);const D=new Uint16Array((1<<n)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<=all;m++){let h=bt(m&-m);for(let w=m;w;w&=w-1){const j=bt(w&-w),d=D[m*n+j];if(!d)continue;if(pop[m]>1&&pop[m]%2&&(A[j]>>h&1))C[m]+=d;for(let v=A[j]&~m&~((1<<h)-1);v;v&=v-1){const q=v&-v;D[(m|q)*n+bt(q)]+=d;}}}return C;}
function poly(C,only){const d=Array.from({length:1<<n},()=>[0,0,0,0]);d[0][0]=1;for(let m=1;m<=all;m++){let q=m&-m;d[m]=d[m^q].slice();for(let s=m;s;s=(s-1)&m)if((s&q)&&C[s]&&(!only||pop[s]===3)){for(let k=1;k<=3;k++)d[m][k]+=C[s]*d[m^s][k-1];}}return d[all];}
function disc([_,a,b,c]){return a*a*b*b-4*b*b*b-4*a*a*a*c-27*c*c+18*a*b*c;}
function partitions(A,C){let t=0,global=0,min=9;let mxs=new Set;for(let m=1;m<all;m++)if(C[m]&&pop[m]===3&&(m&1))for(let u=(all^m);u;u=(u-1)&(all^m)){const v=all^m^u;if(u>=v||pop[u]!==3||!C[u]||!C[v])continue;let mx=0;for(const [r,s] of [[m,u],[m,v],[u,v]]){let e=0;for(let w=r;w;w&=w-1)e+=pop[A[bt(w&-w)]&s];mx=Math.max(mx,e,9-e);}
min=Math.min(min,mx);global=Math.max(global,mx);mxs.add(mx);t++;}return {t,min,global,mxs:[...mxs]};}

for(let mode=0;mode<2;mode++){
  let failures=0, balanced=0, triangle=0, least=10;
  for(let mask=0;mask<512;mask++){
    const A=build(mode,mask), C=cycles(A), d=disc(poly(C)), f=disc(poly(C,true));
    if(f<0)triangle++;
    if(d<0){failures++;if(pop[mask]===4||pop[mask]===5)balanced++;
      least=Math.min(least,partitions(A,C).global);}
  }
  console.log({mode,failures,balanced,triangle,least});
}
const A=build(0,99), C=cycles(A);
console.log(poly(C),poly(C,true),partitions(A,C));
```
