# Sharp seven-sector association threshold via compressed support rectangles

For the anchored consecutive n-site ruler with missing sectors j=1,…,6, **every pair of increasing functions is positively associated exactly for n≥11, among n≥2**. For n≥11 the covariance is strictly positive if both functions are nonconstant on the support. This closes the finite gap in [S31aj](https://github.com/eliottcassidy2000/each-problem/commit/8065304ce0d927e823edbebe8f21a9bd50d45db6); its explicit lower-order counterexamples and n≥104 theorem are used without alteration. FKG still fails as in that note.

It suffices to check upper events by layer cake. Restricted to the 32 positive masks in the finite hard range, every increasing event is an upset of that induced poset, and every such upset extends to the full cube by upward closure. There are 9,635 upsets including the two trivial ones. Nested event pairs have automatic covariance p_small(1−p_large). For the other pairs use a binary trie of upset families. For a family A write I(A),U(A) for the intersection and union of all its member events, and m(A)=max_{E∈A}P(E). The whole rectangle A×B is certified if U(A)⊂I(B) or vice versa, or if P(I(A)∩I(B))>m(A)m(B). Otherwise split the larger family; for a square split into its two squares and one unordered off-diagonal rectangle. This retains the actual support order and does not assume FKG or infer association from monomials.

The exact replay for 11–27 closes all rectangles in 97,596 visited calls (26,962 at n=11), with no unresolved singleton. It quantizes atom masses *down* to integers at resolution 2⁻²⁴, adds at most 32 to upper-bound a family maximum scaled by 2²⁴, and only uses certified strict inequalities. The integer products fit exactly below 2⁵³. Original phase masses come from the exact rational cuts j/(7i) with common denominator 7 lcm(1,…,n−1).

A second certificate covers 28–103 without any family enumeration. Write S=P(X≠0), C=P(X=63). For nontrivial upper events E,F put c=P(E∩F). Then c≥C, P(E)+P(F)≤S+c, and
```
Cov(E,F) ≥ c−(S+c)²/4 ≥ C−(S+C)²/4.
```
The last inequality uses monotonicity on [C,S] since S≤1. The replay checks 4C>(S+C)² there. For n≥104 the prior S31aj rational-window proof applies.

## Exact reproducible replay (JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function hist(n){
 let D=1n; for(let i=1n;i<BigInt(n);i++)D=D*i/gcd(D,i);
 D*=7n; const C=new Set([0n,D]);const step=[];
 for(let i=1;i<n;i++){const h=D/(7n*BigInt(i));step[i]=h;for(let j=1;j<7*i;j++)C.add(BigInt(j)*h)}
 const a=[...C].sort((a,b)=>a<b?-1:a>b?1:0);
 const out=Array(64).fill(0n);
 for(let j=0;j+1<a.length;j++){const u=a[j]+a[j+1];let occ=1;for(let i=1;i<n;i++)occ|=1<<Number((u/(2n*step[i]))%7n);out[63^(occ>>1)]+=a[j+1]-a[j];}
 return [D,out];
}
const support=[0,1,2,3,4,7,8,9,10,15,16,20,21,25,27,31,32,33,34,36,37,40,42,48,50,51,53,56,59,60,62,63];
const bit=i=>1<<i;
const mk=(pred)=>support.reduce((m,x,i)=>pred(x)?m|bit(i):m,0);
const up=support.map(a=>mk(b=>(a&b)===a));
const down=support.map(a=>mk(b=>(a&b)===b));
const U=[];
function list(rem,yes){
 if(!rem){if(yes&&yes!==-1)U.push(yes);return;}
 const i=31-Math.clz32(rem&-rem);
 list(rem&~up[i],yes|up[i]); list(rem&~down[i],yes);
}
list(-1,0);
if(U.length!==9633)throw Error("upsets");
const W=2**24;
let total=0;
for(let n=11;n<104;n++){
 const [D,H]=hist(n),S=D-H[0],C=H[63];
 if(n===11&&(D!==17640n||H[1]!==357n||H[4]!==275n))throw Error("baseline");
 if(n>=28){if(4n*D*C<=(S+C)**2n)throw Error("tail "+n);continue;}
 if(support.some(k=>H[k]===0n)||H.filter(x=>x>0n).length!==32)throw Error("support");
 const weights=support.map(k=>Number((H[k]*BigInt(W))/D));
 const aa=new Uint32Array(65536),bb=new Uint32Array(65536);
 for(let i=1;i<65536;i++){const b=i&-i,j=31-Math.clz32(b); aa[i]=aa[i^b]+weights[j];bb[i]=bb[i^b]+weights[j+16];}
 const mass=m=>aa[m&65535]+bb[m>>>16];
 function tree(A){
   let and=-1,or=0,upper=0;
   for(const m of A){and&=m;or|=m;upper=Math.max(upper,mass(m)+32);}
   const h={and,or,upper,n:A.length,L:null,R:null};
   if(A.length>1){let b=0,score=-1;for(let j=0;j<32;j++)if(((or^and)>>>j)&1){let s=0;for(const m of A)s+=(m>>>j)&1;s=Math.min(s,A.length-s);if(s>score){score=s;b=j;}}
     h.L=tree(A.filter(m=>!((m>>>b)&1)));h.R=tree(A.filter(m=>(m>>>b)&1));}
   return h;
 }
 function scan(a,b){
   total++;
   if((a.or&b.and)===a.or||(b.or&a.and)===b.or)return;
   if(W*mass(a.and&b.and)>a.upper*b.upper)return;
   if(a===b){scan(a.L,a.L);scan(a.L,a.R);scan(a.R,a.R);return;}
   if(a.n===1&&b.n===1)throw Error("unresolved "+n);
   if(a.n>=b.n){scan(a.L,b);scan(a.R,b);}else{scan(a,b.L);scan(a,b.R);}
 }
 const T=tree(U);scan(T,T);
}
if(total!==97596)throw Error("node count "+total);

```

## Transfer receipt: 317–319

- [317 / S110f](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6) correctly verifies the one-spare-slot Walsh edge case.
- [318 / S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c), `04-computation/tiling_fourier.py`, separates overall converse parity from cancellation of independently reversible odd blocks.
- [319 / S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5) catches failure of the extrapolated scalar once longer forests can have multiple even runs.

In the corrected [even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), fix g=n−2k≥1. Its factorial-scaled numerator is exactly Σ_{c=1}^g 2^c binom(g,c) binom(k−1,c−1), with out-of-range binomials zero. At fixed g and k→∞ it is a polynomial of degree g−1 with leading term 2^g k^(g−1)/(g−1)!. In particular g=1 gives 2, and g=2 gives 4k, not 2^(k+1). This bounds random-board top-shell energy, not the deterministic high-degree tail of a particular blown-up founder.

Archive bridges: [dual habitation](https://github.com/eliottcassidy2000/math/blob/35709e9cd15868e49d970a727877aaacc6fe516a/07-reflections/six-patterns-and-where-they-lead.md) motivates keeping geometry and its induced support poset separate; [arc-count crossover](https://github.com/eliottcassidy2000/math/blob/478e52f6e4520b7a9dc3f04f4e123813e594f67e/05-knowledge/results/lrc14_arccount_crossover_opus_S168.out) suggests switching bounds once a scalar certificate becomes valid; [waggly saturation failure](https://github.com/eliottcassidy2000/math/blob/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c/01-canon/theorems/THM-1390-waggly-filtration-is-a-map-graph-hierarchy.md) warns against extending a checked low-rung threshold precisely where a new contact appears. The [conditioned-count atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/conditioned-count-hidden-phase/README.md) likewise separates surviving phase from the count; here the missing register in a monomial proof is the arbitrary upward event on the physical support. No unrestricted Lonely Runner conclusion.
