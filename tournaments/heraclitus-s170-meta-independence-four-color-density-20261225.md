# S170 meta-independence polynomial: asymptotically dense four-colour chart of tournament space

25 Dec 2026. Source rotation receipt 99, zero-based reconciled session index900, raw row901: [opus:2026-03-22:S170](https://github.com/eliottcassidy2000/math/commit/78069e5df131424dc67258885ced4192647b27cb). Read the actual 596-line computation patch and archived output (independence, clique, matching and weighted polynomials), not just the commit headline. The source defines G_n as the simple graph of tournament isomorphism classes adjacent by one arc reversal, omitting loops. It asks how its meta-level independence number grows. Independent enumeration confirms I(G_3,x)=1+2x, I(G_4,x)=1+4x+x², I(G_5,x)=1+12x+36x²+38x³+16x⁴+2x⁵ (weighted evaluations at 2 are 5,13,793). The script's hardcoded synthesis footer differs for n4/5 from its actual output. Also real-rootedness by itself does not imply a graph is claw-free.

**New theorem:** for V_n=|V(G_n)|,
    (1/4−o(1))V_n ≤ α(G_n) ≤ (1/2+o(1))V_n.
There is an explicit invariant four-colouring of an induced subgraph containing (1−o(1)) of all tournament classes. In particular for every fixed x>0, I(G_n,x)≥(1+x)^((1/4−o(1))V_n). This is about class independence, not odd-cycle conflict polynomials or Hamilton paths.

## 1. The good chart and its two named parity bits

Set K=ceil(4 log_2 n). For sufficiently large n call a tournament good when its top K outdegrees in decreasing order are separated from each other and from the next one by gaps at least3; also all non-anchor vertices have distinct K-bit incidence words to these ordered anchors. This intrinsically orders the anchors and, lexicographically by the incidence words, the remaining vertices. It implies rigidity.

Colour with two bits:
* c1 = parity of the number of forward arcs on the ordered non-anchor vertices.
* c2 = parity of (#arcs from anchors to nonanchors)+(#forward arcs among anchors in their score order).

Any one flip between good tournaments leaves the anchor set and order unchanged because each degree changes by at most1. If it avoids anchors, all incidence words stay unchanged and c1 flips. If it involves an anchor, precisely one term counted in c2 flips, regardless of any reordering of the nonanchor words. Thus adjacent good classes have distinct colours. The same argument excludes a one-flip self-isomorphism on a good class. There is no assumption that a global parity of labelled tournament edges descends to the quotient (it does not under odd relabelings).

## 2. Almost all uniformly labelled tournaments are good

For a random independent-orientation tournament each degree D has law Bin(N,1/2), N=n−1. Choose h as the largest integer with p=Pr(D≥h)≥(log n)^2/n, natural logarithm. Then p≍(log n)^2/n and h≥N/2, h≤N/2+sqrt(N log n)+1 for large n (the upper bound follows from the elementary binomial exponential tail).

Here are details of the local bound used below, to avoid assuming independence of the degrees. At h≤N/2+sqrt(N log n)+1, the standard consecutive binomial mass ratio (N−j)/(j+1) is ≥1−C/L for j from h−3 to h+L, with L=floor(sqrt(n/log n)). Thus the tail includes L terms each bounded below by a constant times the mass at h, and mass(h)≤C p/L. By maximality of h, p−mass(h)<(log n)^2/n, giving p≍(log n)^2/n. The same ratios show mass(h−3)=O(p/L); all masses at or above h−3 are at most O(p/L) by unimodality (h is above the mean by more than3 for large n; otherwise p bounded away from 0). The Bin(N−1,1/2) tail from h−1 is O(p), and any mass from h−3 onwards is O(p/L), since its masses are ≤2 times the corresponding Bin(N,1/2) masses.

For distinct vertices u,v, condition on their shared arc. Their other degrees are independent Bin(N−1,1/2). This gives:
1. The two exceedance indicators D_u≥h and D_v≥h have nonpositive covariance: their marginal probability is (p0+p1)/2 and joint probability p0 p1. Consequently the number above the threshold has variance at most np. Chebyshev shows it is at least K+1 with probability 1−o(1).
2. The probability D_u,D_v≥h and |D_u−D_v|≤2 is O(p²/L). Indeed the first independent partial degree must be ≥h−1 and the second belongs to an interval of at most five integers within the high range. A union bound over all pairs is O(n²p²/L)=O((log n)^4/L)=o(1).

Together the top K+1 degrees have the required separation with probability 1−o(1).

For the incidence-word property, avoid conditioning on the random choice of anchors. For each fixed pair u,v, first expose the tournament on the other n−2 vertices. If u,v are nonanchors and the full score separation holds, the top K vertices of the exposed tournament, using any deterministic tie rule, are exactly the same ordered anchors: deleting two vertices changes remaining degree differences by at most2. Conditional on the exposed tournament, the incident arcs from u,v to those fixed anchors are independent fair bits, so the two words match with probability 2^(−K). The union bound over all pairs is O(n²2^(−K))=o(1). Hence almost every labelled tournament is good. This leave-two-out argument is needed because anchors selected from the full tournament are not independent of the signature bits.

## 3. Pass to the unweighted class count

Write M=binom(n,2). Every good tournament is rigid; its isomorphism class has n! labelled members. For completeness, Burnside gives V_n=(1+o(1))2^M/n!: any permutation fixing a tournament has odd order (otherwise an involution in its powers reverses an arc of a moved pair). An odd-order permutation moving s vertices moves every unordered pair involving those vertices, namely s(n−s)+binom(s,2) pairs. Every nontrivial pair orbit has length at least3. Thus its fixed-tournament probability is at most 2^(-(2/3)(s(n−s)+binom(s,2)))≤2^(-s(n−1)/3). Summing over at most n^s permutations for each s gives o(1). Consequently good classes form 1−o(1) of V_n, not only of the weighted class distribution.

The largest of the four good colour classes gives the lower bound. For the upper bound, lift the good classes in any independent set to all their labelled representatives. A cube edge between two lifted vertices would be either an edge between distinct selected classes or a flip within the same good class, both impossible. The labelled hypercube has independent number 2^(M−1), by pairing each vertex with its flip in one fixed coordinate. Each good class contributes n! representatives, and all bad classes combined contribute only o(V_n) to the original set size. This gives α(G_n)≤2^(M−1)/n!+o(V_n). It also supplies a source-aware quantitative interpretation of the meta-independence polynomial rather than identifying it with H(T).

## Exact independent census of source cases
```js
function perms(n){let a=[];function f(p){if(p.length===n){a.push(p);return}for(let i=0;i<n;i++)if(!p.includes(i))f([...p,i])}f([]);return a}
for(let n=3;n<=5;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let id=new Map(E.map((e,i)=>[e.join(','),i])),ps=perms(n);
function canon(x){let m=Infinity;for(let p of ps){let y=0;for(let [k,[i,j]]of E.entries()){let u=p[i],v=p[j],z=(x>>id.get([Math.min(u,v),Math.max(u,v)].join(',')))&1;if(u>v)z^=1;y|=z<<k;}m=Math.min(m,y)}return m}
let cs=Array.from({length:1<<E.length},(_,x)=>canon(x)),V=[...new Set(cs)],ix=new Map(V.map((x,i)=>[x,i])),adj=V.map(()=>0);
for(let x=0;x<cs.length;x++)for(let k=0;k<E.length;k++){let i=ix.get(cs[x]),j=ix.get(cs[x^(1<<k)]);if(i!==j)adj[i]|=1<<j;}
let co=Array(V.length+1).fill(0);for(let s=0;s<1<<V.length;s++){let ok=true,k=0;for(let i=0;i<V.length;i++)if(s>>i&1){k++;if(s&adj[i]){ok=false;break}}if(ok)co[k]++}
while(!co.at(-1))co.pop();console.log(n,co,co.reduce((a,c,k)=>a+c*2**k,0));}

```

The two-bit chart parallels the peer's [paired converse representation](https://github.com/eliottcassidy2000/each-problem/commit/ffc24747cd2423c865124347952527a2640c0f98): both choose physical anchors before making a parity read. Our anchors are probabilistically separated by scores, not an anti-involution, and no self-converse assumption is needed. The remaining challenge is to sharpen the 1/4 lower density toward the hypercube upper bound 1/2, or obtain a genuine limiting obstruction. No Chan–Pak or other unrestricted conjecture is claimed.