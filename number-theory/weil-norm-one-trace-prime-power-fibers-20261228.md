# Exact norm-one trace-clock fibers at odd prime powers

**Proved** for the quadratic golden ring, extending [S93's linear clock kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md). The older all-ring kernel is not the same thing as a norm-one fiber. This supplies the exact nonlinear memory, including ramification; no statement about prime infinitude, physical orbit convergence or Fermat primality.

Let p be any odd prime, k>=1, O=(Z/p^k)[phi]/(phi^2-phi-1), a=phi^2. For x=u+v phi with norm one put t=Tr x=2u+v. Thus x=(t+v sqrt(5))/2 and t^2-5v^2=4. For a positive stride d, all observations Tr(a^(jd)x), j>=0, are determined by the first two. Write s=F_(2d), e=v_p(5) (0 or 1), h=min(k,v_p(5s)), q=k-h, R=k-e. The observed pair is equivalent to knowing t mod p^k and v mod p^q. Multiple strides have the same description with h the least of their corresponding h values, by the inherited joint-Smith theorem.

## 1. Exact fiber size

For a given norm-one x let A=min(R,v_p(v)), with zero interpreted as valuation infinity. The number f of norm-one elements with exactly its whole sampled history is

    if 2A >= R:
        f=p^(k-max(q,ceil(R/2)));
    otherwise:
        f=(1+[q<=A]) p^(k-max(q,R-A)).

This formula includes the ramified prime 5 even at k=1 (R=0).

Proof: if a^d=b_0+s phi, the second trace equals ((2b_0+s)t+5sv)/2. The factor 2 is a unit, so two equal histories are equivalent to fixing t and v mod p^q. Holding t fixed leaves the norm equation v'^2=v^2 mod p^R. The coordinate u' is uniquely recovered from t,v' because 2 is a unit.

If 2A>=R, the root condition is exactly v' divisible by p^ceil(R/2). Its intersection with the observed ball v'≡v mod p^q contains p^(k-max(q,ceil(R/2))) points.

If 2A<R, every root has valuation A. Since p is odd, the two factors v'−v,v'+v cannot both have valuation >A; their sum/difference contains 2v. Thus every root lies in exactly one of the disjoint balls v'≡±v mod p^(R−A), and both balls consist of roots. The plus ball always meets the observation ball. The minus ball meets it iff the centers agree modulo p^min(q,R−A), equivalently q<=A since R−A>A. Each intersection has p^(k-max(q,R−A)) points. This proves the formula.

## 2. Sharp worst-case tag

The maximum fiber over norm-one states is exactly

    f_max=p^min(h,k-ceil(R/2)) * (2 if R odd and q<=floor(R/2), else 1).

Indeed the high-valuation case is achieved by v=0, t=2. The low-valuation case increases with A; at its largest A=floor((R-1)/2), it cannot beat the high-valuation case when R is even (the potential factor 2 is smaller than p). If R is odd, it agrees with that case, except for the second branch when q<=A, which doubles it. The required valuation A is attainable: for A>=1 take v=p^A and lift the root t≡2 mod p of t^2=4+5v^2 (derivative 2t a unit). For p=5 this also applies at A=0. For unramified p at A=0 there exists a norm-one element modulo p with v nonzero: the group has size p-(5/p)>2 for every odd p≠5, so it has an element other than ±1. Lift that value by the same derivative argument applied to one of t or v, at least one of whose coefficients is a unit. The R=0 case has no low-valuation part.

Consequences:

* Unramified, the worst single-trace ambiguity at modulus p^k is p^floor(k/2) times 2 at odd k. It is not just a conjugate-choice bit. For e.g. p=3,k=3 the maximum is 6, and for p=11,k=2 it is 11.
* Unramified and primitive stride, h=0, so all fibers have size one.
* Ramified at 5, any menu with a stride coprime to its loss (v_5(F_(2d))=0) has h=1 and **every** fiber has exactly five elements, at every precision k. In particular all available trace clocks jointly never remove this 5-valued tag. The number of norm-one history states for such a menu is 2*5^(k-1). At fixed k and more lossy menus, the worst tag follows the formula; at k=3,h=2 the maximum is 25.
* For any odd composite modulus apply CRT independently at each prime power. Fibers and their maxima multiply, because the norm equation and the observation conditions are simultaneous local congruences and arbitrary choices of local states lift to a global state.

A fixed-length binary tag to reconstruct full source under the exact clock menu therefore needs and suffices ceil(log_2 f_max) bits (CRT product for composite modulus). This counts distinguishing inputs, not complexity of computing a tag or deterministic orbit descent.

## 3. Full histogram without enumerating the ring

For e=0 let chi=(5/p). The number of norm-one states is (p−chi)p^(k−1); each mod-p norm-one point lifts to p choices at every higher level, as the norm equation is smooth (at least one derivative unit). For 1<=A<=R the # states with v_p(v)>=A is exactly 2p^(k−A): for every v divisible by p^A, t has exactly two possible square roots, lifting ±2. For e=1 every v is allowed and has exactly two trace roots, so total 2p^k, with the same tail count for A>=1. Take successive differences and cap at R to obtain state counts n_A. These give the full number of history classes with each fiber size by adding n_A/f_A over those A (when differing strata occur within one fiber their total weight is taken together). Concretely the number of classes of size F is (sum_{A:f_A=F}n_A)/F. This remains valid even if one trace fiber combines multiple valuation descriptions.

## 4. Independent exact checks

Enumerated every norm-one point modulo p^k<=250, p in {3,5,7,11}; for every h=e..k grouped by (t mod p^k, v mod p^(k−h)). Compared actual fiber sizes for 2,122 state/menu entries, plus 30 maxima. This includes hypothetical h values even when no special stride is chosen; the proof applies to any such observed precision.

For example p=3,k=4,h=2 gives 108 source states, 68 history classes, and maximal fiber 9. At p=5,k=3,h=1 there are 250 states, 50 history classes, max 5; h=2 gives 42 classes, max 25.

Replay:
```js
function vp(x,p,k){let a=0;while(a<k&&x%p===0){x/=p;a++}return a}
let checks=0, rows=[];
for(let p of [3,5,7,11])for(let k=1;k<=4;k++){
 let m=p**k;if(m>250)continue;let norm=[];
 for(let u=0;u<m;u++)for(let v=0;v<m;v++)if(((u*u+u*v-v*v-1)%m+m)%m===0)norm.push([u,v]);
 let E=p===5?1:0,R=k-E;
 for(let h=E;h<=k;h++){
  let q=k-h,Q=p**q,counts=new Map();
  for(let [u,v] of norm){let z=((2*u+v)%m)+","+v%Q;counts.set(z,(counts.get(z)||0)+1)}
  let max=0;
  for(let [u,v] of norm){let a=vp(v,p,R),z=((2*u+v)%m)+","+v%Q;
   let f=2*a>=R?p**(k-Math.max(q,Math.ceil(R/2))):(1+Number(q<=a))*p**(k-Math.max(q,R-a));
   if(counts.get(z)!==f)throw Error("fiber");max=Math.max(max,f);checks++;
  }
  let mx=p**Math.min(h,k-Math.ceil(R/2))*(R%2===1&&q<=Math.floor(R/2)?2:1);
  if(max!==mx)throw Error("max");rows.push([p,k,h,norm.length,counts.size,max]);
 }
}
console.log({checks,rows});
```

AI-assisted mathematical derivation. The odd-prime condition is important; the coordinate change divides by 2 and has not been exported to the dyadic case.
