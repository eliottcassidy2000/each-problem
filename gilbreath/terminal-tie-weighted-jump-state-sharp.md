# Sharp jump-table growth for a named Gilbreath terminal tie

The [sparse periodic jump decoder](https://github.com/eliottcassidy2000/math/blob/2c8d2ea1450911de58df3776c2e3b456a21fcced/research/gilbreath-fixed-modulus-first-tie-count-sparse-periodic-jumps.md) has a genuine linear-in-modulus storage term. For every odd M, start from **one residue interval**. After at most ceil(log2 M) warm-up folds, we can attain exactly M additional jumps at every subsequent fold if earlier zeros are discarded, and M+1 if they are allowed. Thus the forward representation needs Ω(tM) entries in the worst case once t dominates log M. This is not a lower bound for every terminal-count algorithm (in particular the backward-restricted state can be different). The first-tie construction ends at a real specified tie and can be embedded in increasing odd-label tapes beginning 2,3, not necessarily consecutive primes.

## Upper bound and exact attainability

Write f(x) for multiplicities and D(x)=f(x)−f(x−M), with f=0 at negative values. At a fold with driver A, the old jumps at x≥A+M and x≤A move to y=x−A with unchanged sign and y=A+M−x with negated sign, respectively. These are disjoint source regions. New jumps can only come from y<M and the correction at y=M. With zero discarded, y=0 contributes nothing, so there are at most M new jumps; allowing zero gives M+1.

Suppose every height in [1,L] is reachable and L is large. Choose A between L/3 and L/2 avoiding two finite lists: no old jump in [A,A+M], and no old pair with x+x'=2A+M. Then every old jump survives in an address >M and none coincide. The boundary values f(A+y)+f(A−y) are positive for 1≤y<M. At y=M the only jump is c f(A)>0 (c=2 for a censored zero and 1 otherwise). At y=0 the jump is positive exactly if zero is allowed. Thus the upper bound is attained without any collision. Every height in [1,floor(L/4)] still has a predecessor in [1,L].

To fill all residues, begin with the multiples of M in [0,L_0], and choose warm-up drivers A_i ≡2^(i−1) mod M, again in the middle third-to-half of the retained interval. Within the next shorter interval the actually occupied classes are exactly R_i={±(r−A_i) : r∈R_(i−1)}: both inverse heights are in the previous interval. The sets are symmetric, so after w warm-up steps they are the signed sums of 1,2,...,2^(w−1). These form an arithmetic progression of step two and length 2^w. Since M is odd, w=ceil(log2 M) suffices. The intervals start at 1, so deleting zero does not change this argument.

At each step with J stored jumps the two forbidden lists exclude at most J(M+1)+J² choices for A, so it suffices to make the initial interval length a multiple of M and larger than a polynomial in (M,t) times 4^t. The endpoint length has only O(t+log M+log(t+1)) bits. In the construction L shrinks by factors of four and A_i≤L_(i−1)/2, hence ΣA_i<2L_0/3. Start at L_0, which is in the chosen residue class; it follows the strict subtraction branch at every one of those folds. Append A_(t+1)=L_0−ΣA_i. This start first ties at the appended fold. In particular the customary preliminary cutoff at the sum of the drivers is exactly L_0, so it does not remove the example. For the positive even-gap embedding, use doubled drivers and build the fixed triangle bottom up, replacing the left parent by the right parent plus the prescribed child. The upper row is positive even, and prepending the 2-to-3 gap gives the required anchored integer tape. Since M is odd, doubling does not merge residue classes.

This charges a *representation*, not the whole mathematical problem. It is consistent with the [two-sided residue restriction](https://github.com/eliottcassidy2000/math/blob/a9cd754a12d4a84ab21b769870b25c1fa32d7450/research/heraclitus_gilbreath_fixed_modulus_exact_terminal_tie_count_20261215.md) and [ranked inverse recovery](https://github.com/eliottcassidy2000/math/blob/ced9c48590f3f4e300b1e71bb0331560d5ac7ac4/research/gilbreath-sparse-jumps-indexed-terminal-witnesses.md). No prime endpoint prediction follows.

## Replay

784 saturated-update checks across odd moduli up to 39, in addition to two mod-193 runs. After 20 folds the censored run has 2,765 jumps and the uncensored run 2,778, with exact late increments 193 and 194.

```js
function trial(M,t,banZero){
  const m=BigInt(M), warm=Math.ceil(Math.log2(M));
  const L0=m*(10n**9n)*(4n**BigInt(t)), start=L0;
  let L=L0, D=new Map([[0n,1n],[L0+m,-1n]]), sum=0n;
  const counts=[D.size];
  function step(A){
    const f=x=>{let c=0n;if(x>=0n)for(const [j,d] of D)if(j<=x&&(x-j)%m===0n)c+=d;return c;};
    const out=new Map();
    function add(x,n){const v=(out.get(x)||0n)+n;if(v)out.set(x,v);else out.delete(x);}
    for(const [x,d] of D){
      if(x>=A+m)add(x-A,d);
      else if(x<=A)add(A+m-x,-d);
    }
    add(m,(banZero?2n:1n)*f(A));
    if(!banZero)add(0n,f(A));
    for(let y=1n;y<m;y++)add(y,f(A+y)+f(A-y));
    return out;
  }
  for(let i=0;i<t;i++){
    const rem=i<warm?(1n<<BigInt(i))%m:0n;
    let A=L/3n;A+=((rem-A)%m+m)%m;
    for(;;A+=m){
      if(A>L/2n)throw Error("range");
      let clean=true;
      for(const x of D.keys()){
        if((A<=x&&x<=A+m)||D.has(2n*A+m-x)){clean=false;break;}
      }
      if(clean)break;
    }
    const next=step(A);
    if(i>=warm&&next.size!==D.size+M+(banZero?0:1))throw Error("increment");
    L/=4n; D=next;sum+=A;counts.push(D.size);
  }
  // The largest possible starting label survives on the subtraction branch,
  // and first ties at this final driver. Thus sum of all drivers equals start.
  const terminal=start-sum;
  let terminalCount=0n;
  for(const [x,n] of D)if(x<=terminal&&(terminal-x)%m===0n)terminalCount+=n;
  if(terminalCount<=0n)throw Error("largest endpoint not counted");
  return counts;
}
let steps=0;for(let M=1;M<=39;M+=2)for(const ban of [false,true]){
  const cs=trial(M,24,ban);steps+=24-Math.ceil(Math.log2(M));
}
console.log(steps,trial(193,20,true).slice(-5),trial(193,20,false).slice(-5));
```

Archive parallels (not implications): the [Schur-triple progression extremizer](https://github.com/eliottcassidy2000/math/blob/9581dc0c5f88a993cfa3d4589de91173442da9e3/01-canon/theorems/THM-730-schur-triple-inverse-AP-maximizes-additive-triples.md), the [bounded prime support behind a square-gap/Pythagorean pair](https://github.com/eliottcassidy2000/math/blob/a4c7e7d79f7a0e92b8342a183d86ef090b72991a/05-knowledge/results/session58_hourglass_complement_geometry_20261025/audit-prime-support/RESULT.md), and the [telescoping Collatz harmonic defect](https://github.com/eliottcassidy2000/math/blob/420295b08067e03a46efcee31b95f852da3ac0df/07-reflections/collatz-rapidity-defect.md).
