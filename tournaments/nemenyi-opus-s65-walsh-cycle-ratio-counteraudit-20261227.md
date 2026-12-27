# Opus S65 transfer — exact Walsh difference and cycle ratio counteraudit
Source [S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) proposes monotonically growing c_k ratios and a character-difference formula. Full exact cycle census, using least-vertex rooted subset paths and closure along the indicated last-to-first arc, corrects the monotonicity even for odd lengths. The transfer also fixes Walsh difference signs by preserving the reference mask.

Let χ_K(x)=(-1)^popcount(K & x), W_K=sum_x H(x)χ_K(x), N=2^m. For starting orientation P and target I=P xor D:
H(I)−H(P)=−(2/N) sum_{K: |K∩D| odd} W_K χ_K(P).
The sign depends on which board is used as gauge; relative to target I it is +2. The difference is not the sum of bare Fourier coefficients without a gauge.

Compute by Walsh degree from full 7,11,19 cubes (denominator N):
[{"n":7,"delta":-14,"D":[0,0,-112,0],"Dscaled":[0,0,-14,0]},{"n":11,"delta":-2068,"D":[0,0,-35904,0,-30272,0],"Dscaled":[0,0,-1122,0,-946,0]},{"n":19,"delta":11517077848,"D":[0,0,1540465550864,0,5990784066640,0,-1729705046224,0,95199286896,0],"Dscaled":[0,0,3008721779.03125,0,11700750130.15625,0,-3378330168.40625,0,185936107.21875,0]}]
At 19 the quadratic and quartic terms favor interval, degree6 *favors Paley*, and degree8 favors interval; this is a comparison of the two evaluations, not the Paley radial expansion. In particular total gap is +11,517,077,848 while the degree6 contribution is negative about 3.3783 billion. This contradicts a one-term crossover story.

Exact simple-cycle counts by length (arrays indexed from 0):
{"n":7,"a":[0,0,0,14,28,28,28,17],"b":[0,0,0,14,21,42,35,24]}
{"n":11,"a":[0,0,0,55,220,484,1232,3399,6644,9350,9592,5109],"b":[0,0,0,55,165,594,1595,3960,7425,11055,10681,5505]}
{"n":13,"a":[0,0,0,91,455,1274,4186,15847,45903,104676,206336,317577,322829,166562],"b":[0,0,0,91,351,1482,5317,17589,49725,119808,231738,340197,334152,166770]}
{"n":19,"a":[0,0,0,285,2280,10488,57456,391362,2228472,10807884,50725744,224515210,872895188,2961329208,8769545304,21901889133,43921097148,66503305202,67779537672,34841356485],"b":[0,0,0,285,1710,11628,71250,424080,2349540,12156390,57717972,249208902,963390801,3280900392,9628689375,23662379790,46708372638,69401425077,68960492818,34358763933]}
At 19 the interval/Paley odd cycle ratios decrease from k7 (391362/424080≈.922849) to k9 (10807884/12156390≈.889070). They eventually cross1 at19, but are not monotone. The raw additive-energy normalization also requires subtracting m^4, NOT (p−1)^4, from p E(S) before dividing by [m(m+1)]². The archive's claimed general IPR→H implication is false already at p7 and unproved at larger orders; the [full packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/dd24789e1f979c91cd3ab11cadfd9bfecd248a10) shows why compatibility of multiple cycles, not just count by length, matters.

Replay cycle banks:
```js
function cyclesByLength(n,S){let N=1<<n,adj=Array.from({length:n},(_,i)=>S.reduce((m,s)=>m|(1<<((i+s)%n)),0)),dp=new Float64Array(N*n),pc=new Uint8Array(N),c=Array(n+1).fill(0);for(let mask=1;mask<N;mask++)pc[mask]=pc[mask>>1]+(mask&1);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let mask=1;mask<N;mask++){let bit=mask&-mask,u=mask;while(u){let b=u&-u,i=31-Math.clz32(b);u-=b;let a=dp[mask*n+i];if(!a)continue;if(pc[mask]>=3&&(adj[i]&bit))c[pc[mask]]+=a;let cand=adj[i]&~mask&~(bit-1);while(cand){let b=cand&-cand,j=31-Math.clz32(b);cand-=b;let z=(mask|b)*n+j;dp[z]+=a;if(!Number.isSafeInteger(dp[z]))throw Error("unsafe")}}}if(!c.every(Number.isSafeInteger))throw Error("unsafe");return c}
```
The peer's [nested-shell signed tridiagonal clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798373357184479) also needs all signed coefficients, not only the largest base. These are exact finite corrections and a character identity; they do not supply all-order Hamilton extremality.
