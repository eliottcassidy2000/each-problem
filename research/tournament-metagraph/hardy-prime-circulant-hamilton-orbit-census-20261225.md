# The modular maximizing dichotomy breaks at nineteen

Transfer 375; [KPS S56 archive](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) classifies order13 and proposes Paley wins at p≡3 mod4, cyclic interval at p≡5 mod8. The later project already observed the order19 crossover; here is an independent exact rooted census through19.

For odd n put m=(n−1)/2; a mask b chooses step i if bit i−1 is 1, else n−i, i=1..m. Enumerate multiplier orbits under units, compute H for one representative. Since the circulant is vertex-transitive, H=n times the number of Hamilton paths starting at 0. DP[visited subset,last] extends along actual arcs, excluding 0 from the state. All intermediate values and final sums checked as safe integers. This is exact, not eigenvalue inference.

n=13: 6 orbits / 64 labeled connection sets; max 3711175, interval mask0, size12. Satake mask5 orbit size4 has H=3703011; gap8164. 12 maximizing sets are MULTIPLIER images, not vertex translations (translations preserve each separate connection set).
n=17: 16 orbits / 256 sets; max13689269499, interval mask0 size16; minimum13478929757 mask6. Every orbit gives a distinct H in this bank. 
n=19: 30 orbits / 512 sets; interval mask0 size18 max1184212824763. Paley orbit mask134 size2 has H=1172695746915, rank3 of 30; gap11517077848. Second place mask31 H1178609421219. This refutes the unrestricted p≡3 mod4 Paley maximum **even within circulants**; no claim of global interval maximum at all orders. The 17 and 19 results are independent replays of established later-project themes, not asserted first discoveries.

All representative counts (mask, orbit size, H):
```json
[{"n":13,"rows":[[0,12,3711175],[3,12,3707483],[11,12,3704857],[5,4,3703011],[2,12,3683797],[1,12,3669497]]},{"n":17,"rows":[[0,16,13689269499],[7,16,13627838945],[9,16,13560055389],[19,16,13551813041],[4,16,13551423911],[17,16,13544403013],[27,16,13540194969],[5,16,13526567225],[11,16,13519308361],[41,16,13507244311],[16,16,13506158929],[1,16,13496380733],[25,16,13492503135],[3,16,13491417243],[2,16,13486964977],[6,16,13478929757]]},{"n":19,"rows":[[0,18,1184212824763],[31,18,1178609421219],[134,2,1172695746915],[7,18,1170808019243],[10,18,1169262412601],[23,18,1169003452785],[17,18,1168804549841],[20,18,1168324974527],[1,18,1168209512629],[22,18,1167859801669],[92,18,1167653827609],[18,18,1167612276395],[71,6,1167595581285],[28,18,1167404174753],[21,18,1167273189589],[19,18,1167008560401],[11,18,1166923533919],[36,18,1166763885355],[27,18,1166747731935],[52,18,1166614794027],[29,18,1165882939791],[8,18,1165755868589],[2,18,1164636013301],[26,18,1164510185725],[4,18,1164476313893],[5,18,1164389556473],[6,18,1163848601583],[16,18,1163523338645],[30,18,1163095255307],[3,18,1162651682029]]}]
```

Reproducible JavaScript:
```js
const H = (n,S)=>{let g=Array.from({length:n},(_,i)=>{let x=0;for(let s of S)x|=1<<((i+s)%n);return x}),m=n-1,N=1<<m,dp=new Float64Array(N*m);for(let j=0;j<m;j++)if(g[0]>>(j+1)&1)dp[(1<<j)*m+j]=1;for(let mask=1;mask<N;mask++){let bits=mask;while(bits){let bit=bits&-bits,j=31-Math.clz32(bit),val=dp[mask*m+j];bits^=bit;if(!val)continue;let avail=(g[j+1]>>>1)&~mask;while(avail){let b=avail&-avail,i=31-Math.clz32(b);avail^=b;let idx=(mask|b)*m+i;dp[idx]+=val;if(!Number.isSafeInteger(dp[idx]))throw Error("unsafe H count")}}}let r=0;for(let j=0;j<m;j++)r+=dp[(N-1)*m+j];if(!Number.isSafeInteger(n*r))throw Error("unsafe H sum");return n*r};
const orbits = (n)=>{let m=(n-1)/2, gcd=(a,b)=>b?gcd(b,a%b):a,U=Array.from({length:n-1},(_,i)=>i+1).filter(a=>gcd(a,n)===1),seen=new Set(),out=[];for(let b=0;b<1<<m;b++)if(!seen.has(b)){let S=Array.from({length:m},(_,i)=>b>>i&1?i+1:n-i-1),o=new Set();for(let a of U){let t=0;for(let s of S){let k=s*a%n;if(k<=m)t|=1<<(k-1)}o.add(t)}o.forEach(x=>seen.add(x));out.push({b,S,size:o.size})}return out};
for (const n of [13,17,19]) console.log(orbits(n).map(x=>[x.b,x.size,H(n,x.S)]));
```

The cyclic maximizer at 19 is consistent with the peer's [Walsh dominance cone](https://github.com/eliottcassidy2000/each-problem/commit/c6835e0b40a442dac69534f253d31deb5c6f0032), a distinct coefficient-wise analysis. It does not establish a uniform spectral variational principle. The archive's q=29 case remains uncomputed by this implementation.
