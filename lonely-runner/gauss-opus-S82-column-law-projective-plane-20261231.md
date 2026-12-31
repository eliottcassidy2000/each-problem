# S82 transfer: exact column law, two-column dependence, and projective-plane extreme

Source: [opus S82 actual session](https://github.com/eliottcassidy2000/math/commit/3ea54c040ae1cc5563ba61e3160c723a8d7b66b8), the refuted shadow dichotomy and the actual column-deficit search. The DFS branches on a cell and can output the same assignment in different orders; eventual deduplication is essential, as the source notes. We avoid enumerating full covers to derive exact statistics of their column projection. The previous S81 transfer supplies explicit primitive, sieve-surviving grid blockers. No all-height conclusion or exhaustive six-column count is claimed.

## Exact projective digit geometry

Write v_r=r+13k_r, r=1,...,12, k_r in F13. The uniform pattern bank has T=13^12=23,298,085,122,481 patterns. The folded grid has 6 columns indexed b=1,...,6 and 13 cells per column, a=b+13c, c in F13. A cell is killed iff its product mod169 lies in [1,12] or [157,168] (equivalently <=13 or >=156 for units). Expanding a*v: write rb=s+13h, 1<=s<=12. The only killed digits satisfy h+rc+bk in {0,12} mod13. Thus each runner kills exactly two cells, at distance +/-r^{-1} in the cyclic c-coordinate. As k moves, the edge translates through all 13 placements. Across r and 13-r, the two independent choices have the same set of undirected edge lengths; sign reversal v ->169-v changes k to 12-k, and retains the entire folded kill mask, not just one column. The 12 rows are therefore two independent edges of each of six lengths.

For an unhit subset S of the column, let L_d(S) count directed starts c with both c,c+d outside S, for d=1,...,6. Number of patterns missing S is product_d L_d(S)^2. If M_j=sum_{|S|=j} product L_d(S)^2 and N_h counts patterns with exactly h unhit cells, M_j=sum_h binom(h,j)N_h; binomial inversion gives the exact histogram:
h : N_h
0 : 2263786956808
1 : 7491914804257
2 : 8426540324904
3 : 4106754167152
4 : 914845590360
5 : 90579178872
6 : 3616171728
7 : 47771568
8 : 156780
9 : 52
10..13 : 0.

Thus a random column covers completely with probability .09716622395819.

The *opposite extreme* (nine missed cells) contains an actual projective plane. Since there is an edge of each folded distance, the covered vertex set K has at least four vertices: binom(|K|,2)>=6. At four, each pair must have a different folded distance, equivalently every nonzero ordered difference occurs exactly once. K is a cyclic (13,4,1) difference set. The 52 configurations correspond bijectively to the 52 such subsets, since the two edges of each length must be the same unique pair. There are exactly four translation families, each the 13 translates of one block; one representative K={0,1,3,9}. Its translates are the 13 lines of a projective plane of order 3: each line has four points, any two points have exactly one line through them (unique directed difference), any two distinct lines meet once, and each point lies on four lines. A finite scan of all four-subsets shows all 52 are the affine orbit of K, stabilizer size3. For general prime p=q^2+q+1 the same argument shows every column covers at least q+1 sites; equality exactly the cyclic (p,q+1,1) difference sets if they exist. This is a precise geometry arising in the most concentrated kill register, not an implication about physical clearance or Fermat primes.

## Exact joint two-column census

For b=1 and b'=b, let A_r(X) be the bitmask of digit choices k whose row avoids a specified subset X of the first column; B_r(Y) similarly in the second. The probability both columns fully covered is EXACTLY the following signed numerator divided by T:
  sum_{X,Y subset F13} (-1)^(|X|+|Y|) product_{r=1}^6 popcount(A_r(X)&B_r(Y))^2.
The squares follow from the shared sign-reversal correspondence of the paired labels, which holds jointly, not just for marginal counts. This is inclusion-exclusion over unhit cells. Compress the 8192 first-column subsets into 632 cyclic-translation orbits: multiplication of grid cells by 1+13t rotates first column c by t and second c by bt, and applying its inverse to all speeds permutes digit choices. Therefore the signed sum over Y is identical for each translated X. Orbit size13 except empty/full. This reduces to at most 632*8192 terms per pair.

Exact joint numerators for b=2,3,5:
284352420170, 226824641498, 229645305136.
b=4,6 independently replay to the b=3,2 values (inverse ratios in the folded unit group). Both-column probabilities .01220496957905, .00973576327434, .00985683174942 all exceed the independent product .00944127507829. The three covariance values are .00276369450, .00029448820, .00041555667. Thus all-column probabilities cannot be justified by treating the six columns as independent Bernoulli tests (the product .09716^6 is only a heuristic). Number C of fully covered columns has exact mean .58299734374915 and variance .56554122566785 from E C(C-1) = 2*(6 P_2+6 P_3+3 P_5). Full cover count is bounded above by the smallest pair numerator (226,824,641,498), but not determined by the first two moments. No claim that every partial cover extends.

## JS exact replay

```js
let n=13,all=(1<<13)-1,pc=new Uint8Array(8192);for(let x=1;x<=all;x++)pc[x]=pc[x>>1]+(x&1);
let S=Array(14).fill(0n),H=Array(14).fill(0n);
for(let mask=0;mask<=all;mask++){
 let p=1n;for(let d=1;d<=6;d++){
 let count=0;for(let c=0;c<13;c++)if(!(mask>>c&1)&&!(mask>>((c+d)%13)&1))count++;
 p*=BigInt(count*count)}
 S[pc[mask]]+=p;
}
function choose(n,k){if(k<0||k>n)return 0n;let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c}
for(let j=0;j<=13;j++)for(let k=j;k<=13;k++)H[j]+=(k-j)%2?-choose(k,j)*S[k]:choose(k,j)*S[k];
console.log(H.map(String));
let DS=[];for(let a=0;a<10;a++)for(let b=a+1;b<11;b++)for(let c=b+1;c<12;c++)for(let d=c+1;d<13;d++){
 let s=[a,b,c,d],diff=new Set();for(let x of s)for(let y of s)if(x!==y)diff.add((x-y+13)%13);if(diff.size===12)DS.push(s)
}
let orbit=new Set();for(let a=0;a<13;a++)for(let b=1;b<13;b++)orbit.add([0,1,3,9].map(x=>(a+b*x)%13).sort((x,y)=>x-y).join(','));
if(DS.length!==52||orbit.size!==52||DS.some(s=>!orbit.has(s.join(','))))throw Error('difference set class');
const rot=x=>((x<<1)&all)|(x>>12);
let reps=[];for(let x=0;x<=all;x++){let y=x,min=x;for(let j=1;j<13;j++){y=rot(y);min=Math.min(min,y)}if(min===x)reps.push(x)}
if(reps.length!==632)throw Error('orbit count');
function allow(b){let out=Array.from({length:6},()=>new Uint16Array(8192));for(let r=1;r<=6;r++){
 let kills=[];for(let c=0;c<13;c++){let m=0;for(let k=0;k<13;k++){let z=((b+13*c)*(r+13*k))%169;if(z<=13||z>=156)m|=1<<k}kills.push(m)}
 let ar=out[r-1];ar[0]=all;for(let x=1;x<=all;x++){let bit=x&-x,j=31-Math.clz32(bit);ar[x]=ar[x^bit]&~kills[j]}
}return out}
const A=allow(1);
for(let b of [2,3,4,5,6]){
 let B=allow(b),sum=0n;
 for(let x of reps){let mul=(x===0||x===all)?1:13;
 for(let y=0;y<=all;y++){let z=mul;for(let r=0;r<6;r++){let c=pc[A[r][x]&B[r][y]];z*=c*c;if(z===0)break}
 if(z)sum+=(pc[x]+pc[y])%2?-BigInt(z):BigInt(z);
 }}
 console.log(b,sum.toString());
}
```

All products preceding BigInt summation are at most 13^13<2^53, exact. Equivalent code executed including inverse-column checks. Three archive lenses: [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [single-core signature gap](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Erdős's [exact two-clock conditional covariance](https://github.com/eliottcassidy2000/each-problem/commit/a7fdcf2a61b1a8bf666a443848eee54a1d937041) keeps the actual common m-grid; here the paired digit masks are the joint register. The projective plane is a concrete 13-point/4-line incidence geometry from the same lift system, rather than an aesthetic analogy.
