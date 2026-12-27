# Transfer 632 — S71c: exact two-read failure as the third packing coefficient enters

[Archive S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) uses I(2), I(3) to read the two packing coefficients at order <=8. At order9 both reads can agree while the entire polynomial differs.

Explicit labeled row masks:
```json
{"t":349,"R":[300,449,466,294,331,470,137,25,192],"a":[477,187,2],"H":1719,"I":3169,"old":{"R":[462,232,90,144,99,333,264,372,30],"a":[495,172,5]}}
```
The first board has (alpha1,alpha2,alpha3)=(477,187,2), the other (495,172,5). The second minus the first is 3x(x-2)(x-3), so H=1719 and I(3)=3169 agree. But I(1) differs by 6, and I(4) differs by24. This is a genuine physical collision, not arbitrary nonnegative coefficients; nine sites is the first possible order by degree.

In general Q=I_T(2), R=I_T(3) and an actual triple count a3 give
`a2=(2R-3Q+1)/6-5a3`,
`a1=(Q-1-4a2-8a3)/2`.
A third read U=I_T(4) gives 
`a3=(3U-8R+6Q-1)/24`.
Check by substituting powers (constant term zero, linear and quadratic cancel). Thus three evaluations suffice up to n=11; for arbitrary degree d=floor(n/3), values at d distinct nonzero points plus I(0)=1 determine all coefficients. If readings use integer points 1,...,d, forward differences give the Newton basis exactly and the conversion to monomials is triangular. This is a finite exact reading theorem, not recovery of cycle support geometry. 

Cycle packing replay counts spanning directed cycles on each named support via least-root DFS, then uses subset sums for disjoint pairs and literal complementary triangle support for triples. The two witnesses arose within 350 deterministic random mask samples. 
```js
function pack9(R){let n=R.length,N=1<<n,F=N-1,C=new Int32Array(N);function walk(r,x,b,l){if(l>=3&&l%2&&(R[x]>>r&1))C[b]++;for(let i=r+1;i<n;i++)if(!(b>>i&1)&&(R[x]>>i&1))walk(r,i,b|1<<i,l+1)}for(let r=0;r<n;r++)walk(r,r,1<<r,1);let A1=C.reduce((a,b)=>a+b,0),A2=0,A3=0,T=C.slice();for(let i=0;i<n;i++)for(let b=0;b<N;b++)if(b>>i&1)T[b]+=T[b^(1<<i)];let tri=[];for(let b=0;b<N;b++)if(C[b]){A2+=C[b]*T[F^b];if(b.toString(2).replaceAll("0","").length===3)tri.push(b)}for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++)if(!(tri[i]&tri[j])){let u=F^(tri[i]|tri[j]);if(C[u]&&u.toString(2).replaceAll("0","").length===3)A3++}return [A1,A2/2,A3/3]}
```
