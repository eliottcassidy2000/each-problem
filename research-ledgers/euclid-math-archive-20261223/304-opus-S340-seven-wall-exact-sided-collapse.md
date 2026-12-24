# Pass 304 — exact sided collapse at the seven-wall

Source [Opus S340](https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962) identifies positional windows as the seven-wall issue. [Boxeph S69](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b) already shows a pair-only local overlap floor can collapse. Here the complete **seven-runner safe set** collapses at a precisely measured rate, with an oriented six-versus-one split; this is stronger than one pair having no local overlap.

Let L≥1 integer and m divisible by 7 with m>168L. Take seven distinct consecutive speeds B_m={m,m+1,...,m+6}, threshold λ=1/14, and t=1/7+u/m. On either side use the window 0≤u≤L or −L≤u≤0. Write u_l=(2l+1)/14 and i_l=(-l mod 7) in {0,...,6}. Their exact **positive-length** safe intervals in u units are:

- Right, l=0,...,7L−1: iff i=i_l>0, the interval [m u_l/(m+i), m u_l/(m+i−1)]. Six per unit; no interval for i=0.
- Left, l=−7L,...,−1: iff i_l=0, the interval [u_l,m u_l/(m+6)]. One per unit; other l produce none.

Proof: since 7|m, phases are u+i/7+i u/m modulo 1. Without the perturbation, the seven bad intervals tile the circle; nearest distance is ≤λ everywhere and equals λ precisely at u_l. The scaled perturbation is bounded by 6L/m<1/28, so any safe u must lie within 6L/m of one unique u_l. The other five phases have unperturbed clearance at least 3/14 at that midpoint; allowing the shift and the perturbation (each <1/28) keeps them strictly clear. The two binding phases are i_l (at λ) and j=(i_l−1 mod7) (at 1−λ). Their inequalities are u(1+i/m)≥u_l and u(1+j/m)≤u_l. The resulting interval exists on the right only when i>0 (j=i−1), on the left only when i=0 (j=6). The 1/28 bound keeps all endpoints inside the indicated window and ensures no modular wrap or neighboring midpoint interference. There are no isolated additional points: the opposite inequalities are strictly inconsistent for omitted l, and u_l is never zero. t endpoints are obtained by dividing u by m and adding 1/7.

**Width / mass law in actual t units.** Each right interval has exact width u_l/[(m+i)(m+i−1)]; each left interval has exact width 6|u_l|/[m(m+6)]. Thus for fixed L,
- m²·right safe mass → 3L²+3L/7.
- m²·left safe mass → 3L²+18L/7.
- m²·right widest interval → L−1/14, and the left widest → 6(L−1/14).

For the right sum, each unit h contributes Σ_{r=1}^6[h+(2r+1)/14]=6h+24/7. For the left sum, the allowed points h+1/14, h=−L..−1, contribute 6 times their absolute values. Hence normalized width m·width tends to ZERO for a fixed normalized incoming length L, even though actual safe intervals exist. To guarantee a width c(L)/m uniformly over seven-speed blocks and every window is impossible. This also illustrates why a single position-selected safe component is insufficient as a quantitative density transfer. No assertion that a seven-speed block or full LRC fails globally.

Exact replay (BigInt rational comparisons; small floating bounds only used to overenumerate j by one on either side):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function Q(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-a[1]*b[0]}
function min(a,b){return cmp(a,b)<=0n?a:b}
function max(a,b){return cmp(a,b)>=0n?a:b}
function actual(M,L,sg){let m=BigInt(M),G=[[Q(BigInt(sg<0?-L:0)),Q(BigInt(sg<0?0:L))]];for(let i=0;i<7;i++){let w=m+BigInt(i),C=[];for(let [a,b]of G){let j0=Math.floor(Number(w)/7+Number(w)/M*Number(a[0])/Number(a[1]))-1,j1=Math.ceil(Number(w)/7+Number(w)/M*Number(b[0])/Number(b[1]))+1;for(let j=j0;j<=j1;j++){let x=Q(m*(14n*BigInt(j)+1n-2n*w),14n*w),y=Q(m*(14n*BigInt(j)+13n-2n*w),14n*w);let l=max(a,x),r=min(b,y);if(cmp(l,r)<0)C.push([l,r])}}G=C}return G}
function predicted(M,L,sg){let m=BigInt(M),P=[];for(let l=sg<0?-7*L:0;l<(sg<0?0:7*L);l++){let i=(((-l)%7)+7)%7,v=BigInt(2*l+1);if(sg>0&&i>0)P.push([Q(m*v,14n*(m+BigInt(i))),Q(m*v,14n*(m+BigInt(i-1)))]);if(sg<0&&i===0)P.push([Q(v,14n),Q(m*v,14n*(m+6n))])}return P}
let n=0,c=0;for(let L=1;L<=10;L++)for(let t=1;t<=20;t++)for(let sg of [-1,1]){let m=7*(25*L+t);let a=actual(m,L,sg),b=predicted(m,L,sg);n++;if(a.length!==b.length||a.some((v,i)=>cmp(v[0],b[i][0])||cmp(v[1],b[i][1])))c++}console.log({n,c}) // 400,0
```

Archive lenses: [S340 positional crumbs](https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962), [boxeph local pair collapse](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b), [cyclic rotation/real phase cut-and-project](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4). Riemann's [first-period contact obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f9bbc74ec3dd8ff3c96065a85f6df7640a5dbcb9) also separates contact disappearance from genuine interval size; here all real safe cells are explicitly read. The remaining goal: quantify how many allowed predecessor windows can be forced away from these rational phase neighborhoods, or price their total phase mass instead of demanding a uniform pointwise width floor.
