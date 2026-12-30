# Independent audit: forced-exit dyadic cross-cycle contact bank

30 December 2026. Reviewed [forced-exit theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a978e3367b98d53dcd3bf5d08bc016486e09b5e). **Pass.** Independently verified all main claims, original replay, and an alternative literal-subset replay through denominator exponent23 and the finite-L masks. Prior theorem priority remains with its authors. This concerns actual finite 17-rail exits, not a Collatz convergence proof.

## 1. Reference contact and exact smaller physical source

The 17-cycle has total valuation11 per seven accelerated edges. For L≥1, q odd positive, x=2^(11L+1)q−17, the dyadic lift argument gives exactly L complete rail periods, terminating at Y=2·3^(7L)q−17. Since 3Y+1=2(3^(7L+1)q−25) and the bracket is even, actual next exponent a≥2. The negative phases −1,−5,−17 all have first cycle exponent1, subsequent magnitudes c=1,7,25. The formal exit from −p at exponent a>1 has rational value −c/2^(a−1). Thereafter the exact update under exponent b is
```
H→3H+2^e, e→e+b.
```
Odd numerator never cancels with the even denominator. Thus equality of reduced rational reference terminal values is precisely equality of signed (H,E); every such tail has total exponent E+1. No positivity assumption on the formal reference itself is needed.

If the two tails have lengths t,t' and formal contact, let d=t−t' and J'=7L+d. The alternate cyclic prefix must end at its specified phase −5 or −1; when J'≥0 its required exponent sums are ceil(3J'/2) and J' respectively (the −5 prefix starts at −7 for odd J'). Same total length and identical reference terminal give original-vs-alternate exponent difference
```
Δ5=floor((L−3d)/2),  Δ1=4L−d.
```
Thus the integer guard Δ≥1 and J'≥0 is precisely L≥max(1,ceil(−d/7),3d+2) for −5, or L≥max(1,ceil(−d/7),ceil((d+1)/4)) for −1.

Let X=x+17 and p' be alternate initial magnitude. The candidate x'=2^(−Δ)X−p' is odd integer: Δ≤11L because alternate prefix cost nonnegative, and X is divisible by2^(11L+1). It has the exact same physical terminal, by comparing the affine maps applied to their respective reference sources, their equal reference terminal, and slope ratio 2^Δ. An additional direct integrality argument avoids any subtlety about dyadic reference denominators. Every formal intermediate state of the alternate forward word is a dyadic rational; composing its remaining maps to the positive odd integer terminal gives 3^k times that intermediate state integral. Since denominator is a power of2, it was integral. Every such predecessor is odd because the next positive exponent divides 3u+1 by an even integer; the final terminal is odd. Backward from the positive terminal, each inverse (2^b z−1)/3 is positive, so all actual alternate vertices, including x', are positive. This is a valid physical trajectory with exact valuations, not a mere rational-phase match. Finally x−x'≥X/2−17+p'>0 since X≥4096, and the two words have identical accelerated length. Thus strict valuation saving indeed yields a smaller coalescing source.

## 2. Short triggers and actual physical example

Independently enumerating all subsets of intermediate denominator exponents at E≤6 yields no cross-source contact for E≤5. At E6 the 17→5 contacts are precisely
```
H=-25, e-list [6] versus [1,5,6];
H=-73, e-list [1,6] versus [2,4,5,6];
H=-43, e-list [5,6] versus [2,3,6].
```
There is no 17→1 contact there. The 5→1 contact H=+11 at E6 occurs for 5 e-list [5,6] and either 1 e-list [2,3,6] or [1,2,3,6] (the latter is the example in the note; it was not claimed exhaustive for 5→1). Increasing the final denominator exponent on both sides leaves H unchanged and preserves t,t'.

Checking the supplied two-step e-list triggers by literal 3H+2^e arithmetic confirms H values −73,−71,−67,−59,−43 and thresholds b≥5,9,5,3,1 for a=2,3,4,5,6. Every alternative tail is longer, has at most six steps in these constructions, and J'≥0 at L=1, so saves at least one exponent whenever triggered. Every a≥7 uses the one-step −25 contact with the longer 5-tail. Under odd Haar q the first a has probability 2^(1−a), a≥2. Conditional on each exact valuation cylinder, the next odd vertex is Haar on odd 2-adics (the affine division is a bijective Haar rescaling). Thus following valuations have the ordinary geometric law, and the disjoint short-trigger measure is
```
a≥7, a6, a5 b≥3, a4 b≥5, a3 b≥9, a2 b≥5
=1/32+1/32+1/64+1/128+1/1024+1/32=121/1024.
```

As an independent actual example, take L=1,q=57. Then x=233455 has exact eight-step exponents (1,1,1,2,1,1,4,7) and terminal 5843. The alternate source x'=29177, with exponents (2,1,2,1,2,2,4,1), also has terminal5843. The alternate periodic prefix length5 starts at phase7, Δ=11−8=3 and x'+7=(x+17)/8 exactly. Both exponent lists were computed by direct positive accelerated iteration; this checks the literal source scaling on an actual finite lift.

## 3. First-contact weights and independent exact census

An exact forward positive valuation word with total exponent E+1 specifies a single odd starting residue modulo2^(E+2) by solving its final affine receipt modulo that modulus for an odd terminal. This condition also forces every earlier exponent exactly: the final numerator condition implies the intermediate states integral, and requiring all subsequent positive exponents makes every predecessor odd. Here the first exponent≥2 matches Y≡1 mod4, and the affine map q→Y=2·3^(7L)q−17 gives a bijection from odd q modulo2^(E+1) onto those Y classes modulo2^(E+2). So the cylinder has normalized odd-q weight2^(−E), with exact finite periods. Prefixes are disjoint once first-marked words are not extended; no independence of different words sharing the same H is assumed.

For fixed E a literal tail is uniquely represented by a subset of {1,...,E−1} of intermediate denominator exponents, together with compulsory final E. If the subset size is k, then length t=k+1 and final H equals
```
H0−c·3^k, where H0 is Σ of 2^e weighted by powers of3;
H0(empty)=0, H0(mask)=3 H0(mask without largest bit e)+2^e.
```
This yields a direct independent replay: build arrays over all literal subsets, sort packed alternate keys H·32+t', and query the maximum alternate length at fixed H by binary search. For actual 17 subsets, keep a Boolean recording whether the earlier prefix was unmarked. A surviving candidate at E extends by adding E as an intermediate bit. This enumerates every word individually, no H-coalescence multiplicity arithmetic. At E≤23, all packed integers fit exactly: for s steps with e_j≤E−s+j, the correction sum is bounded by 2·2^(E−s)(3^(s−1)−2^(s−1))≤2·3^(E−1); hence |H|<27·3^(E−1). Length≤23 ensures key packing by32 is injective.

For finite L tests here, 7L≥R=20, so maximum alternate length cannot violate J'≥0 and gives the most favorable saving. For stable tests choosing L≥29 likewise makes this guard inactive across E≤23; the reported threshold29 is genuinely needed because first encountered at E20, beyond the guard-binding range. Choosing the maximal alternative length is valid in those domains, not claimed for arbitrary shorter L.

```js
console.log((()=>{const R=23,N=1<<(R-1),H0=new Float64Array(N),len=new Uint8Array(N),P3=Array.from({length:R+1},(_,i)=>3**i);
for(let m=1;m<N;m++){let bit=31-Math.clz32(m),p=m-(1<<bit);H0[m]=3*H0[p]+2**(bit+1);len[m]=len[p]+1}
const Ls=[3,6,9,12,15,18,30],active=new Uint8Array(N),finite=Ls.map(()=>new Uint8Array(1<<19));active[0]=1;finite.forEach(a=>a[0]=1);let totals=Ls.map(()=>0),T=0,maxReq=0,counts=[],out=[];
function lookup(A,h){let k=h*32+31,l=0,r=A.length;while(l<r){let m=(l+r)>>>1;if(A[m]<=k)l=m+1;else r=m}if(l&&A[l-1]>=h*32)return A[l-1]-h*32;return 0}
for(let E=1;E<=R;E++){let n=1<<(E-1),one=new Float64Array(n),five=new Float64Array(n);for(let m=0;m<n;m++){let k=len[m],q=P3[k];one[m]=(H0[m]-q)*32+k+1;five[m]=(H0[m]-7*q)*32+k+1}one.sort();five.sort();let hit=0,fHit=Ls.map(()=>0);
 for(let m=0;m<n;m++){let fs=E<=20&&finite.some(a=>a[m]);if(!active[m]&&!fs)continue;let k=len[m],H=H0[m]-25*P3[k],t=k+1,r1=lookup(one,H),r5=lookup(five,H),req=Infinity;if(r1){let d=t-r1;req=Math.max(1,Math.ceil(-d/7),Math.ceil((d+1)/4))}if(r5){let d=t-r5;req=Math.min(req,Math.max(1,Math.ceil(-d/7),3*d+2))}
 if(active[m]){if(req<Infinity){hit++;maxReq=Math.max(maxReq,req)}else if(E<R)active[m+n]=1}
 if(fs)for(let j=0;j<Ls.length;j++)if(finite[j][m]){if(req<=Ls[j])fHit[j]++;else if(E<20)finite[j][m+n]=1}
 }
 T=2*T+hit;counts.push(hit);if(E<=20)totals=totals.map((v,i)=>2*v+fHit[i]);out.push([E,hit,T,maxReq]);
}
return {out,Ls,totals,counts,maxReq};})());
```

The original replay also executed unchanged and passed. The independent literal-subset replay exactly reproduces all first hits:
```
0,0,0,0,0,3,5,10,20,38,72,132,259,496,939,1808,
3340,6300,11886,22145,41936,78783,147611.
```
Summing cylinder weights gives numerator 4,499,393 over 8,388,608 at E23, and threshold L=29 first appears E20. At E20 finite L3,6,9,12,15,18,30 the independently calculated numerators are 471196,487326,498410,501247,502743,503255,503309, exactly the source values. At E21 the numerator1048554 is22 short of half; E22 numerator2175891 exceeds half.

**Scope:** exact finite-horizon sufficient smaller-source cylinders after the 17 rail, with the stated L guards. The covered fraction exceeds half at R22 and is 4499393/2^23 at R23 for sufficiently large L. Remaining cylinders, different rails, and longer comparisons remain open. No claim of complete forced-exit coverage, universal minimum-owner contradiction, or Collatz convergence.
