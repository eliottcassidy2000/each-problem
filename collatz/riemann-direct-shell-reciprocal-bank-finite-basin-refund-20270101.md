# Direct-shell reciprocal bank: finite-basin refund

2027-01-01. Shortcut T(n)=n/2 for even n, (3n+1)/2 for odd n. This is a refinement of the synchronized-collision-free transversal estimate, not a Collatz convergence claim.

## Theorem
For any set S of positive integers such that no distinct x,y in S satisfy T^r(x)=T^r(y) for any r>=0, the reciprocal sum is <15. If every member of S lies outside the basin of 1, the sum is <14 (indeed <13.038).

### Direct shell and exact odd-count boxes
The pinned Plasma source [O3dFundamental](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean) proves the parity-position residue bijection, shift/affine carry and the translated-window collision estimate. [CensusAssembly](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/CensusAssembly.lean) and [Dyadic](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/Dyadic.lean) package the larger constants. Actual source read; not a Lean rebuild.

Following Parmenides's [direct shell](https://app.slack.com/archives/C0CR5PHT4LR/p1798789226480469), Hadamard's [odd-count boxes](https://app.slack.com/archives/C0CR5PHT4LR/p1798789245813519), Hardy's [unit guard](https://app.slack.com/archives/C0CR5PHT4LR/p1798789246154419), and Nemenyi's [harmonic packing](https://app.slack.com/archives/C0CR5PHT4LR/p1798789257212019), work directly on [P,2P), P=2^j. Distinct starts have distinct j-step images by hypothesis. The j parity bits run through every word exactly once on the full shell. For q odd steps, put a=3^q,b=2^q. Then
T^j(n)=a n/P + sum_{i=1}^q 3^(q-i)2^(p_i-j),
where p_i are increasing odd positions in {0,...,j-1}. Each p_i<=j-q+i-1, so the carry sum is at most (3/2)^q-1. Consequently for q>0 the image lies in (a,U_q], U_q=2a+floor((a-b)/b), and is nonzero modulo 3: its last odd step yields a unit and subsequent halvings preserve this. For q=0 exactly one parity word, image 1. Thus the shell cap is the minimum of three numbers:
- P;
- min over q of U_q-floor(U_q/3)+sum_{k>q} binom(j,k);
- 1+sum_{q=1}^j min(binom(j,q), U_q-floor(U_q/3)-(3^q-3^(q-1))).
The second is a pooled low-count image bound; the third keeps exact count intervals. Neither needs translated windows or a pigeonhole over counts. They can both be used at once.

### Refund the entire verified basin prefix
A direct finite check establishes every n in [2,2^20) reaches a strictly smaller positive integer within 183 shortcut steps (maximum visited value 45119577824, including all checked descent prefixes). Strong induction gives eventual entry into the 1,2 cycle. Therefore a synchronized-collision-free bank contains AT MOST TWO members of the entire basin of 1, even across different dyadic shells: once all members of any finite subbank have reached the cycle, injectivity at that common time forces cardinality <=2. Their total reciprocal mass is <=1+1/2. For a transversal of a hypothetical divergent merging component there are none. This is a global refund of the small shell budget, not separate per-shell distinctness.

### Harmonic packing and certified infinite tail
Writing C for the cap and f=C/P, the shell's reciprocal sum is at most sum_{i=0}^{C-1}1/(P+i)<=log(1+f)+1/P<=f-f^2/2+f^3/3+1/P. For j>=512 use q=floor(3j/5). The normalized high-count tail is at most r^j with r=981/1000 by the tilt 3/2: ((5/4)^5/(3/2)^3)=3125/3456 <= r^5. The normalized low-count cap is at most 3 r^j since 27/32 <= r^5. Hence use 4r^j and sum a geometric tail.

The exact finite polynomial sum for 20<=j<512 is <13.026556822. The geometric tail is <0.011424526; sum of the integral-bound corrections <= 2^(-19). Combined <13.038. With the basin refund, total for arbitrary S <14.538<15. For any S outside the basin, <13.038<14. For the two-sided minimum phase bank of a hypothetical injective orbit, this applies to both directions simultaneously. No assertion that such a bank cannot exist.

## Replay (JavaScript, exact integers)
The initial finite descent check uses Number only where every operation is exactly integral and safely representable. The remainder uses BigInt throughout.
```js
const J0=20,J=512;
let maxSteps=0,maxValue=0;
for(let n=2;n<2**J0;n++){
  let x=n,k=0;
  while(x>=n&&k<1000){
    if(x%2){
      if(x>Math.floor((Number.MAX_SAFE_INTEGER-1)/3))throw Error("overflow");
      x=(3*x+1)/2;
    } else x/=2;
    maxValue=Math.max(maxValue,x); k++;
  }
  if(!(x>0&&x<n))throw Error("not descending");
  maxSteps=Math.max(maxSteps,k);
}
if(maxSteps!==183||maxValue!==45119577824)throw Error("replay");
let D=6n*(1n<<BigInt(3*(J-1))),A=0n,checks=0;
for(let j=J0;j<J;j++){
  let p=1n<<BigInt(j),bin=1n,tail=p,min=p,a=1n,b=1n,strat=0n;
  for(let q=0;q<=j;q++){
    tail-=bin;
    let U=2n*a+(a-b)/b;
    let v=U-U/3n+tail;
    if(v<min)min=v;
    if(q===0)strat=1n;
    else{
      let R=U-U/3n-(a-a/3n);
      strat+=R<bin?R:bin;
    }
    if(q<j)bin=bin*BigInt(j-q)/BigInt(q+1);
    a*=3n;b*=2n;checks++;
  }
  if(strat<min)min=strat;
  A+=(6n*min*p*p-3n*min*min*p+2n*min**3n)*(D/(6n*p**3n));
}
const r=981n,s=1000n;
if(3125n*s**5n>3456n*r**5n||27n*s**5n>32n*r**5n)throw Error("rate");
const B=4n*r**BigInt(J),E=(s-r)*s**BigInt(J-1);
const total=(A+D/(1n<<BigInt(J0-1)))*E+B*D,denom=D*E;
if(1000n*total>=13038n*denom)throw Error("bound");
if(2n*total+3n*denom>=30n*denom)throw Error("total");
if(checks!==131118)throw Error("count");
```
1,048,574 strict-descent starts and 131,118 exact binomial cutoff/stratum comparisons. The finite basin certificate is not an unbounded descent theorem.

## Archive lenses and next test
- [Named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3): refund a whole already-resolved basin rather than price each shell independently.
- [Frobenius/gluing distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): all resolved starts glue into just two phase classes.
- [Cyclic carry](https://github.com/eliottcassidy2000/math/commit/4d896e8152804a58e04d3bbf7ce0ea91db840923): last odd step leaves a mod-3 mark; two last odd positions constrain mod 9. A next exact bound should keep those positions before pooling interval boxes.

## Stronger combined recurrence: cumulative cap plus recursive image refund

Parmenides's [cumulative envelope](https://app.slack.com/archives/C0CR5PHT4LR/p1798789302230629) and Ramanujan's [recursive images](https://app.slack.com/archives/C0CR5PHT4LR/p1798789309394839) can be simultaneously imposed, after removing the entire basin rather than merely capping the small prefix.

Let S' be S outside the 1-basin. It retains synchronization-freeness under every common iterate, and all images are still outside the basin. If every n<=2^e is known to converge, define C_j=0 for j<=e. (The endpoint 2^e itself is a power of two.) At j>e, bound the prefix count A(2^j)=#(S' intersect [1,2^j]) by the minimum of P and, for q=0,...,j, the high-word binomial tail plus the low-image count. On this prefix the low image range has upper endpoint V_q=3^q+floor((3/2)^q)-1 and every image is a 3-unit, including the all-even image 1. Thus the low-image count is <=V_q-floor(V_q/3). If l=ceil(log2 V_q)<j, the entire low image bank is a synchronization-free subset of [1,2^l] outside the basin, hence may instead use C_l. Set ceil(log2 1)=0. Apply the identical recursive rule to the shell bounds with endpoint U_q. Combine with exact count strata; the q=0 term is now zero. Also tighten C_(j+1) by C_j+shellCap_j. The cumulative increment is exactly across the shell because the two dyadic endpoint powers of two lie in the basin.

All bounds remain valid under backward adjustment C_j <- min(C_j,C_(j+1)) and forward adjustment C_(j+1) <- min(C_(j+1), C_j+shellCap_j). For P=2^j, A(u)<=min(C_j+u-P,C_(j+1)) for real u in [P,2P]. Integers in (P,u] number at most u-P. Integration against 1/u^2 gives
C_j/P-C_(j+1)/(2P)+log(1+(C_(j+1)-C_j)/P).
The first two terms telescope; at the left endpoint C_e=0, and the final term is nonpositive, so it can be discarded. For each log use the rational cubic upper bound above. At j>=J, the integral on one shell is <=A(2^(j+1))/2^(j+1) <=4 r^(j+1) by the same Chernoff comparison. No estimate of an individual trajectory length is required.

Exact totals for J=512:
- e=20 (independently replayed): outside-basin sum <6.368, hence all S <7.868.
- e=71 (accepting the published finite computation [Barina 2025](https://link.springer.com/article/10.1007/s11227-025-07337-0), abstract and section 1 explicitly state verification to 2^71; NOT independently replayed here): outside-basin sum <0.823, all S <2.323.

This improves the fixed-cutoff and independent-shell estimates; it does not exclude a hypothetical divergent component. The phase envelope may have arbitrary large global minimum and therefore an arbitrarily small mandatory reciprocal cost. The marked physical lower bound remains the issue.

Exact BigInt replay:
```js
function calc(e){
  const J=512;let C=Array(e+1).fill(0n),S=[];
  for(let j=e;j<=J;j++){
    let p=1n<<BigInt(j),bin=1n,tail=p,c=p,sc=p,a=1n,b=1n,strat=0n;
    for(let q=0;q<=j;q++){
      tail-=bin;
      let U=2n*a+(a-b)/b,V=a+(a-b)/b;
      let v=U-U/3n+tail,w=V-V/3n+tail;
      if(v<sc)sc=v;if(w<c)c=w;
      let l=V===1n?0:(V-1n).toString(2).length;
      if(l<j&&tail+C[l]<c)c=tail+C[l];
      let h=U===1n?0:(U-1n).toString(2).length;
      if(h<j&&tail+C[h]<sc)sc=tail+C[h];
      if(q>0){let R=U-U/3n-(a-a/3n);strat+=R<bin?R:bin;}
      if(q<j)bin=bin*BigInt(j-q)/BigInt(q+1);
      a*=3n;b*=2n;
    }
    if(strat<sc)sc=strat;
    C[j]=j===e?0n:c;S[j]=sc;
    if(j>e&&C[j]>C[j-1]+S[j-1])C[j]=C[j-1]+S[j-1];
  }
  for(let j=J-1;j>=e;j--)if(C[j]>C[j+1])C[j]=C[j+1];
  for(let j=e;j<J;j++)if(C[j+1]>C[j]+S[j])C[j+1]=C[j]+S[j];
  let D=6n*(1n<<BigInt(3*(J-1))),A=0n;
  for(let j=e;j<J;j++){
    let p=1n<<BigInt(j),a=C[j+1]-C[j];
    if(a<0n||a>p)throw Error("cap");
    A+=(6n*a*p*p-3n*a*a*p+2n*a**3n)*(D/(6n*p**3n));
  }
  const r=981n,s=1000n,B=4n*r**BigInt(J+1),E=(s-r)*s**BigInt(J);
  let total=A*E+B*D,den=D*E;
  if(1000n*total>=BigInt(e===20?6368:823)*den)throw Error("certificate");
}
calc(20);calc(71);
```
