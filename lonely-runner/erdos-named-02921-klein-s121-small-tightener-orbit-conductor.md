# Transfer 639 (Klein S121): finite orbit conductor for an inclusion-minimal small-tightener bank

Source index 2921, `klein:2026-07-03:S121`, [actual LRCEvenDescent source](https://github.com/eliottcassidy2000/math/commit/0c9bd2872c0793949b39cfb866396eebfea634f0). The Lean tower step simply divides the m-divisible subfamily and rescales time, correctly leaving its height unbounded. Here is genuinely additional leverage: a finite bound on the orbit conductor m for a blocking bank having few nondivisible tighteners, or an actual smaller blocking subbank if m exceeds that bound. No claim to bound the absolute speeds of the descended core.

Let h=1/14. Let V=mU union F be a finite positive integer bank with m>=2, mU nonempty, F consisting of f<=6 speeds not divisible by m. Say a bank is **blocking** when it has no strict clearance above h (it may be tight or below h); **minimal** means each proper subbank has a strict witness. Assume V blocking. Define effective periods q_w=m/gcd(m,w) for w∈F. The following theorem does not require LRC for any other runner count.

## Global greedy bounded conductor

There exists a subbank G⊆F such that mU union G is blocking, and

    L=lcm_{w in G} q_w <= B_f,
    (B_1,...,B_6)=(1,2,6,48,720,25920).

Empty lcm=1. In particular this smaller blocking bank is divisible by m/L, so dividing by that gcd lower bound gives a genuine scale descent if m>B_f. If V is inclusion-minimal blocking, then G=F. If additionally V is primitive, lcm q_w=m and hence m<=B_f.

Proof: at each step keep selected G and L=lcm q_w. If mU union G is blocking we are done. Otherwise choose a strict witness t, perturbed inside its open witness region to avoid all weak-danger endpoints of every speed at every shift j/m; there are finitely many excluded times. All selected constraints and the m-divisible core stay strictly good under shifts j/m with j≡0 mod L. Thus the full bank's remaining r=f-|G| outsiders cover that entire coset. In this fiber, outsider w has effective orbit length

    q' = q_w/gcd(q_w,L),

and visits an equally spaced q'-grid. Its danger interval is of length 1/7, and since no phase lies exactly on a danger endpoint, its occupancy is at most ceil(q'/7). By the union bound on this literal finite coset, at least one remaining outsider satisfies

    q' <= r ceil(q'/7).

For r<=6 the right condition has finite largest q', exactly D_r=(1,2,3,8,15,36). To verify, put k=ceil(q'/7); then 7k-6<=q'<=r k, forcing k<=floor(6/(7-r)) and giving D_r=r floor(6/(7-r)). Select that outsider. The lcm grows by q', at most D_r. Induction until blocking gives product B_f. The selection is GLOBAL: at every stage use a real strict witness of the currently selected subbank, not an x-dependent minimum set of rows from a single orbit. Each selected period and each step's multiplier is fixed thereafter, so the final blocking subbank is genuine.

If selected L divides m, then each w∈G is divisible by m/q_w, hence by m/L. All of mU is too. Dilation preserves the maximum clearance. Primitivity of full bank forces L=m when G=F, since gcd(m,{w})=m/lcm q_w. No assumption of conditional independence.

## Sharp small-tail reductions

For f=2, the general bound gives m<=2 under minimality and primitivity; equivalently both effective periods must be 2 to cover a generic shift orbit. This is a genuine obstruction to m>=3 in the two-tightener lane, separate from the unbounded-core issue.

For f=3 improve m<=6 to **m<=4**.

* If no q_w=2, each outsider covers at most 1/3 of the generic shift orbit. Equality is possible only at q_w=3 (the D_3 calculation). Thus all three q=3.
* If exactly one q=2, it covers one parity class of shifts (if it covers none, coverage is impossible). On the other parity the effective period for each remaining outsider is q'=q/gcd(q,2)>=2. Each covers at most half that class, so both must have q'=2 (D_2), hence q=4. The lcm is four.
* If three q=2, their lcm is two. If exactly two q=2, either those two cover opposite parity classes or they leave an entire parity class uncovered. The third has q'>=2 there and cannot alone cover it. Therefore at every generic strict core phase those two already cover the shifts. If mU plus the two had any strict witness, perturbing it off the finitely many endpoints would contradict full coverage. They alone form a genuine blocking subbank, contrary to minimality with f=3.

Thus an inclusion-minimal primitive blocking bank in this setting with three tighteners can have only m=2,3,4. The local quotient values two, three and four are not artifacts: the following physical single-orbit examples at x=1/10 and h=1/14 show irredundant covers of the m shifts, with m=2,F={1,9}; m=3,F={1,10,11}; m=4,F={2,9,11}. They are not claimed to block an entire core globally.

Application to the archived tight-locus denominator q*=14m: whenever the actual bank is inclusion-minimal at the 1/14 strict threshold and has at most six non-m-divisible tighteners, its m is bounded as above. The usual assertion that every proper subbank is strict-safe from smaller LRC instances may be used **if independently established in that scope**; we do not rely on it here. This still does not bound v_max(U) nor exclude every m>1. For f>=7 the inequality r/7<1 fails, so this argument gives no uniform conductor cap there.

## Exact finite checks

Enumeration of local orbit masks (m=2,...,18, three generic rational base phases, all two/three-subsets of admissible outside speeds <=2m); 31,500 seeded samples with f=4,5,6 and m<=36; plus the three explicitly constructed irredundant orbit covers. All 123,945 checked banks obey the minimal-cover conductor bound; local f=2 maximum lcm two and f=3 maximum four. This finite check concerns the conditional shift orbit only; the theorem's global greedy selection is the analytic proof.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}const D=[1,1,2,3,8,15,36],bounds=[1];for(let i=1;i<=6;i++)bounds[i]=bounds[i-1]*D[i];let tests=0,minimal=0,localMax=[0,0,0,0],seen=new Set();function badMask(m,v,p,q){let X=0n;for(let j=0;j<m;j++){let z=v*(j*q+p)%(m*q),r=Math.min(z,m*q-z);if(14*r===m*q)return null;if(14*r<m*q)X|=1n<<BigInt(j)}return X}function check(m,V,mask){let full=(1n<<BigInt(m))-1n,un=mask.reduce((a,b)=>a|b,0n);tests++;if(un!==full)return;for(let i=0;i<V.length;i++)if(mask.filter((_,j)=>i!==j).reduce((a,b)=>a|b,0n)===full)return;let Q=V.reduce((q,v)=>lcm(q,m/gcd(m,v)),1),f=V.length;minimal++;if(Q>bounds[f])throw Error("greedy");if(f<=3){localMax[f]=Math.max(localMax[f],Q);if(f===3&&Q>4)throw Error("small");seen.add(""+f+":"+Q)}}for(let m=2;m<=18;m++)for(let [p,q] of [[1,10],[1,11],[3,17]]){let A=[];for(let v=1;v<=2*m;v++)if(v%m){let X=badMask(m,v,p,q);if(X!==null)A.push([v,X])}for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let [a,x]=A[i],[b,y]=A[j];check(m,[a,b],[x,y]);for(let k=j+1;k<A.length;k++){let [c,z]=A[k];check(m,[a,b,c],[x,y,z])}}}let rand=0,seed=123456789;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};for(let m=2;m<=36;m++)for(let f=4;f<=6;f++){let A=[];for(let v=1;v<=12*m;v++)if(v%m){let X=badMask(m,v,1,11);if(X!==null)A.push([v,X])}if(A.length<f)continue;for(let i=0;i<300;i++){let s=new Set;while(s.size<f)s.add(rnd(A.length));let Z=[...s].map(j=>A[j]);check(m,Z.map(x=>x[0]),Z.map(x=>x[1]));rand++}}for(let [m,V] of [[2,[1,9]],[3,[1,10,11]],[4,[2,9,11]]]){let B=V.map(v=>badMask(m,v,1,10));if(B.some(z=>z===null)||B.reduce((a,b)=>a|b,0n)!==((1n<<BigInt(m))-1n))throw Error('forced example');check(m,V,B)}text({tests,minimal,localMax,types:[...seen],rand,bounds})
```

Three archive lenses: [Rule 30 semiring coset decoder](https://github.com/eliottcassidy2000/math/commit/237942e9455e67d2d17a9817c8845550fbde464a) retains a literal quotient rather than a representative census; [fault-tolerant divisor-order column bank](https://github.com/eliottcassidy2000/math/commit/7e26c91a9787bc2964bab7212368b4c1db460d72) distinguishes the minimal sufficient read from all physical columns; [Stern–Brocot witness tower](https://github.com/eliottcassidy2000/math/commit/15981780b5f964084891dd27e74b5406ea7aa5a8) illustrates why merely descending a clock does not bound an entire family. This bound is a complement to [Gauss's exact orbit-averaged fee](https://github.com/eliottcassidy2000/each-problem/commit/5585571c8ba3a282bda5cd88ee0cd974f9524abe) and [the two-outside CRT compiler](https://github.com/eliottcassidy2000/each-problem/commit/a7fdcf2a61b1a8bf666a443848eee54a1d937041). No general LRC proof or fresh Lean kernel replay.
