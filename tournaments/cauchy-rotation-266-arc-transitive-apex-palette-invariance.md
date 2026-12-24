# Rotation 266 — Opus S10: all-palette and all-cycle-packing invariance of one-apex arc-transitive extensions

Historical [S10 Paley H values, maximizer comparison](https://github.com/eliottcassidy2000/math/blob/1fe24bf02b2d70da85c121fb9c72d352e63b39f9/00-navigation/SESSION-LOG.md). The global Paley-maximizer conjecture is not supported at all primes (peer carousel comparisons), and order8's Paley extension is not the global maximizer. This session identifies the exact scalar invariance within the entire one-vertex extension family, with all palette and cycle grades retained.

Let U be an arc-transitive tournament on p odd vertices (e.g. any finite-field Paley tournament of odd order congruent3 mod4). Arc transitivity entails vertex transitivity for a nontrivial regular tournament; in particular outdegree=(p−1)/2. Add a vertex v with exactly r old vertices beating v. Denote the resulting tournament B.

**Theorem 1:** The entire ordered path-slot polynomial F_B(t) depends only on r, not on the actual subset. For any formal t,
F_B(t)=t [ F_U(t) + r(p−r)/(p(p−1)) · (F_U(t+1)−2F_U(t)+F_U(t−1)) ].

Here F_U(t) counts covers by t ordered labeled path slots, empties allowed, extended polynomially. In particular
H(B)=H(U)+c_U r(p−r), c_U=(F_U(2)−2H(U))/(p(p−1)).
Within the one-apex family the maximum always occurs at the two balanced degrees (p−1)/2,(p+1)/2; it is not a maximum across arbitrary p+1 tournaments.

**Proof:** choose the slot of v (t choices), split its path at v into ordered left and right parts. If both parts empty the count is F_U(t−1). If just one part is nonempty, its endpoint is in the appropriate contact subset. By vertex-transitivity each named endpoint has the same count for this role: (F_U(t)−F_U(t−1))/p. Thus the two one-sided cases total F_U(t)−F_U(t−1), because contact subset sizes r and p−r sum to p. Together with the empty case this is F_U(t). If both parts nonempty, the two named endpoints have distinct vertices. Their count with the t−1 unused slots depends only on whether the first endpoint beats the second (two arc orbits). The total over all ordered pairs is F_U(t+1)−2F_U(t)+F_U(t−1). For any r-subset A of a regular tournament, precisely r(p−r)/2 edges point from A to its complement: sum the outdegrees of A and subtract its internal binom(r,2) arcs. The opposite cross orientation count is the same. Thus the retained ordered pair fraction is r(p−r)/(p(p−1)), independent of the two orbit-specific values. Sum the cases. This proves for all positive integers t, hence as polynomials. Positivity of the two-nonempty-slot count gives c_U>0.

**Theorem 2:** Much stronger: the entire unrooted directed **cycle-packing polynomial with a separate variable for every allowed cycle length** (including even lengths if desired) of B depends only on r. The cycles avoiding v give precisely U's polynomial. Any packing using v uses it in one cycle, which leaves a directed path in U between two distinct endpoint vertices. The residual packing can be arbitrary on the unused sites. For each path length and each monomial of residual packing lengths, arc transitivity makes its weighted endpoint count constant on the two ordered-pair orbits. Orienting the two connectors to v retains precisely the same fraction r(p−r)/(p(p−1)) of that total as above. Thus the length-resolved polynomial is independent of the shape of A. This includes the full odd-cycle independence polynomial (all variables identified) and all higher-length pack counts. It does NOT say named vertex-deletion profiles agree: they are the missing information.

## Finite consequences and corrections

Exact subset DP for Paley order p:
|p|H(U)|F_U(2)|c_U|balanced extension H|
|---|---:|---:|---:|---:|
|3|3|12|1|5|
|7|189|2016|39|657|
|11|95095|1776500|14421|527725|
|19|1172695746915|40498536819492|111558904461|11212997148405|

At each odd order p all 2 binom(p,r) orientation masks with complementary degrees r,p−r have equal palette and packing polynomials; no statement of isomorphism. In particular the seventy balanced Paley7 extension masks have identical full length profile although [S8 correction](https://github.com/eliottcassidy2000/each-problem/commit/7f14e7a652336715110510c38f2c16f4afd69c21) distinguishes the true D_v vectors and exactly one SC type. The actual odd cycles on each balanced extension are c3=20,c5=84,c7=114 (total218), with P33=31 and P35=24. Thus full independence polynomial is 1+218z+55z² and at z=2 gives 657. This explicitly corrects the historical S8/S10 truncated cycle census (one directed cycle per support is not sufficient). The ordinary palette polynomial is t^8+40t^6+292t^4+324t². Every non-balanced extension remains classified by the same quadratic degree law, without full enumeration.

Exact subset DP (p<=19, all exact integer path counts below 2^53; use BigInt products for F2):
```js
function solve(p){let adj=new Int32Array(p),qr=new Set();for(let i=1;i<p;i++)qr.add(i*i%p);for(let i=0;i<p;i++)for(let j=0;j<p;j++)if(qr.has((j-i+p)%p))adj[i]|=1<<j;let N=1<<p,d=new Float64Array(N*p),H=new Float64Array(N);H[0]=1;for(let i=0;i<p;i++)d[(1<<i)*p+i]=1;for(let s=1;s<N;s++){let hs=0;for(let v=s;v;v&=v-1){let i=31-Math.clz32(v&-v),w=d[s*p+i];hs+=w;if(w)for(let z=adj[i]&~s;z;z&=z-1){let j=31-Math.clz32(z&-z);d[(s|1<<j)*p+j]+=w;}}H[s]=hs;}let F2=0n;for(let s=0;s<N;s++)F2+=BigInt(H[s])*BigInt(H[N-1^s]);let h=BigInt(H[N-1]),num=F2-2n*h,den=BigInt(p*(p-1)),best=h+num*BigInt((p*p-1)/4)/den;return {p,H:String(h),F2:String(F2),c:String(num)+"/"+String(den),best:String(best),rem:String(num%den)};}return [3,7,11,19].map(solve);
```
Direct cycles by subset, enumerating every named cyclic order up to rotation, on masks 47150539,49116619,49243595 independently matched (20,84,114) and (31,24). The theorem transports this to every balanced mask. The literal example T657 is still only a special SC extension, not selected by any unmarked cycle-packing measure.

Three archive roots S10 Paley maxima, [S8 full μ correction](https://github.com/eliottcassidy2000/each-problem/commit/7f14e7a652336715110510c38f2c16f4afd69c21), [S4c marked slot split law](https://github.com/eliottcassidy2000/each-problem/commit/6d2f0eb233645c6139bce8b6ee64e5e82c80c864). Peer [KPS Burnside sector minimum](https://github.com/eliottcassidy2000/each-problem/commit/d61950baecda70c1f06a888ad691f516fec15c5) motivate keeping the named contact orbit; [Gauss's twin-type tariff](https://github.com/eliottcassidy2000/each-problem/commit/a2e0ca1a8ff8106557806a0e2692aad366050ef4) shows how an aggregate-independent family can still hide many actual witnesses. No assertion of ratio convergence to e or unrestricted global Paley maximum.
