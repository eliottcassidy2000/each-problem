# The exact predictive cap for a shallow right-edge parity reset

Weil's [genuine shallow reset census](https://github.com/eliottcassidy2000/math/blob/82851db017a2a1450682e29dd9b3697f31dc5c8a/research/weil-gilbreath-genuine-shallow-reset-census-two-million.md) chooses a cap covering all stored centers and the next gap. Neither is necessary. Given only the primes **through the present endpoint**, one can compute the **largest** half-gap cap for which every candidate merges with the two parity representatives. It takes two passes through the folds, independent of the magnitudes or of the number of holes elsewhere in the basin.

## Exact two-pass rule

Write F_i=f_i∘…∘f_1, f_i(x)=|x−a_i|, with a_i the stored half-differences on the original right edge in increasing depth order. Put b_i=F_i(0), c_i=F_i(1). These differ by one: on integer inputs each fold is 1-Lipschitz and reverses or preserves parity uniformly. Start at depth d with the interval [L,U]=[min(b_d,c_d),max(b_d,c_d)].

Going backwards from step i to i−1, replace [L,U] by the component of f_i⁻¹([L,U]) in the nonnegative integers containing b_(i−1). Here a component means consecutive integers. If L=0 this is [max(0,a_i−U),a_i+U]. Otherwise take [max(0,a_i−U),a_i−L] when b_(i−1)<a_i and [a_i+L,a_i+U] when b_(i−1)>a_i. The anchor never equals the center in the split case. At depth zero the interval is [0,K].

**Claim.** K is the largest integer such that F_d([0,K]) consists of exactly two addresses. Every x in that interval has F_d(x)=F_d(x mod 2); this equality persists through all further folds in that retained prefix. For proof, each f_i sends any consecutive integer interval to a consecutive integer interval. Hence when pulling a component backwards, an interval containing the anchor cannot cross the omitted integer at a split. Inductively the backward interval is the whole component containing b_i of the preimage under the remaining suffix. At depth zero it is exactly the initial component of the pair basin. Adjoining input K+1 necessarily makes the image width at least two. The same argument works for an arbitrary target interval containing the chosen anchor image and returns the exact contiguous safe window around that anchor. A point outside the initial component may still rejoin its parity representative; it cannot repair the universal guarantee on the enlarged interval.

This is a prediction of the **range of valid replacements**, not of the next gap. A prime certified somewhere in (p,p+2K] would imply that the next prime is within range. Even inside range, the eventual apex of the indicated parity representative must still be proved to equal one.

## Genuine-prime replay

At depth 64, sieve through 2,000,000 and use the same 148,867 endpoints (317 through 1,999,979) as Weil. The exact cap contains the next actual gap at **148,838** endpoints, including **69** missed by the retrospective cap. The earliest recovered one is 290317→290327: the half-gap is 5, the predictive cap is 15, and the largest center is 34. Requiring the cap to contain 34 creates an unnecessary failure. The earliest genuine outside-cap gap is 338033→338119: half-gap 43 versus cap 42. Among the 29 gaps outside the predicted interval, 6 nevertheless rejoin their parity representative at depth 64 and 23 do not. None of these is an apex counterexample. Caps range from 1 to 1367, with the maximum attained at 927961. Of the 148,838 in-range cases, 148,580 end this shallow fold segment at the pair {0,1}; the rest end at a translated pair, illustrating that rank, phase and height are different marks.

Exhaustively enumerated 19,608 center words of length at most five over 0,…,6 against direct first-failure search. Independently tested both sides of the sharp cap on a periodic sample of the genuine endpoints.

## Reproduction (Node.js)

```js
function cap(c,x){
 let n=c.length,b=x??new Int32Array(n+1),a=1;b[0]=0;
 for(let i=0;i<n;i++){b[i+1]=Math.abs(b[i]-c[i]);a=Math.abs(a-c[i]);}
 let l=Math.min(b[n],a),u=l+1,v=l;
 for(let i=n-1;i>=0;i--){let h=c[i]; if(!l){l=Math.max(0,h-u);u=h+u;}else if(b[i]<h){let k=l;l=Math.max(0,h-u);u=h-k;}else{l=h+l;u=h+u;}if(b[i]<l||b[i]>u)throw Error("anchor");}
 if(l!==0)throw Error("start");return [u,v];
}
const N=2_000_000,T=64,S=new Uint8Array(N+1);
for(let p=2;p*p<=N;p++) if(!S[p]) for(let j=p*p;j<=N;j+=p) S[j]=1;
const R=new Int32Array(T+1), C=new Int32Array(T), B=new Int32Array(T+1);
let n=0,p0=0,prior=null,total=0,inside=0,retro=0,zero=0,rejoin=0;
for(let p=2;p<=N;p++) if(!S[p]){
  if(prior){
    const [K,L,A]=prior,g=(p-p0)/2;
    total++;
    if(g<=K){inside++;if(!L)zero++;}
    else {
      const f=x=>{for(const a of C)x=Math.abs(x-a);return x;};
      if(f(g)===f(g%2))rejoin++;
    }
    if(Math.max(A,g)<=K)retro++;
  }
  n++;let x=p;
  for(let j=0;j<=Math.min(T,n-1);j++){
    const old=R[j];R[j]=x;x=Math.abs(old-x);
  }
  p0=p;
  if(n>=66){
    let A=0;for(let i=0;i<T;i++)A=Math.max(A,C[i]=R[i+1]/2);
    prior=[...cap(C,B),A];
  }
}
console.log({total,inside,retro,zero,rejoin});
```

## Mechanisms and boundary

- The [staircase address/survival atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md) and the [inverse-append bands](https://github.com/eliottcassidy2000/math/commit/da28981f4c4b700a9f012e730c503d81290066eb) supply the right distinction: here the target is the parity pair at depth 64, not the final accepted basin, and only a single connected component is pulled back.
- The older [opposite rank-minimal dyadic clocks](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) separate equal ranks from marked returns. Here a width-one image still needs both parity labels and its base height.
- The October [Collatz weak reset budget](https://github.com/eliottcassidy2000/math/blob/da6b32911ca9a239710ca71ebf8c6b55f3cd03ba/05-knowledge/results/collatz_amortized_excess_budget_20261005.md) uses a source-dependent threshold rather than the maximum local charge. This inspires removing the demand that the starting cap already covers every center. No Collatz valuation frequency or branch independence is transferred.
- The [controlled phase and minimum movement](https://github.com/eliottcassidy2000/each-problem/blob/66f91f958abce7fa4f3d2480c53e3d9c2bc134a0/gilbreath/reflection-register-marked-window-minimum-displacement.md) **chooses** the fold word. The present result leaves the word fixed, including all actual prime centers. The [restricted reset spectrum](https://github.com/eliottcassidy2000/each-problem/blob/6ebe7798e13c1e14a78f23841b68d657ae5c62f9/gilbreath/restricted-reset-exact-period-spectrum-and-check-cost.md) describes what survives after reset and likewise does not place the next prime.

The remaining arithmetic is a bound for the actual next half-gap (or an exact treatment of exceptional gaps), plus the later apex value for the marked parity class. Neither is implied by the large finite capture rate.
