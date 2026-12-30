# The −1 singleton's other two rails: exact finite clearing and descent cylinders

This is a finite-index advance on [joint physical dyadic masks](joint-three-rail-physical-dyadic-exit-mask.md) and [forward refinement](shared-dyadic-exit-forward-descent-refinement.md), not a uniform Collatz proof.

## Formula

For b≥1, odd positive q, put X=2^(33b+1)q and n_p=X−p, p∈{5,17}. Use accelerated odd Collatz F(u)=(3u+1)/2^v₂(3u+1). The prescribed negative-cycle prefixes of lengths J=22b (p=5), J=21b (p=17) have exponent sum 33b, and land at u=2·3^J q−p. This follows from the exact periodic negative cycle, since the perturbation of each starting odd state remains divisible by at least two before and after each step (the original difference is 2^(33b+1)q).

The 2-adic q* = −3^(−33b−1) singled out by the −1 rail's forced exit followed by indefinitely many exponent-1 steps takes u to the rational reference r=−p−2/3^d, d=33b+1−J (11b+1 or 12b+1).

For a rational odd 2-adic r=v/3^h with odd v, h≥1, the next numerator is w=v+3^(h−1), division by 2^a with a=v₂(w); the resulting rational is (w/2^a)/3^(h−1). If w=0 the reference valuation is infinite and this algorithm stops; the replay below excludes that case. Before the final clearing, v is prime to 3, since each added power with h−1>0 vanishes modulo 3. At h=0 the numerator is an ordinary signed odd integer. Additional steps use w=3v+1. The reference calculation uses exact signed BigInt arithmetic.

Let t≥d be the total number of reference steps, E their total actual exponent sum, k=t−d, and v the final odd integer. If q≡q* (mod 2^E), the physical u differs from the reference by 2·3^J(q−q*), divisible by 2^(E+1). Induction along the reference exponent word proves identical valuations (difference at each step is divisible by twice the remaining power). Its actual final positive odd value is therefore

    y = v + 2^(1−E) · 3^k (3^(33b+1) q+1).

Define

    D = 2^(33b+E) − 3^(33b+1+k),
    N = (p+v)2^(E−1) + 3^k.

Then y<n_p iff Dq>N. If D>0 and D>N, every positive q in the cylinder descends, with no further minimum-height requirement (q≥1 suffices). More generally when D>0 the exact integer height floor is q≥max(1, floor(N/D)+1), intersected with the odd residue cylinder. The descent occurs after J+t actual accelerated odd steps. Having a positive reference integer alone does not prove the inequality; the actual E is checked.

## Exact finite theorem

For EVERY 1≤b≤1600, both p=5 and p=17 clear their denominators after d reference steps with a positive odd integer. Across all 3200 clearing values the maximum is 609; none has a zero numerator along the way. 3199 of the 3200 rails already have D>max(0,N) at clearing. The sole exception is (b,p)=(3,5), v=3,E=53; 14 further actual accelerated steps give v=1,E=82 and satisfy the inequality. Thus each b in this range has an explicit cylinder q≡−3^(−33b−1) mod 2^E such that at least one of its actual starts X−5 or X−17 must descend. In fact both rails supply certificates (with separate E). Choosing the smaller E for each b gives maximum selected E=35407. This singleton obstruction is not a description of every joint dyadic survivor.

## Reproducible exact census (JavaScript, no dependencies)

~~~js
const assert=(v)=>{if(!v)throw Error("certificate failed")};
const P=[1n];
for(let i=1;i<=19205;i++)P.push(3n*P[i-1]);
let maxV=0n, maxSelected=0, first=0, exceptions=[];
for(let b=1;b<=1600;b++){
  let bank=[];
  for(let p of [5,17]){
    const d=(p===5?11:12)*b+1;
    let v=-BigInt(p)*P[d]-2n, E=0;
    for(let j=d;j>0;j--){
      let w=v+P[j-1]; assert(w!==0n);
      while(!(w&1n)){w>>=1n; E++}
      v=w;
    }
    assert(v>0n); if(v>maxV)maxV=v;
    const v0=v,e0=E;
    let k=0;
    for(;;){
      const D=(1n<<BigInt(33*b+E))-3n**BigInt(33*b+1+k);
      const N=(BigInt(p)+v)*(1n<<BigInt(E-1))+3n**BigInt(k);
      if(D>0n&&D>N)break;
      assert(k<500);
      let w=3n*v+1n; assert(w!==0n);
      while(!(w&1n)){w>>=1n; E++}
      v=w; k++;
    }
    if(!k)first++; else exceptions.push([b,p,String(v0),e0,k,String(v),E]);
    bank.push(E);
  }
  maxSelected=Math.max(maxSelected,Math.min(...bank));
}
assert(maxV===609n && maxSelected===35407 && first===3199);
assert(JSON.stringify(exceptions)==='[[3,5,"3",53,14,"1",82]]');
console.log("3200 exact rails, maximum clearing value",String(maxV),
            "maximum selected cylinder bits",maxSelected,exceptions);
~~~

## Remaining uniform question

Positive clearing for all b is not established. A signed negative terminal numerator cannot be excluded by the elementary denominator drop alone. The dyadic valuations, not simply the number of ternary denominator digits erased, control the multiplicative drift. Even positivity of the reference is weaker than the exact descent inequality, as the b=3 example demonstrates. The result is a finite certificate at an explicit, growing family of indices, not a density argument or a proof that all true orbits escape the excursion.
