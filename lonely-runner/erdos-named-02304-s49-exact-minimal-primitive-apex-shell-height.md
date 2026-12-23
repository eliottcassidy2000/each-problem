# S49: exact minimum height of a marked local apex shell

**Proved for all n>=4, h>=1.** This classifies the cheapest primitive integer row carrying a local maximum of height 1/n at a given reduced time a/(nh). It does NOT assert global tightness or collapse of every global maximizing shell to h=1. At n=14, h=2 the entire minimal-height local-shell class is globally slack.

Source [S49 research close](https://github.com/eliottcassidy2000/math/commit/e9b90c21587755903a8bd1f0406a70fa085a97fa), [receipt](https://github.com/eliottcassidy2000/math/commit/ebd48cd7af16136e6d40e9af4ac7bade404d3aab). The later [HYP-2929 apex-shell correction](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/hypotheses/HYP-2929-lrc14-apex-shell-collapse-gap.md) already proves n|D and D|(opposite active sum), emphasizing this does not force D=n. [THM-668 pair-sum rulers](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-668-pair-sum-ruler-witness-structure.md) supplies the global exact scan used below.

## 1. Fixed marked numerator, sharp answer

Let n>=4, h>=2, Q=nh, a a unit mod Q, and u the inverse of a mod n chosen in {1,...,n-1}. The minimum possible max(S), over primitive positive (n-1)-sets S for which t=a/Q is a local maximum of f_S(t)=min_(v in S)||vt|| of value 1/n, is exactly

    height(n,h,a)=h max(u,n-u).

Write B=h max(u,n-u). At a local maximum <1/2, at least one active wave is increasing and another decreasing (otherwise move in the direction increasing the active minima). Their residues are +h and -h before division by Q. Inverting a mod Q gives the two speed residues h u and h(n-u), so each positive representative is at least that residue and B is necessary. Both binders are distinct, since n>=4 and u a unit.

For sufficiency, keep exactly those two smallest binders. Every speed v in [1,B] with residue av mod Q in [h,Q-h] is safe at t. Among the full nonzero Q-residues there are Q-2h+1 safe positions, reflection invariant. Thus in [1,floor(Q/2)] alone there are ceil((Q-2h+1)/2) safe speeds, at least n-1 for h>=2. This interval is contained in [1,B]. To enforce primitivity, use the solution av=h+1 mod Q or its reflected complement, choosing the smaller representative w. It is safe, distinct from the binders, <=Q/2 and gcd(w,h)=1 (reduce the equation mod h). The binder gcd is exactly h. Fill to n-1 distinct safe speeds arbitrarily from the remaining set. Their joint gcd is one. Both opposite binders remain active, so t is a strict local maximum of exactly 1/n. This proves equality, not merely a low-end estimate.

For h=1 the minimum height is n-1, forced by cardinality and attained by {1,...,n-1} for any unit numerator a.

## 2. Removing the marked numerator

For h>=2 minimize over primitive a mod Q. Every unit residue mod n lifts to a unit mod Q by CRT, so the answer is h times the nearest antipodal unit's larger member:

    n odd:       h(n+1)/2
    n = 0 mod4:  h(n/2+1)
    n = 2 mod4:  h(n/2+2).

For odd n, (n±1)/2 are units. For n even use n/2±1 when n/2 is even (odd and coprime to n), else these are even and n/2±2 are odd and coprime to n. These nearest pairs attain the lower bound. The two choices of reciprocal numerator class mod n each have phi(nh)/phi(n) unit lifts. Exactly 2 phi(nh)/phi(n) marked phases admit a minimum-height row.

At n=14 the first nontrivial shell has denominator 28, height 18 and binders 10,18, not an arbitrary 14-divisible sum. For general h its height is 9h and binders 5h,9h. This explains a literal 14→28→18 height/clock relationship and the mod-four branch; no identification with other unconnected 18-censuses is assumed.

## 3. Complete marked-row count at the minimum

For a fixed n,h,a and B above, let A_d be the count of v<=B divisible by d for which av mod Q lies in [h,Q-h]. Only the two smallest binders can occur at threshold because B<Q and those are the unique residue solutions. For each divisor d|h they are both included. The number of primitive minimum-height rows at this marked phase is exactly

    sum_(d|h) mu(d) binom(A_d-2,n-3).

Möbius inversion excludes any common prime divisor of the two binders plus the selected n-3 additional labels. This counts actual (row, reduced phase) pairs, not orbits or arbitrary deduplicated rows. Exact existence and binder/gcd tests at every unit phase for 4<=n<=40, 2<=h<=25: 112,656 checks.

At n=14,h=2, four phases 3/28,11/28,17/28,25/28 attain minimum height 18. Each allows 17 speeds (exclude respectively 9,5,5,9) and includes binders 10,18, so all binomial(15,11)=1365 rows are primitive (too few even speeds to be imprimitive). Deduplicate the reflected phase banks and their intersection binomial(14,11)=364: total **2366 distinct rows**, 364 passing both phase banks. An integer scan over reduced fractions with denominator <=36 suffices for global maxima (pair sums). No row globally tight at 1/14. Minimum global M=1/12, attained twice. Example {1,2,3,4,5,6,7,8,10,11,13,14,18}.

This closes the cheapest h=2 **local shell** geometrically but says nothing yet about higher-height h=2 or global shell-collapse. It complements [Klein S312's first irreducible small-denominator blockers](https://github.com/eliottcassidy2000/each-problem/commit/851f4bcdfa41d2957e74a31b690df0042d8639e6): their actual global margin and deletion conditions are a different layer from local marked-shell existence.

## 4. Archive lenses

- [Antipodal shell involution and torsion leak S702](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/07-reflections/the-antipodal-involution-unifies-shell-and-leak-s702.md) identifies opposite residues as a physical pair. Here the inverse numerator gives the least actual labels, including the gcd sidecar.
- [THM-4059 Stern–Brocot depth packet and divisor-star convolution](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-4059-stern-brocot-depth-packet-character-and-divisor-star-convolution.md) distinguishes mod-four, primitive divisor weight and apex membership. The present nearest-unit height has its own exact mod-four split.
- [THM-4393 minimal ternary unit norm eighteen shell](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-4393-lrc14-minimal-ternary-unit-norm-eighteen-shell.md) keeps actual integer labels and a quantitative height fence; this is a different shell defined by a marked rational binding phase.
- The [19/20/21 dodecahedral antipodal and non-unit divisor bridge](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/results/bridge_19_20_21_20261201/README.md) supplies another literal quotient with a separate unit-repair condition, analogous to adding the one speed w coprime to h.

## Exact replay (minimum-height construction and h=2 full scan)
```js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
function inv(a,n){for(let i=1;i<n;i++)if(a*i%n===1)return i;throw Error();}
let checks=0;
for(let n=4;n<=40;n++)for(let h=2;h<=25;h++){
 let q=n*h;
 for(let a=1;a<q;a++)if(gcd(a,q)===1){
  let u=inv(a%n,n),V=h*Math.max(u,n-u),safe=[];
  for(let x=1;x<=V;x++){let r=a*x%q;if(r>=h&&r<=q-h)safe.push(x)}
  const bind=safe.filter(x=>Math.min(a*x%q,q-a*x%q)===h);
  if(bind.length!==2||Math.max(...bind)!==V||safe.length<n-1||!safe.some(x=>gcd(x,h)===1))throw Error();
  checks++;
 }
}
let rows=0,both=0,tight=0,best=[1,1],minCount=0;
for(let z=0;z<1<<18;z++){
 if(!(z&(1<<9))||!(z&(1<<17)))continue;
 let S=[];for(let i=0;i<18;i++)if(z>>i&1)S.push(i+1);
 if(S.length!==13||(S.includes(5)&&S.includes(9)))continue;
 rows++;if(!S.includes(5)&&!S.includes(9))both++;
 let bN=0,bD=1;
 for(let q=2;q<=36;q++)for(let a=1;a<q;a++){
  if(gcd(a,q)!==1)continue;let mn=q;
  for(let v of S){let r=a*v%q;mn=Math.min(mn,r,q-r)}
  if(mn*bD>bN*q){bN=mn;bD=q}
 }
 if(bN*14===bD)tight++;
 if(bN*best[1]<best[0]*bD){best=[bN,bD];minCount=1;}
 else if(bN*best[1]===best[0]*bD)minCount++;
}
console.log({checks,rows,both,tight,best,minCount});
```
