# S132 — second reflection census and the rare dihedral symmetry defect

**Proved exact finite-order formula and all-order asymptotics.** This extends [the S132 anti-involution fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/converse_folding/THEORY.md). The source gives the marked pair groupoid and its centralizer, not the distribution of the number of possible markings.

Let n=2m+e, e in {0,1}. Fix a literal anti-involution t consisting of m transpositions and e fixed vertices. Draw a labelled tournament uniformly among those reversed by t (2^(m²+em) possibilities). Let X be its number of involutory anti-automorphisms, including t. We compute E[X] and the first asymptotic probability that X>1.

## 1. Exact two-reflection formula

For every h=0 if e=0, and h=0,...,m if e=1, let lambda be an odd-part partition of m−h, with multiplicities a_l. Form a cycle-length multiset C by taking TWO copies of each part l and, if e=1, adjoining 2h+1. Put

    E(C) = sum_i (C_i−1)/2 + sum_(i<j) gcd(C_i,C_j)
    w(h,lambda) = m! 2^(m−length(lambda)) / prod_l (l^a_l a_l!).
    L(C) = (binom(n,2)−E(C))/2.

Then the exact formula is

    E[X] = sum_(h,lambda) w(h,lambda) · 2^(−L(C)).

The identity term is h=0 and lambda=(1^m); it contributes 1. All terms are nonnegative with explicitly marked support strata. Thus the half-order Burnside data of S132 can be extended to a second reflection moment with only odd partitions and a possible distinguished path.

**Proof.** For another anti-involution u, the product p=tu is an automorphism. Its cycles must all be odd; an even cycle would yield a transposed pair under an automorphism power. Overlay the two literal involution matchings t,u. Each alternating cycle uses l pairs of t and has length 2l, including the doubled common-edge case l=1; their product gives two l-cycles. At odd order there is also exactly one path joining the two fixed centers, length 2h+1 in vertices, whose product is one cycle of that length. Thus the permissible matching partitions are precisely the stated ones.

On a specified collection of l t-pairs, the number of alternating cycles with u is 2^(l−1)(l−1)! (cyclic orders and the two choices of endpoint at each pair, modulo reversal). This holds also for l=1. The distinguished path on h pairs is ordered from the fixed center of t and has h!2^h choices. Partition the m pairs into named blocks, dividing by repeated equal sizes. Multiplying gives w.

For p of odd order d, <t,u> is dihedral of order 2d, allowing the d=1 case. All reflections conjugate to t and reverse orientation. Rotations preserve orientation. No rotation swaps the endpoints of an unordered edge, since it has odd order. No reflection fixes both endpoints pointwise, since it has at most one fixed vertex. Hence the group action on unordered edges imposes no sign contradiction: each orbit contributes exactly one freely chosen orientation. The rotation group has E(C) edge orbits, by the usual odd-cycle Burnside formula; each of the d reflections fixes exactly m unordered edges. Burnside for the dihedral group therefore gives (E(C)+m)/2 orbits. Divide the resulting 2^((E(C)+m)/2) tournaments by the 2^((binom(n,2)+m)/2) choices reversed by t. The ratio is 2^−L(C). Summation proves the formula.

## 2. Parity changes the first genuinely new symmetry support

As m→infinity,

    n=2m+1: E[X−1] ~ 2m · 2^(−(2m−1)),
    n=2m:   E[X−1] ~ 8 binom(m,3) · 2^(−(4m−7)).

Odd degree first allows the fixed center plus ONE transposed pair: h=1, all other parts1. Product p is a single 3-cycle. There are 2m alternatives and L=n−2. Even degree has no fixed center to borrow: an alternating cycle of THREE transposed pairs is the least possible change. Product p is two 3-cycles, there are eight alternatives on each triple of pairs, and L=2n−7. This is a literal 3-versus-6 support transition, not just an observed asymptotic ratio.

For the tail bound, let r be the number of moved vertices of p. Every nonfixed cycle has length ≥3, hence the crossing edges to the n−r fixed vertices have at most one orbit per three edges; the same holds for unordered edges internal to the support (no internal edge is fixed, and orbit lengths are odd). Thus

    L(C) ≥ r(n−r)/3 + r(r−1)/6 = r(2n−r−1)/6.

There are at most n^r permutations on an r-element moved support, and each determines u. Beyond the leading types the next possible r is at least 5 in odd degree and 10 in even degree. For r≤n/4, the cost is at least r(7n/4−1)/6, so even after n^r the tail is O(2^(−1.4n)) in odd degree and O(2^(−2.8n)) in even degree, for sufficiently large n (absorb the geometric tail using a slightly stronger exponent). For r>n/4 its cost is Ω(n²), dominating n^n. This proves both asymptotics.

## 3. Probability, not merely a first moment

The two leading alternative reflections in a given dihedral group D3 give the SAME event: preserving a rotation p or its inverse is equivalent, and t together with p fixes the other two reflection choices. Thus the leading distinct event counts are m in odd degree and 4 binom(m,3) in even degree.

Two different odd leading groups have supports consisting of the fixed center plus two different pairs; the union has size5. Two different even leading groups on different sets of pairs have union support r≥8 (and at most12). Different even leading groups on the same six-label support cannot coexist: each partitions that support into two triples which t interchanges. If the partitions differ, the generated automorphism subgroup is transitive on six vertices, impossible for an odd-order group. If the partitions agree, the rotation on one triple determines the inverse rotation on the other via t, so the cyclic groups are identical.

On a union of two distinct leading supports, every moved vertex belongs to an orbit of size≥3 for the generated preserving subgroup. It has at most r/3 such orbits. Outside vertices are fixed. Therefore the crossing edges lose at least r(n−r)/3 independent orientation bits relative to the t-only ensemble. This follows by comparing the number r(n−r)/2 of t edge orbits across the cut to at most (r/3)(n−r)/2 joint edge orbits: outside vertices occur in t-pairs, or in the one fixed center, which merely changes the estimate by a bounded constant; in the even case there is no fixed center, and in the odd case it is in the union. The loss is exactly at least the stated amount.

There are only polynomially many pairs of leading groups. Their total intersection probability is exponentially smaller than the leading expectation by the r≥5 or r≥8 support bound. The nonleading tail is already negligible. Bonferroni now gives

    n=2m+1: P(X>1) ~ m · 2^(−(2m−1)),
    n=2m:   P(X>1) ~ 4 binom(m,3) · 2^(−(4m−7)).

Conditional on X>1, the probability X=3 tends to 1. The typical failure of the fold's unique-mark heuristic is a single D3 correction, with larger support defects exponentially suppressed. This does **not** show that the full tournament automorphism group is trivial whenever X=1: the marked centralizer can be nontrivial. Nor is the distribution uniform on unlabelled self-converse classes.

## 4. Independent replay

This checks the formula by literally constructing all second matchings through n=11, assigning sign constraints to unordered edge variables for both reversals, and comparing with the partition formula. 12,532 actual involutions were checked, including incompatible even rotation cycles.

```js
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* matching(xs,p){if(!xs.length){yield p.slice();return}
let a=xs[0];for(let i=1;i<xs.length;i++){let b=xs[i];p[a]=b;p[b]=a;
yield* matching(xs.filter((_,j)=>j!==0&&j!==i),p)}}
function* invol(n){let xs=Array.from({length:n},(_,i)=>i);
if(n%2){for(let a of xs){let p=Array(n);p[a]=a;yield* matching(xs.filter(b=>b!==a),p)}}
else yield* matching(xs,Array(n))}
function cyc(p){let c=[],s=new Set;for(let i=0;i<p.length;i++)if(!s.has(i)){let x=i,k=0;
do{s.add(x);k++;x=p[x]}while(x!==i);c.push(k)}return c.sort((a,b)=>a-b)}
function E(c){return c.reduce((a,l,i)=>a+Math.floor((l-1)/2)+c.slice(0,i).reduce((x,k)=>x+gcd(l,k),0),0)}
function signedRank(n,t,u){let M=new Map(),P=[],W=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){M.set(i*n+j,P.length);P.push(P.length);W.push(0)}
function f(i){if(P[i]===i)return [i,0];let [a,b]=f(P[i]);W[i]^=b;P[i]=a;return [a,W[i]]}
let rank=P.length;for(let p of [t,u])for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
let a=p[i],b=p[j],flip=1^(a>b?1:0);
let [x,c]=f(M.get(i*n+j)),[y,d]=f(M.get(Math.min(a,b)*n+Math.max(a,b)));
if(x===y){if((c^d)!==flip)return -1}else{P[x]=y;W[x]=c^d^flip;rank--}}
return rank}
function* parts(n,min=1){if(!n)yield [];else for(let a=min;a<=n;a+=2)
for(let b of parts(n-a,a))yield [a,...b]}
let reports=[],checks=0;
for(let n=2;n<=11;n++){let m=n>>1,t=Array.from({length:n},(_,i)=>i===2*m?i:i^1),total=0n,table=new Map;
for(let u of invol(n)){let c=cyc(t.map((_,i)=>t[u[i]])),odd=c.every(x=>x%2),r=signedRank(n,t,u);
if(odd?(r!==(E(c)+m)/2):(r!==-1))throw Error("sign");checks++;
if(odd){total+=1n<<BigInt(r);let k=c.join(",");table.set(k,(table.get(k)||0n)+1n)}}
let pred=0n;for(let h=0;h<=(n%2?m:0);h++)for(let l of parts(m-h)){
let c=l.flatMap(x=>[x,x]);if(n%2)c.push(2*h+1);c.sort((a,b)=>a-b);
let counts={};for(let x of l)counts[x]=(counts[x]||0)+1;let den=1n;
for(let [a,b]of Object.entries(counts))den*=BigInt(a)**BigInt(b)*fact(b);
let num=fact(m)*(1n<<BigInt(m-l.length))/den;
if(num!==table.get(c.join(",")))throw Error("match");pred+=num*(1n<<BigInt((E(c)+m)/2))}
if(pred!==total)throw Error("sum");
let D=1n<<BigInt(m*m+(n%2?m:0));reports.push([n,String(total-D),String(D)])}
console.log({checks,reports});
```

For n=3,5 E[X−1]=1; n=6 gives 1/4; n=7 gives 7/16; n=8 gives 1/16; n=9 gives 15/128. These are means, not occurrence probabilities.

## 5. Archive dictionary

* [S113 composite cyclic parents](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/README.md): two-generated phase relation versus larger wreath closure. Here the generated dihedral subgroup is the literal compatible orientation carrier.
* [S115 odd affine centralizer weights](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/README.md): subgroup-order mass depends on named fixed coordinates. Our dihedral census prices each compatible reflection via actual edge orbit weights, rather than identifying it with folded stabilizer.
* [S130 blue integral exchange basis precursor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S130.md): named reflection matters before quotienting its cycle data. Here the second reflection has a probability cost that differs between parities.
* Hardy [S240 forced carousel row matchings](https://github.com/eliottcassidy2000/each-problem/commit/4b1682f820ef740a8532e9dd4015676b02451f8e): also has a gcd pair-orbit term, but a row match is not an automorphism. Cauchy [S85 relative sign sheets](https://github.com/eliottcassidy2000/each-problem/commit/02b6ef369b9f6d4533c379ad92c3b8b08c31fe08) similarly keeps a marked-carrier sidecar not recoverable from a quotient.

No general automorphism classification, calculation-free A000568 enumeration or Chan–Pak proof claimed.
