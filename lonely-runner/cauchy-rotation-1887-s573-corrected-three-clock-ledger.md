# Transfer 1887 — S573 corrected blocker ledger, exact zero-residue branch

Actual source [S573 HYP-2088](https://github.com/eliottcassidy2000/math/blob/94f3bd918cfc4d0c4818ce76d96339513b595b3b/05-knowledge/hypotheses/HYP-2088-lrc-clock-blocker-ledger-open-gap-lifts.md) and [actual script](https://github.com/eliottcassidy2000/math/blob/94f3bd918cfc4d0c4818ce76d96339513b595b3b/04-computation/lrc_second_gap_bounds_s573.py). It correctly refutes the global gap conjecture with lifted open-gap rows; however its unit_shell_misses check silently assumes no zero residue mod C. A missing unit shell cannot certify a witness when a runner is identically zero on that grid. This transfer repairs that logical gate and compresses the other clocks without extrapolating the finite spectrum.

Let V have n−1 positive speeds, C=2n−1 and target h=2/C. The following three conditions are EXACTLY equivalent to blocking all rational times with reduced denominator ≤n or with denominator C:

1. For each d with (n−1)/2<d≤n−1, some speed is divisible by d.
2. On modulus n, either a zero residue occurs OR all unit antipodal shells are occupied.
3. On modulus C, either a zero residue occurs OR all unit antipodal shells are occupied.

In (2),(3), occupancy refers to the residue classes of physical speeds. Proof: for reduced d≤n−1, any nonzero residue has clearance≥1/d>h, so every numerator is blocked iff some speed is divisible by d. Every d≤(n−1)/2 divides a maximal multiple in ((n−1)/2,n−1], so the upper half is an exact sufficient and necessary list. On either remaining grid, only the reduced unit numerators need separate testing: all proper divisor denominators of n or odd C are ≤n−1 and already blocked. For unit j at n, the only bad residues are 0 and ±1 because h lies strictly between 1/n and 2/n. At C, the same is true because h=2/C and equality is a witness. A zero speed blocks all units; otherwise the ±1 inverse-shell law gives exactly φ(n)−2U_n and φ(C)−2U_C successful unit ticks. Thus the corrected three gates are joint complete for the nominated clock bank, not for continuum time. In particular a source claim that every shell must be hit even when a zero residue occurs is not justified by its inverse-clock argument.

As a separate exhaustive audit of the omitted branch, I checked ALL primitive distinct banks with at least one speed divisible by C in boxes n=4,5,6,7,8,9, with B=min(3C,32). Count of zero-containing primitive banks: 462,6594,57505,309414,1324939,2629575 (total 4,328,489). Survivors of corrected gate (1) and (2): 270,3531,18434,94084,522524,538689 (total 1,177,532). EVERY survivor has a pair-pinch witness≥h; no additional strict sub-edge row in these boxes. This independently checks the previously discarded branch and doesn't assert the gate is valid unconditionally beyond those boxes. The old actual open-gap examples remain valid.

Exact replay (integer cross products only):

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=4;n<=9;n++){
 let C=2*n-1,B=Math.min(3*C,32),vis=0,keep=0,sub=[];
 function go(a,has0){
  let k=n-1;
  if(a.length==k){
   if(!has0||a.reduce(gcd)!==1)return;vis++;
   for(let d=Math.floor((n-1)/2)+1;d<=n-1;d++)if(a.every(v=>v%d))return;
   for(let j=1;j<n;j++)if(gcd(j,n)==1&&a.every(v=>Math.min(j*v%n,n-j*v%n)>1))return;
   keep++;
   for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
    let d=a[i]+a[j];
    for(let t=1;t<=d/2;t++){let z=Math.min(...a.map(v=>Math.min(v*t%d,d-v*t%d)));if(z*C>=2*d)return}
   }
   sub.push(a);return
  }
  for(let v=(a.at(-1)||0)+1;v<=B-(k-a.length-1);v++)go([...a,v],has0||v%C==0)
 }
 go([],false);console.log({n,B,vis,keep,sub:sub.length})
}
```

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) separates a logical predicate from its projection; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) warns that a residue miss may not be a real witness; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) motivates charging a divisor only once. Erdős's [prescribed denominator blockers](https://github.com/eliottcassidy2000/each-problem/commit/a95248b37492d1af9672bf7642ef04fa9b9c6ecf) gives exact examples of the broader distinction between a clock failure and universal failure.
