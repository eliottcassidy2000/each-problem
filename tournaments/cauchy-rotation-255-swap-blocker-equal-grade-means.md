# Rotation 255 — Opus S3: exact conditional swap-blocker law and equipartition of mean flip drift across odd lengths

Sources: [THM014 swap involution](https://github.com/eliottcassidy2000/math/blob/58028fa23f45ca4dd4f98784760129c63246e469/01-canon/theorems/THM-014-swap-involution.md) and [S3's original correction to THM013](https://github.com/eliottcassidy2000/math/blob/58028fa23f45ca4dd4f98784760129c63246e469/01-canon/theorems/THM-013-arc-flip-delta-I.md). The source already recorded the n>=8 correction; rotation254 adds a sharp explicit fixed-order alias family. This session analyzes THM014's actual swap map conditional on all incident arcs and gives a new exact length-resolved first moment.

Fix arc i→j and N=n−2>=2 outside vertices. Partition outside vertices into four classes:
A both beat i,j (a); B both lose to i,j (b);
C j→x→i (c, negative blocker); D i→x→j (d, positive blocker).
Keep these incident arcs fixed; orient all outside arcs independently and uniformly. Define U_T,U_T' the unmatched adjacent paths of the historical swap, and V the matched count on either side. Let K=(N−1)!/2^(N−2).

**Exact conditional mean laws:**
E U_T=K c(N−d);
E U_T'=K d(N−c);
E V=K[ab+(a+b)/2];
E ΔH=K N(c−d).
For the T side the expected double-blocked count is K c(c−1), exactly-one-blocked is K c(a+b+1); replace c by d for T'. These formulas include block at either path endpoint.

Proof: a T-path using i→j has predecessor in A∪C if present, successor in B∪C if present. Swapping i,j matches iff neither is in C. If pair is at an endpoint, each eligible outside neighbor has (N−1)! choices of all other vertices, each realized by independent outside edges with probability 2^{−(N−1)}. There are two endpoints, giving Kc unmatched total and K(a+b)/2 matched total. At an interior location, choose distinct named x,y immediately before/after; the outside order uses N−2 tested edges. Each ordered pair has (N−2)! possibilities and there are N−1 interior locations, so the multiplier is K. Among x∈A∪C and y∈B∪C, ab are matched, c(a+b) singly blocked and c(c−1) doubly blocked. Sum yields the displayed formulas, and the swap involution proves ΔH equals unmatched difference. This is a conditional mean over actual independent outside orientations, not a deterministic identity based on scores alone.

**Equal contribution per odd length.** Denote by W_l the signed sum of H(T\Q) over lost/gained directed cycles Q of length l containing the flipped edge (lost positive, gained negative); then ΔH=2Σ_{l odd>=3} W_l by the corrected OCF flip formula. Under the same incident-arc conditioning,
E W_l = K(c−d) for every odd l with 3<=l<n,
E W_n = K(c−d)/2 if n is odd.
Thus every feasible *nonspanning* odd length contributes exactly the same signed expected drift, and the sole spanning length carries half weight. Summing gives NK(c−d) exactly, independently reproducing the swap calculation. The individual realized grades need not be equal.

For l=3, c−d triangles are signed; each complement has N−1 vertices and independent outside orientations, mean H=(N−1)!/2^(N−2)=K. For l>=5, the cycle is a directed path from j through l−2 outside vertices back to i. First/last outside vertices for lost cycles come from B∪C and A∪C, distinct; for gained use D instead. The signed endpoint count is
[(b+c)(a+c)−c]−[(b+d)(a+d)−d]=(c−d)(N−1).
There are fall(N−2,l−4) arrangements of the remaining path vertices with independent arc probability 2^(−(l−3)). Complement size r=N+2−l has independent edges, with expected H=r!/2^(r−1) for r>=1, and 1 for r=0. Their product simplifies to K(c−d) for r>=1, half for r=0. Exact, no ergodicity assumption. For n even there are N/2 equally weighted grades; for n odd (N−1)/2 nonspanning grades plus half a spanning grade. This is the same N parameter emerging from swap endpoints and blocked paths.

**Zero mean can hide exponential drift:** [rotation254](https://github.com/eliottcassidy2000/each-problem/commit/240216341f34f9d4c01a049b3c26903f7fdd51c5) has c=d=1 for its base flip, and only class B padding. All these boards have zero conditional mean per grade, yet the realized drift -2·3^t spans an exponential range at fixed n. Mean cancellation and exact marked inversion are distinct. The equal-grade law motivates retaining the centered length profile instead of deducing geometry from the average alone.

**Verification:** 65 named population profiles through N=4, 2,420 oriented outside-board cases; enumerate every adjacency path and its swap, verify all three means exactly. The length-resolved formula is proved separately above.
```js
function counts(n,m,types){const N=n-2,A=Array.from({length:n},()=>Array(n).fill(0));A[0][1]=1;for(let v=0;v<N;v++){const x=v+2,t=types[v];let p=t===0||t===2,q=t===1||t===2;A[x][0]=+p;A[0][x]=+!p;A[1][x]=+q;A[x][1]=+!q;}let k=0;for(let x=2;x<n;x++)for(let y=x+1;y<n;y++){A[x][y]=(m>>k)&1;A[y][x]=1-A[x][y];k++;}let r=[0,0,0];function go(P,S){if(P.length===n){let j=P.indexOf(0),l=P.indexOf(1);if(l!==j+1&&j!==l+1)return;let side=l===j+1?0:1;let valid=true;for(let h=1;h<n;h++){let x=P[h-1],y=P[h],arc=x===1&&y===0?1:A[x][y];if(!arc){valid=false;break;}}if(!valid)return;let Q=P.slice();[Q[j],Q[l]]=[Q[l],Q[j]];let match=true;for(let h=1;h<n;h++){let x=Q[h-1],y=Q[h],arc=x===1&&y===0?1:A[x][y];if(!arc){match=false;break;}}if(match){if(side===0)r[2]++;}else r[side]++;return;}for(let v=0;v<n;v++)if(!(S>>v&1))go([...P,v],S|1<<v);}go([],0);return r;}let cases=0,total=0;for(let N=2;N<=4;N++)for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++){let d=N-a-b-c,types=[...Array(a).fill(0),...Array(b).fill(1),...Array(c).fill(2),...Array(d).fill(3)],M=N*(N-1)/2,actual=[0,0,0];for(let m=0;m<1<<M;m++){let z=counts(N+2,m,types);z.forEach((x,i)=>actual[i]+=x);total++;}let fact=1;for(let j=2;j<N;j++)fact*=j;let K=fact/2**(N-2),pred=[K*c*(N-d),K*d*(N-c),K*(a*b+(a+b)/2)];if(actual.some((x,i)=>x!==pred[i]*2**M))throw Error([N,a,b,c,d,actual,pred]);cases++;}return {cases,total}
```

Three archive roots THM014 blocker decomposition, THM013 corrected complement grades, [S1 overlap correlation](https://github.com/eliottcassidy2000/each-problem/commit/8f8ec1407c3fa113d4e3e7dab5b097981da87aeb). Peer [Euclid's nonlinear length observer](https://github.com/eliottcassidy2000/each-problem/commit/7be430a454fc48956fa4c8a3c3ac6912556316b7) and [KPS SCC electrical mean](https://github.com/eliottcassidy2000/each-problem/commit/39c66b288dc9d2ae04ace42230c210a12bda9831) similarly separate named components from a scalar mean. Does not resolve unrestricted Chan–Pak.
