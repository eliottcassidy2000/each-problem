# Determinant-language Helly lower bound and exact endpoint closure criterion (S599)

Archive [S599](https://github.com/eliottcassidy2000/math/commit/98f3394e7cb3c6a9231502693e3fe56372f1b693) extracts singleton/pair determinant-language certificates after local gates, with no high-order witnesses in its sample. We prove that the arithmetic interval-language class itself has an unbounded Helly number, even using the *same* cap threshold. Thus a proof for true runner components must exploit their joint arithmetic origin. We also identify the exact assumption under which the archive's strict integer-center test is valid.

## 1. Open safe components, closed covers, and endpoint equality

For open component (a,b) of G at threshold1/n and last speed nw, a cover by one closed bad cap is precisely
    ceil(nw b−1/n) ≤ floor(nw a+1/n).
Inclusive endpoints must generally be used because covering an open interval by a closed cap allows equality at either end. The archived code instead uses strict interior integer-center bounds. This is safe under its typical hypothesis that no base speed is divisible by n. Indeed if an endpoint t is of form (nk±1)/(nu) for an owner u, and nw t=j±1/n, then
    n w(nk±1)=u(nj±1).
Since gcd(nj±1,n)=1, necessarily n|u. This proves equality is impossible when every base owner is a nonmultiple of n. More precisely, write n t=r/d reduced. Equality at either cap boundary iff d/gcd(d,w)=n and (w/gcd(d,w))*r ≡ ±1 mod n. This completely specifies the potential boundary exceptions in arbitrary bases.

Concrete counterexample outside the nonmultiple-owner hypothesis: n=4, base {4,8}, added speed12 (w=3), a scaled AP. Every open base-safe component is covered by the last closed bad caps, with equality at one or both endpoints. In grid Q=32, components [2,3],[5,6],[10,11],[13,14],[18,19],[21,22],[26,27],[29,30] are represented by their open interiors. The strict center test rejects all of these, incorrectly asserting a cover obstruction, whereas the inclusive test accepts all. This is a nonprimitive AP and does not contradict S599's nonmultiple-base sampling.

## 2. Construct arbitrary large Helly obstruction in the cap language

Use normalized folded coordinate y=n t mod1 and threshold1/n. For each nonempty circular interval I define its language
    L(I)={w∈Z_{>0}: ||w y||≤1/n for every y∈I}.
These are the exact possible-cover multiplier languages (I is open and the bad set closed). Let n≥4 and choose r≥2 distinct primes p1,...,pr strictly less than n. Put P=product p_i and W=P/min p_i. Choose a rational epsilon>0 smaller than
    min(1/n, min_i(1/p_i−1/n))/(2P).
For each i take I_i=(1/p_i−epsilon,1/p_i+epsilon) mod1. For 1≤w≤P, if p_i|w the phase w/p_i is integral and throughout I_i its distance to an integer is <1/n. If p_i does not divide w, at the midpoint this distance is ≥1/p_i>1/n, so the interval fails. Thus for this entire finite range
    L(I_i) ∩ [1,P] = {w≤P : p_i|w}.
Indeed the extra 1/p_i−1/n margin is more than is necessary at a midpoint but allows robust positive-width perturbations.

Within [1,W], the full r-way intersection is empty since P>W; every proper subfamily omitting p_j admits w=P/p_j≤W. Hence bounded multiplier languages have Helly number at least r=π(n−1) when all these primes are used. This grows unboundedly with n. In the unbounded domain add the single anchor interval
    I_0=(−1/(nW),+1/(nW)) mod1.
Its language is exactly 1≤w≤W: the width fits the cap centered at zero iff w≤W; if w>W then the interval is too wide to fit any connected bad arc (or just evaluate intermediate points near the anchor). The full r+1-family is empty, but omitting I_0 leaves the common feasible w=P; omitting I_j leaves w=P/p_j≤W. Thus these r+1 constraints form a *minimal empty family* in the unbounded multiplier domain. At n=14 use primes 2,3,5,7,11,13, P=30030 and W=15015 to obtain a seven-constraint minimal obstruction. For each prime the interval and its reflected copy have identical languages, so one can impose reflection symmetry without reducing the number of different constraints needed.

All intervals are positive-width rational circular intervals in exactly the same cap geometry. They can be chosen disjoint (epsilon is tiny and the anchor radius small). But we have NOT realized these intervals as the folded open-safe set of a common n−2-runner bank. This is a structural limitation of an unrestricted determinant-language Helly lemma, not a counterexample to the conjectured small Helly witnesses for genuine runner-derived components.

## 3. Correct inclusive-language census of actual base components

We independently tested all bases of size n−2 drawn from [1,35] excluding multiples n for n=4,5,6, and 30,000 reproducible shuffled bases each for n=7,8. All tests use precisely the S599 dominance window W=floor((n−1)max(V)/n). The exact language of each genuine safe component was formed using inclusive center bounds and width pre-pruning. Across 91,032 bases: 6 have a nonempty full bounded language, 90,279 have a singleton empty language, 747 have an empty pair, and no case needs three. In a separate deterministic 2,500-bases-per-n sample at n=6,8,10,12,14 with pool [1,n+9] excluding multiples n, none of the closed/strict minimum certificate sizes differs, as proven by the endpoint lemma. Thus the abstract lower bound above highlights a genuine remaining structural issue; the actual-base empirical picture still supports the pair conjecture at these bounds.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function merge(A){A.sort((a,b)=>a[0]-b[0]);let o=[];for(let[a,b]of A){let p=o.at(-1);if(p&&a<=p[1])p[1]=Math.max(p[1],b);else o.push([a,b])}return o}
function base(sp,n){let l=sp.reduce((a,b)=>a/gcd(a,b)*b,1),Q=n*l,bad=[];if(Q*1000>2**53)return null;for(let u of sp){let d=l/u;for(let k=0;k<=u;k++)bad.push([Math.max(0,(n*k-1)*d),Math.min(Q,(n*k+1)*d)])}let M=merge(bad),g=[],z=0;for(let[a,b]of M){if(a>z)g.push([z,a]);z=b}return {l,Q,g}}
function scan(n,sp){let q=base(sp,n);if(!q)return null;let {l,g}=q,W=Math.floor((n-1)*Math.max(...sp)/n),ls=[];
 for(let[a,b]of g){let mask=0n,wmax=Math.min(W,Math.floor(2*l/(n*(b-a))));
  for(let w=1;w<=wmax;w++){let up=(n*w*a+l),lo=(n*w*b-l),d=n*l;if(Math.ceil(lo/d)<=Math.floor(up/d))mask|=1n<<BigInt(w-1)}
  if(!mask)return {h:1};ls.push(mask)}
 let all=(1n<<BigInt(W))-1n;for(let x of ls)all&=x;if(all)return {h:0};
 for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++)if(!(ls[i]&ls[j]))return {h:2};
 return {h:3,n,sp,W,l,g,ls:ls.map(String)}}
let found=null,tot=0,C={};
outer:for(let n of [4,5,6,7,8]){let pool=Array.from({length:35},(_,i)=>i+1).filter(x=>x%n);
 function go(pos,A){if(A.length===n-2){let z=scan(n,A);if(!z)return;tot++;C[z.h]=(C[z.h]||0)+1;if(z.h===3){found=z;return true}return false}for(let j=pos;j<=pool.length-(n-2-A.length);j++)if(go(j+1,A.concat(pool[j])))return true;return false}
 if(n<=6){if(go(0,[]))break outer}else{let seed=599;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let k=0;k<30000;k++){let P=pool.slice();for(let i=P.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[P[i],P[j]]=[P[j],P[i]]}let z=scan(n,P.slice(0,n-2).sort((a,b)=>a-b));if(!z)continue;tot++;C[z.h]=(C[z.h]||0)+1;if(z.h===3){found=z;break outer}}}}
console.log({tot,C,found});
// 91032, {0:6,1:90279,2:747}, found:null
```

For these bounded calculations integer endpoint products are below 2^53 and denominator quotients are sufficiently separated to determine integer ceil/floor; equivalently all comparisons can be made with exact integer division. The construction in section2 uses pure rational inequalities and has no sampling assumption.
