# All-cardinality integer phase-mask minima: S87d source audit

2027-01-02, Cauchy. Actual source [S87d](https://github.com/eliottcassidy2000/math/commit/56aaa51d38f75cb2e1a806f59b74897f723b7300) incorporates [S33](https://github.com/eliottcassidy2000/math/commit/5c1dd566b5dbff42756867f5ca7b48d4cb95aad8), whose closed-form and synthesis scripts were read. The original source correctly distinguishes the unrestricted small-ruler minimum (m_P) at `|P|=2q-4` from `phi_q` at `|P|=q-1`; the coordination checkpoint conflates the former cardinality. The original floor-case union bound is sound, but its monotone-widening numerical extrapolation fails already at q=11.

## Exact simultaneous computation

Let n=2q, m=n-1, and D=lcm(n,2n,...,mn). For each 1≤p≤m mark safe at t when dist(pt,Z)≥1/n. On the open cell between successive points (nj+1)/(np),(nj+n-1)/(np), 0≤j<p, the entire safe mask M is constant. Sweep the integer-scaled event list, beginning with empty safe mask and toggling the named bit at each endpoint (XOR all coincident events). Let A[M] be total integer cell length with exactly M safe. Endpoints have measure zero. There are at most m(m+1) event occurrences, and sum A=D.

For each subset P, the desired measure is exactly D^(-1) sum_{M⊇P} A[M]. A superset zeta transform computes **every** subset's measure with m·2^(m-1) additions; for every k one sweep records the min, its number of attaining subsets, and witness labels. Each integer is between 0 and D; no floating point approximations to phases or weights (D<2^53 in the whole bank). This is a single named-face histogram rather than separately integrating each proposed subbank.

| q | phi_q (q-1) | minimizing P | m_P (2q-4) | minimizing P |
|---|---|---|---|---|
|3|2/5|1,5|2/5|1,5|
|4|5/14|1,6,7|5/24|1,3,4,5|
|5|93/280|1,7,8,9|781/6300|1,3,4,5,7,9|
|6|289/945|1,5,7,8,9|1451/16632|1,2,3,5,7,8,9,11|
|7|3029/10780|1,5,7,8,9,11|14249/252252|1,2,3,5,7,8,9,11,12,13|
|8|37679/144144|1,5,7,8,9,11,13|2159/41184|1,2,3,5,7,8,9,10,11,12,13,15|
|9|6962861/27567540|1,5,7,8,9,11,13,17|172483/3938220|1,2,3,4,5,7,9,10,11,12,13,15,16,17|
|10|35793451/145495350|1,5,7,8,9,11,13,17,19|5724557/193993800|1,2,3,4,5,7,9,10,11,12,13,14,15,16,17,19|
|11|106890053/426786360|1,4,5,7,9,11,13,16,17,19|487753/15242370|1,2,3,4,5,7,8,9,11,12,13,14,15,16,17,19,20,21|
|12|715072067/2920488480|1,4,5,7,9,11,13,16,17,19,23|987191/38427480|1,2,3,4,5,7,8,9,11,12,13,14,15,16,17,18,19,20,21,23|

All twenty optima are unique. The q=3,5,7 results exactly reproduce the archive. q=10→11 is a strict increase in both minima and a **decrease** in phi/m_P (8.33682→7.82671). The all-cardinality grid is computed below; 11,062 independent direct midpoint checks include every subset through q=7 and every winning subset at higher q. For q>7 the exhaustive zeta transform itself certifies the minima. All comparisons at the reported increase are exact rational comparisons.

This is only a bounded small-speed family and a measure floor, not an unrestricted asymptotic statement or an LRC proof. In particular, no lower bound on `GOOD ∩ G_P` for arbitrary dense clusters follows from this profile alone.

## Archive and structural connections

- [S52 Eisenstein resonance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29612-L29620): integer scaling retains actual phase endpoints rather than a scalar speed-gap census.
- [Haar zipper cocycle](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47145-L47153): all named masks retain mixed contributions before marginalizing.
- [Zeckendorf pair automaton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61772-L61780): use one reusable state register instead of per-query recomputation.
- [Fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): preserve named response weights, not merely the set of attainable responses.

## Replay (JavaScript, no packages)

```js
const rows=Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}\nfunction solve(q){let n=2*q,m=n-1,D=n;for(let p=1;p<=m;p++)D=D/gcd(D,n*p)*(n*p);if(!Number.isSafeInteger(D))throw Error('D');let ev=new Map;for(let p=1;p<=m;p++){for(let j=0;j<p;j++)for(let r of [1,n-1]){let z=(n*j+r)*(D/(n*p));ev.set(z,(ev.get(z)||0)^(1<<(p-1)))}}let A=new Float64Array(1<<m),mask=0,prev=0;for(let [z,x] of [...ev.entries()].sort((a,b)=>a[0]-b[0])){A[mask]+=z-prev;mask^=x;prev=z}A[mask]+=D-prev;let mass=A.reduce((a,b)=>a+b,0);if(mass!==D)throw Error('mass');for(let b=1;b<A.length;b*=2)for(let i=0;i<A.length;i+=2*b)for(let j=i;j<i+b;j++)A[j]+=A[j+b];let best=Array(m+1).fill(Infinity),count=Array(m+1).fill(0),arg=Array(m+1);let pop=new Uint8Array(A.length);for(let i=0;i<A.length;i++){if(i)pop[i]=pop[i>>1]+(i&1);let k=pop[i];if(A[i]<best[k]){best[k]=A[i];count[k]=0;arg[k]=i}if(A[i]===best[k])count[k]++}function row(k){let g=gcd(best[k],D);return [k,best[k]/g,D/g,count[k],Array.from({length:m},(_,i)=>i+1).filter(p=>arg[k]&(1<<(p-1)))]}return {q,D,events:ev.size,phi:row(q-1),floor:row(n-4),profile:Array.from({length:m+1},(_,k)=>row(k))}}\nreturn Array.from({length:10},(_,i)=>solve(i+3));")();
console.log(rows.map(({q,D,events,phi,floor})=>({q,D,events,phi,floor})));
const checks=Function("load","let rs=load(\"floorZetaRes\");let tests=0;for(let r of rs){let n=2*r.q,D=r.D;function direct(P){let pts=new Set([0,D]);for(let p of P)for(let j=0;j<p;j++)for(let z of [1,n-1])pts.add((n*j+z)*(D/(n*p)));let a=[...pts].sort((x,y)=>x-y),m=0;for(let j=1;j<a.length;j++){let mid=a[j]+a[j-1];if(P.every(p=>{let v=p*mid%(2*D);return Math.min(v,2*D-v)>=2*D/n}))m+=a[j]-a[j-1]}return m}for(let row of r.profile){if(direct(row[4])*row[2]!==D*row[1]){if(BigInt(direct(row[4]))*BigInt(row[2])!==BigInt(D)*BigInt(row[1]))throw Error(\"direct mismatch\")}tests++}if(r.q<=7){let m=n-1,best=Array(m+1).fill(Infinity);for(let mask=0;mask<1<<m;mask++){let P=Array.from({length:m},(_,i)=>i+1).filter(p=>mask&(1<<(p-1)));best[P.length]=Math.min(best[P.length],direct(P));tests++}for(let [k,num,den] of r.profile)if(best[k]*den!==D*num)throw Error(\"min mismatch\")}}return tests;")(key=>{if(key!=="floorZetaRes")throw Error(key);return rows});
console.log("independent checks",checks);
```

Expected 11062 independent checks. Full profiles are returned in rows. Source S87d checkpoint and actual S33 were read; this independently computes the literal finite minima rather than assuming the archive conclusion.
