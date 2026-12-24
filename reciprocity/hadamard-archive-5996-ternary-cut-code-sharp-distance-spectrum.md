# S5996 — sharp noisy ternary Ferrers observer and its low-distance spectrum

Source: [ternary Ferrers gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md). Forward neighbor: [closure, carry and pentagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/foundations_of_marked_closure_and_pentagon_20261209/README.md). Previous S5995 uses two independent ball features to read a Gaussian lattice. Supporting [moving-order/residual-height card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-fiber-reconstruction/hadamard-moving-order-and-residual-height.md).

## Theorem

Take two labelled tournaments agreeing on the entire binary cut deck. Let G be their unoriented flip graph; all degrees of G are even. Extend each cut deck to all 3^n labelled Ferrers words (L,C,R), with C neutral. Normalized Hamming distance d between the extended decks satisfies:

* For distinct decks, d >= 2/9, with equality precisely when G is a triangle plus isolates.
* All distances strictly below 8/27 are precisely the odd-clique flip graphs K_m, m>=3 odd, plus isolates. Their exact weights are d=(1-3^(1-m))/4. Thus the second distinct distance is 20/81 when K5 is available.
* Among nonclique flips the exact minimum is 8/27; equality precisely for a single C4 plus isolates.

In a fixed Hamilton-path fiber, triangle flips exist from n=5 (vertices 0,2,4), K5 from n=9, and C4 from n=5 (cross edges between {0,1} and {3,4}). Thus the second distance is 8/27 for 5<=n<=8, and 20/81 for n>=9. More generally the sub-8/27 distance levels are the odd m<=ceil(n/2). This is a sharp adversarial corruption guarantee: the entire redundant ternary register corrects floor((2*3^(n-2)-1)/2)=3^(n-2)-1 wrong bits for n>=5; erases up to 2*3^(n-2)-1 bits. These are code-distance guarantees, not a claim that reading the whole exponential bank is optimal.

## Proof

For word x define f_G(x) to be the parity of G edges with one endpoint L and the other R. A flipped comparison changes the cut exponent exactly on these words. The full binary cuts vanish on the difference iff G is Eulerian: set only vertex i on L to recover degree parity, and add degrees over any shore for the converse.

Freeze every site except the endpoints of an edge. On the nine two-site words f has the cross-edge term plus arbitrary separate binary functions and a constant; absorb the value at C into the constant. Direct 4*4*2 enumeration (or compare the 3x3 matrix with separate row/column complements) gives at least two ones. Therefore d>=2/9.

Stronger: if G contains an induced P3, freeze every site but the center u and leaves v,w. Write
f=c+a(z_u)+b(z_v)+e(z_w)+[u,v opposite active]+[u,w opposite active],
where all unary functions vanish at C. Each unary function is one of four two-bit masks, encoded by L bit 1, R bit 2. The 128-row local table has minimum weight eight, achieved **only** at c=0, a=0, b=e in {0,1,2}. The exact table proof is the following bounded exhaustive identity (no assumptions about G):
```js
let min=27, winners=[];
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let e=0;e<4;e++)for(let c=0;c<2;c++){
 let w=0, bit=(m,z)=>z?(m>>(z-1))&1:0;
 for(let u=0;u<3;u++)for(let v=0;v<3;v++)for(let x=0;x<3;x++)
  w+=c^bit(a,u)^bit(b,v)^bit(e,x)^+(u*v===2)^+(u*x===2);
 if(w<min){min=w;winners=[]}if(w===min)winners.push([a,b,e,c]);
}
if(min!==8||JSON.stringify(winners)!=="[[0,0,0,0],[0,1,1,0],[0,2,2,0]]")throw Error("local table");
```
Every frozen context must achieve that minimum if global d=8/27. In particular, activate just one external vertex: the center has no external neighbors and the two leaves have identical external neighbor sets. Activate two external vertices in opposite colors: c must remain zero, so there are no external-external edges. Also the leaves cannot have two common external neighbors since coloring those opposite would give b=e=3. The leaves already have degree one, so evenness requires exactly one common external neighbor. This is a C4 with isolates; it indeed attains the minimum since all external sites of the chosen P3 are isolated except the one common neighbor.

If G has no induced P3, each connected component is a clique (take the first three sites of a shortest path between nonadjacent sites). Even degrees force odd orders. For K_m, f=(#L mod2)(#R mod2). Two-variable parity Fourier inversion gives
d_m=(1-2(1/3)^m+(-1/3)^m)/4=(1-3^(1-m))/4.
The independent components compose by XOR: 1-2d=product(1-2d_m). Two nontrivial components already give d>=2*(2/9)*(7/9)=28/81>8/27. One clique gives all low-distance levels, never exactly 8/27. This proves the classification. No rank or asymptotic distribution on actual primes is assumed.

## Replay

The following independent even-graph count uses active sets, not the local P3 table. Condition on active subset S: colors of its vertices are independent fair L,R. The exponent is the parity of the cut in G[S], equivalently a linear form with coefficients deg_{G[S]} mod 2. Thus a non-Eulerian induced subset S contributes exactly 2^(|S|-1) unequal readings, and an Eulerian subset contributes zero.

```js
let checks=0;
for(let n=3;n<=8;n++)for(let fixed of [false,true]){
 if(!fixed&&n>6)continue;
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!fixed||j>i+1)E.push([i,j]);
 let pc=x=>x.toString(2).replace(/0/g,"").length;
 for(let m=1;m<2**E.length;m++){
  let a=Array(n).fill(0);
  for(let k=0;k<E.length;k++)if(m>>k&1){let [i,j]=E[k];a[i]^=1<<j;a[j]^=1<<i}
  if(a.some(x=>pc(x)%2))continue;
  let w=0;
  for(let s=0;s<1<<n;s++)if(a.some((x,i)=>(s>>i&1)&&pc(x&s)%2))w+=2**(pc(s)-1);
  let v=a.filter(Boolean).length, cl=a.every(x=>!x||pc(x)===v-1), c4=v===4&&a.every(x=>!x||pc(x)===2);
  if(w*27<8*3**n&&!cl||w*27===8*3**n&&!c4||cl&&w!==(3**v-3)*3**(n-v)/4)throw Error("spectrum");
  checks++;
 }
}
console.log(checks); // 18022
```

Size five fixed-path cycle kernel has 4 members; any deck has three other completions at ternary distances 54,72,90 out of 243. These correspond to the 64 tilings -> 16 binary reports of size four; the physical central slot prices repair exactly. At size 8 the first two weights are 1458 (20 triangle flips) and 1944 (55 square flips).

## Connections and next direction

Three archive mechanisms are now one: (i) removal of the shared prime and square-root read of the Ferrers factors, (ii) the Rule90 parity/difference kernel, whose nonzero even-edge support cannot be found by all binary cut readings, (iii) S5955 first-loss/extra-edge inverse: geometry of the actual support, not merely its dimension, determines the first changed response. The ternary code separates triangle and pentagon (3->5) by exact relative weights 2/9 and 20/81; the square has larger 8/27. Klein's independent first-shell AP deficit also requires named adjacency of missing centers, and Weil's symmetric-mask bank requires retaining its physical reflection axis. Here missing incidence is repaired with all neutral positions, and the smallest nonclique defect is an actual square.

For arithmetic realization, primes all 3 mod 4 give the reciprocity tournament; the above applies to their comparison masks, not to fixed prime labels secretly varying. The theorem does not construct a global shtuka, prove RH, or prove any unconstrained Hamilton spectrum. A natural next test is a much shorter fault-tolerant sampling bank preserving the same relative separation.
